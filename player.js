/* ============================================================
   som.exe — Winamp-ish player.
   Two sources:
     1. faixas: mp3/ogg/m4a files you put in assets/ and list in
        content.js (window.TRACKS).
     2. rádio: live internet radio from the Radio Browser directory
        (free, open, no key: https://api.radio-browser.info).
   Lives outside #app, so the music keeps playing while you browse.
   ============================================================ */
(function () {
  var TRACKS = (window.TRACKS || []).slice();
  var TAGS = window.RADIO_TAGS || ["jazz", "bossa nova", "mpb", "samba", "rock", "grunge", "lofi", "electronic", "ambient", "soul", "90s"];
  var SERVERS = ["https://all.api.radio-browser.info", "https://de1.api.radio-browser.info"];
  var mount = document.getElementById("player");
  if (!mount) return;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function ls(k, v) {
    try { if (v === undefined) return localStorage.getItem("player." + k); localStorage.setItem("player." + k, v); } catch (e) {}
    return null;
  }
  function mmss(s) {
    if (!isFinite(s) || s < 0) s = 0;
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
  }

  /* ---------- audio elements ----------
     A is routed through Web Audio so the analyser can draw real bars; it
     needs the file/stream to allow cross-origin reads. B is a plain
     element used when a stream refuses that (then the bars are faked). */
  var audioA = new Audio(), audioB = new Audio();
  audioA.crossOrigin = "anonymous";
  audioA.preload = audioB.preload = "none";
  var current = audioA;
  var ctx = null, analyser = null, freq = null, graphReady = false;

  var state = {
    tab: TRACKS.length ? "faixas" : "radio",
    list: [],          // what's loaded in the pane right now
    kind: "track",     // "track" | "station"
    index: -1,
    playing: false,
    startedAt: 0,
    tag: null,
    loading: false,
    favs: JSON.parse(ls("favs") || "[]")
  };

  /* ---------- markup ---------- */
  mount.innerHTML =
    '<section class="win player tone-2" id="player-win">' +
      '<div class="titlebar"><span aria-hidden="true">~</span><span class="ttl">som.exe</span>' +
        '<button class="wbtn" data-p="shade" aria-label="Encolher" title="Encolher">_</button>' +
        '<button class="wbtn" data-p="hide" aria-label="Fechar" title="Fechar">x</button></div>' +
      '<div class="win-body pl-body">' +
        '<div class="pl-screen">' +
          '<canvas class="pl-viz" width="150" height="54" aria-hidden="true"></canvas>' +
          '<div class="pl-info">' +
            '<div class="pl-marquee"><span id="pl-title">nada tocando</span></div>' +
            '<div class="pl-sub"><span id="pl-time">00:00</span><span id="pl-meta"></span></div>' +
          '</div>' +
        '</div>' +
        '<input type="range" id="pl-seek" min="0" max="1000" value="0" step="1" aria-label="Posição da faixa" disabled>' +
        '<div class="pl-transport">' +
          '<button class="btn pl-b" data-p="prev" aria-label="Anterior" title="Anterior">|&lt;</button>' +
          '<button class="btn pl-b pl-play" data-p="play" aria-label="Tocar" title="Tocar">&gt;</button>' +
          '<button class="btn pl-b" data-p="stop" aria-label="Parar" title="Parar">[]</button>' +
          '<button class="btn pl-b" data-p="next" aria-label="Próxima" title="Próxima">&gt;|</button>' +
          '<label class="pl-vol" title="Volume"><span aria-hidden="true">vol</span>' +
            '<input type="range" id="pl-volume" min="0" max="100" value="80" aria-label="Volume"></label>' +
        '</div>' +
        '<div class="pl-tabs">' +
          '<button class="btn" data-tab="faixas">faixas</button>' +
          '<button class="btn" data-tab="radio">rádio</button>' +
        '</div>' +
        '<div class="pl-pane" id="pl-pane"></div>' +
      '</div>' +
    '</section>';

  var win = document.getElementById("player-win");
  var elTitle = document.getElementById("pl-title");
  var elTime = document.getElementById("pl-time");
  var elMeta = document.getElementById("pl-meta");
  var elSeek = document.getElementById("pl-seek");
  var elVol = document.getElementById("pl-volume");
  var elPane = document.getElementById("pl-pane");
  var elPlay = win.querySelector(".pl-play");
  var canvas = win.querySelector(".pl-viz");
  var g = null;
  try { g = canvas.getContext("2d"); } catch (e) {}

  /* ---------- window chrome: drag, shade, hide ---------- */
  var pos = { x: 0, y: 0 };
  (function drag() {
    var bar = win.querySelector(".titlebar");
    bar.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".wbtn")) return;
      pos.x = parseFloat(win.style.getPropertyValue("--dx")) || 0;
      pos.y = parseFloat(win.style.getPropertyValue("--dy")) || 0;
      var sx = e.clientX - pos.x, sy = e.clientY - pos.y;
      win.classList.add("dragging");
      try { bar.setPointerCapture(e.pointerId); } catch (err) {}
      function move(ev) {
        pos.x = ev.clientX - sx; pos.y = ev.clientY - sy;
        win.style.setProperty("--dx", pos.x + "px"); win.style.setProperty("--dy", pos.y + "px");
      }
      function up() {
        win.classList.remove("dragging");
        bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); bar.removeEventListener("pointercancel", up);
      }
      bar.addEventListener("pointermove", move); bar.addEventListener("pointerup", up); bar.addEventListener("pointercancel", up);
    });
  })();

  function setShade(on) { win.classList.toggle("shaded", !!on); ls("shade", on ? "1" : "0"); }
  function setHidden(on) {
    mount.classList.toggle("hidden", !!on);
    ls("hidden", on ? "1" : "0");
    var t = document.getElementById("pl-toggle");
    if (t) t.setAttribute("aria-pressed", String(!on));
  }
  win.querySelectorAll("[data-p]").forEach(function (b) {
    b.addEventListener("click", function () {
      var a = b.dataset.p;
      if (a === "shade") setShade(!win.classList.contains("shaded"));
      else if (a === "hide") setHidden(true);
      else if (a === "play") toggle();
      else if (a === "stop") stop();
      else if (a === "next") skip(1);
      else if (a === "prev") skip(-1);
    });
  });

  /* taskbar toggle, so a closed player can come back */
  (function addToggle() {
    var tray = document.querySelector(".taskbar .tray");
    if (!tray) return;
    var b = document.createElement("button");
    b.className = "btn"; b.id = "pl-toggle"; b.type = "button";
    b.textContent = "~ som"; b.title = "Mostrar/esconder o player";
    b.addEventListener("click", function () { setHidden(!mount.classList.contains("hidden")); });
    tray.insertBefore(b, tray.firstChild);
  })();

  /* ---------- audio graph (real spectrum when the source allows it) ---------- */
  function initGraph() {
    if (graphReady) return;
    graphReady = true;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      var src = ctx.createMediaElementSource(audioA);
      analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = .78;
      src.connect(analyser); analyser.connect(ctx.destination);
      freq = new Uint8Array(analyser.frequencyBinCount);
    } catch (e) { analyser = null; }
  }

  /* ---------- visualiser ---------- */
  var BARS = 20, peaks = new Array(BARS).fill(0), fake = new Array(BARS).fill(0), raf = 0, phase = 0, zeroFrames = 0;
  var reduce = false;
  try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  function drawFrame() {
    if (!g) return false;
    var w = canvas.width, h = canvas.height;
    g.clearRect(0, 0, w, h);
    var bw = Math.floor(w / BARS), gap = 1;
    var real = analyser && current === audioA;
    if (real) {
      analyser.getByteFrequencyData(freq);
      var sum = 0;
      for (var k = 0; k < freq.length; k += 4) sum += freq[k];
      // some streams hand us silence even though they play: don't sit there looking dead
      zeroFrames = sum ? 0 : zeroFrames + 1;
      if (state.playing && zeroFrames > 90) real = false;
    }
    phase += .08;
    for (var i = 0; i < BARS; i++) {
      var v;
      if (real) {
        var bin = Math.floor(Math.pow(i / BARS, 1.6) * (freq.length - 1));
        v = freq[bin] / 255;
      } else if (state.playing && reduce) {
        v = .25 + .5 * Math.abs(Math.sin(i * 1.7));   // still frame, for whoever asked for less motion
      } else if (state.playing) {
        // this stream won't share its spectrum, so these bars are a stand-in
        var target = Math.max(0, (Math.sin(phase * (.5 + i * .09) + i) * .5 + .5) * (1 - i / (BARS * 1.5)) * (.55 + Math.random() * .45));
        fake[i] += (target - fake[i]) * .25;
        v = fake[i];
      } else v = 0;
      v = Math.max(0, Math.min(1, v));
      var bh = Math.round(v * (h - 4));
      var x = i * bw;
      for (var y = 0; y < bh; y += 3) {           // stacked blocks, like the real thing
        var t = y / (h - 4);
        g.fillStyle = t > .72 ? "#c9452a" : t > .42 ? "#d9a12c" : "#8a9a3c";
        g.fillRect(x, h - 2 - y - 2, bw - gap, 2);
      }
      peaks[i] = Math.max(peaks[i] - .9, bh);      // falling peak caps
      if (peaks[i] > 0) { g.fillStyle = "#f0dcae"; g.fillRect(x, h - 4 - peaks[i], bw - gap, 1); }
    }
    var alive = state.playing || peaks.some(function (p) { return p > 0; });
    if (!alive) g.clearRect(0, 0, w, h);
    return alive;
  }
  function loop() { raf = drawFrame() && !reduce ? requestAnimationFrame(loop) : 0; }
  function kickViz() {
    if (!g) return;
    drawFrame();                                   // paint at once, don't wait for a frame
    if (!raf && !reduce) raf = requestAnimationFrame(loop);
  }

  /* ---------- display ---------- */
  function setTitle(txt) {
    elTitle.textContent = txt;
    // scroll only when it doesn't fit
    requestAnimationFrame(function () {
      var box = elTitle.parentNode;
      var over = elTitle.scrollWidth > box.clientWidth + 2;
      box.classList.toggle("scroll", over && !reduce);
      if (over) box.style.setProperty("--shift", (box.clientWidth - elTitle.scrollWidth - 12) + "px");
    });
  }
  function tickTime() {
    if (state.kind === "station") {
      elTime.textContent = state.playing || state.startedAt ? mmss((Date.now() - state.startedAt) / 1000) : "00:00";
    } else {
      elTime.textContent = mmss(current.currentTime);
      if (isFinite(current.duration) && current.duration > 0) {
        elSeek.disabled = false;
        if (!seeking) elSeek.value = Math.round(current.currentTime / current.duration * 1000);
      } else { elSeek.disabled = true; elSeek.value = 0; }
    }
  }
  setInterval(function () { if (state.playing) tickTime(); }, 500);

  /* ---------- playback ---------- */
  function other(a) { return a === audioA ? audioB : audioA; }

  function attach(a) {
    ["playing", "pause", "ended", "error", "waiting", "stalled"].forEach(function (ev) {
      a.addEventListener(ev, function () {
        if (a !== current) return;
        if (ev === "playing") {
          state.playing = true; elPlay.textContent = "||"; elPlay.title = elPlay.ariaLabel = "Pausar";
          if (!state.startedAt) state.startedAt = Date.now();
          kickViz(); renderPane();
        } else if (ev === "pause") {
          state.playing = false; elPlay.textContent = ">"; elPlay.title = elPlay.ariaLabel = "Tocar"; renderPane();
        } else if (ev === "ended") {
          state.playing = false; elPlay.textContent = ">";
          if (state.kind === "track") skip(1);
        } else if (ev === "waiting" || ev === "stalled") {
          elMeta.textContent = "carregando…";
        }
      });
    });
  }
  attach(audioA); attach(audioB);

  // when A fails on a cross-origin stream, retry the same url on B (no analyser)
  audioA.addEventListener("error", function () {
    if (current !== audioA || !pendingUrl) return;
    if (triedB) { failed(); return; }
    triedB = true;
    playOn(audioB, pendingUrl);
  });
  audioB.addEventListener("error", function () { if (current === audioB) failed(); });

  var pendingUrl = null, triedB = false, seeking = false;

  function failed() {
    state.playing = false; elPlay.textContent = ">";
    elMeta.textContent = "não rolou";
    setTitle((state.kind === "station" ? "estação fora do ar" : "não consegui tocar") + " — tenta outra");
  }

  function playOn(a, url) {
    other(a).pause();
    current = a;
    if (a === audioA) initGraph();
    a.src = url;
    a.volume = elVol.value / 100;
    var p = a.play();
    if (p && p.catch) p.catch(function (err) { if (err && err.name === "NotAllowedError") { state.playing = false; elPlay.textContent = ">"; elMeta.textContent = "clica no >"; } });
    if (ctx && ctx.state === "suspended") ctx.resume();
  }

  function playItem(i) {
    var item = state.list[i];
    if (!item) return;
    state.index = i;
    state.kind = item.kind;
    state.startedAt = 0;
    elSeek.value = 0; elSeek.disabled = item.kind === "station";
    win.classList.toggle("live", item.kind === "station");
    pendingUrl = item.url; triedB = false;
    elMeta.textContent = (item.kind === "station" ? "ao vivo" + (item.bitrate ? " · " + item.bitrate + "k" : "") : (item.meta || ""));
    setTitle(item.title + (item.sub ? " — " + item.sub : ""));
    playOn(audioA, item.url);
    renderPane();
  }

  function toggle() {
    if (state.index < 0) {
      if (state.list.length) playItem(0);
      else if (state.tab === "radio" && !state.loading) loadTag(TAGS[0]);
      return;
    }
    if (current.paused) {
      if (state.kind === "station" && current.src) { pendingUrl = current.src; playOn(current, current.src); }  // reconnect a dropped stream
      else { current.play(); if (ctx && ctx.state === "suspended") ctx.resume(); }
    } else current.pause();
  }
  function stop() {
    audioA.pause(); audioB.pause();
    try { current.currentTime = 0; } catch (e) {}
    state.playing = false; state.startedAt = 0;
    elPlay.textContent = ">"; elTime.textContent = "00:00"; elSeek.value = 0;
    renderPane();
  }
  function skip(d) {
    if (!state.list.length) return;
    var i = state.index < 0 ? 0 : (state.index + d + state.list.length) % state.list.length;
    playItem(i);
  }

  elVol.value = ls("vol") || 80;
  audioA.volume = audioB.volume = elVol.value / 100;
  elVol.addEventListener("input", function () {
    audioA.volume = audioB.volume = elVol.value / 100;
    ls("vol", elVol.value);
  });
  elSeek.addEventListener("pointerdown", function () { seeking = true; });
  elSeek.addEventListener("change", function () {
    seeking = false;
    if (isFinite(current.duration) && current.duration > 0) current.currentTime = elSeek.value / 1000 * current.duration;
  });

  /* ---------- panes ---------- */
  function trackItems() {
    return TRACKS.map(function (t) {
      return { kind: "track", title: t.title || t.src, sub: t.artist || "", url: t.src, meta: t.year || "" };
    });
  }

  function setTab(name) {
    state.tab = name;
    win.querySelectorAll("[data-tab]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.tab === name)); });
    if (name === "faixas") { state.list = trackItems(); state.index = findPlaying(); }
    renderPane();
    if (name === "radio" && !state.tag && !state.loading) loadTag(TAGS[0]);
  }
  function findPlaying() {
    if (!current.src) return -1;
    for (var i = 0; i < state.list.length; i++) {
      var u = state.list[i].url;
      if (u && (current.src === u || current.src.indexOf(u) > -1 || u.indexOf(current.src) > -1)) return i;
    }
    return -1;
  }
  win.querySelectorAll("[data-tab]").forEach(function (b) {
    b.addEventListener("click", function () { setTab(b.dataset.tab); });
  });

  function renderPane() {
    if (state.tab === "faixas") {
      if (!TRACKS.length) {
        elPane.innerHTML = '<p class="pl-empty">Sem faixas ainda. Joga uns <b>.mp3</b> na pasta <code>assets/</code> e lista em <code>content.js</code> (<code>window.TRACKS</code>). Enquanto isso, tem <button class="pl-link" data-go="radio">rádio</button>.</p>';
        var go = elPane.querySelector("[data-go]"); if (go) go.addEventListener("click", function () { setTab("radio"); });
        return;
      }
      elPane.innerHTML = '<ul class="pl-list">' + state.list.map(function (t, i) {
        return '<li><button class="pl-row' + (i === state.index ? " on" : "") + '" data-i="' + i + '">' +
          '<span class="pl-n">' + (i + 1) + '.</span><span class="pl-t">' + esc(t.title) + (t.sub ? ' <i>— ' + esc(t.sub) + "</i>" : "") + "</span>" +
          (i === state.index && state.playing ? '<span class="pl-eq" aria-hidden="true">|||</span>' : "") + "</button></li>";
      }).join("") + "</ul>";
      bindRows();
      return;
    }

    // radio
    var chips = '<div class="pl-chips">' +
      '<button class="btn pl-chip" data-tag="__fav" aria-pressed="' + (state.tag === "__fav") + '">* favoritas</button>' +
      TAGS.map(function (t) { return '<button class="btn pl-chip" data-tag="' + esc(t) + '" aria-pressed="' + (state.tag === t) + '">' + esc(t) + "</button>"; }).join("") + "</div>" +
      '<form class="pl-search" id="pl-search"><input type="search" id="pl-q" placeholder="procurar estação…" aria-label="Procurar estação"><button class="btn" type="submit">ir</button></form>';
    var body = state.loading ? '<p class="pl-empty">procurando…</p>'
      : !state.list.length ? '<p class="pl-empty">nada encontrado aqui.</p>'
      : '<ul class="pl-list">' + state.list.map(function (s, i) {
          var fav = state.favs.some(function (f) { return f.url === s.url; });
          return '<li><button class="pl-row' + (i === state.index ? " on" : "") + '" data-i="' + i + '">' +
            '<span class="pl-t">' + esc(s.title) + "</span>" +
            '<span class="pl-m">' + esc(s.meta || "") + "</span>" +
            (i === state.index && state.playing ? '<span class="pl-eq" aria-hidden="true">|||</span>' : "") + "</button>" +
            '<button class="pl-fav' + (fav ? " on" : "") + '" data-fav="' + i + '" aria-label="' + (fav ? "Tirar das favoritas" : "Salvar nas favoritas") + '" title="' + (fav ? "Tirar das favoritas" : "Salvar nas favoritas") + '">' + (fav ? "*" : "o") + "</button></li>";
        }).join("") + "</ul>";
    elPane.innerHTML = chips + body;
    elPane.querySelectorAll("[data-tag]").forEach(function (b) {
      b.addEventListener("click", function () { b.dataset.tag === "__fav" ? showFavs() : loadTag(b.dataset.tag); });
    });
    var form = document.getElementById("pl-search");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = document.getElementById("pl-q").value.trim();
      if (q) search("/json/stations/search?limit=80&hidebroken=true&order=votes&reverse=true&name=" + encodeURIComponent(q), q);
    });
    elPane.querySelectorAll("[data-fav]").forEach(function (b) {
      b.addEventListener("click", function () {
        var s = state.list[+b.dataset.fav];
        var at = state.favs.findIndex(function (f) { return f.url === s.url; });
        if (at > -1) state.favs.splice(at, 1); else state.favs.push({ title: s.title, url: s.url, meta: s.meta, bitrate: s.bitrate });
        ls("favs", JSON.stringify(state.favs));
        renderPane();
      });
    });
    bindRows();
  }
  function bindRows() {
    elPane.querySelectorAll("[data-i]").forEach(function (b) {
      if (b.hasAttribute("data-fav")) return;
      b.addEventListener("click", function () { playItem(+b.dataset.i); });
    });
  }

  /* ---------- radio browser ---------- */
  function clean(list) {
    var seen = {}, out = [];
    list.forEach(function (s) {
      var url = s.url_resolved || s.url || "";
      var name = (s.name || "").replace(/\s+/g, " ").trim();
      if (url.indexOf("https:") !== 0) return;          // http streams are blocked on an https page
      if (!name || name.length > 52) return;            // the directory has some very spammy names
      var key = name.toLowerCase();
      if (seen[key]) return;
      seen[key] = 1;
      out.push({
        kind: "station", title: name, url: url, bitrate: s.bitrate || 0,
        meta: [s.codec, s.bitrate ? s.bitrate + "k" : "", (s.countrycode || "").toUpperCase()].filter(Boolean).join(" · ")
      });
    });
    return out.slice(0, 40);
  }
  function fetchJSON(path, i) {
    i = i || 0;
    return fetch(SERVERS[i] + path, { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(function (e) { if (i + 1 < SERVERS.length) return fetchJSON(path, i + 1); throw e; });
  }
  function search(path, label) {
    state.loading = true; state.tag = label; renderPane();
    fetchJSON(path).then(function (j) {
      state.loading = false;
      state.list = clean(j);
      state.index = findPlaying();
      renderPane();
    }).catch(function () {
      state.loading = false; state.list = [];
      elPane.innerHTML = '<p class="pl-empty">o diretório de rádios não respondeu. tenta de novo daqui a pouco.</p>';
    });
  }
  function loadTag(tag) {
    search("/json/stations/bytag/" + encodeURIComponent(tag) + "?limit=90&hidebroken=true&order=votes&reverse=true", tag);
  }
  function showFavs() {
    state.tag = "__fav";
    state.list = state.favs.map(function (f) { return { kind: "station", title: f.title, url: f.url, meta: f.meta, bitrate: f.bitrate }; });
    state.index = findPlaying();
    renderPane();
  }

  /* ---------- go ---------- */
  if (ls("hidden") === "1") setHidden(true);
  var shadePref = ls("shade");
  // on a phone it starts rolled up, so it doesn't sit on top of the page
  if (shadePref === "1" || (shadePref === null && window.innerWidth < 640)) win.classList.add("shaded");
  setTab(state.tab);

  /* so the virtual-insanity clip can hush the radio before it starts */
  window.SomExe = { pause: function () { stop(); }, isPlaying: function () { return state.playing; } };

  /* let the cheat codes play with the player too */
  if (window.Cheat) {
    var oldWins = window.Cheat.wins;
    window.Cheat.wins = function () { return oldWins().concat(mount.classList.contains("hidden") ? [] : [win]); };
  }
})();
