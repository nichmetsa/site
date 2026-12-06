/* ============================================================
   show.js — o motor da coreografia (cheat "virtual insanity")

   O clipe toca DENTRO da som.exe, no formato certo (sem corte e
   sem esticar). O fundo do site continua o mesmo. As outras
   janelas são os móveis: deslizam e giram no tempo do vídeo.

   Cada pose tem duas suavizações independentes:
     ease     = como a POSIÇÃO chega na pose
     easeRot  = como a ROTAÇÃO chega na pose

   Se o mp4 não estiver na pasta, roda num relógio interno —
   dá pra montar a dança sem o arquivo.

   API (window.VI), usada também pelo editor:
     VI.open() / VI.close() / VI.toggle()
     VI.play() / VI.pause() / VI.seek(t) / VI.rate(r)
     VI.time() / VI.duration() / VI.isOpen() / VI.hasVideo()
     VI.wins()        -> [{id, el}]
     VI.snapshot()    -> { pos:{id:[x,y]}, rot:{id:graus} }
     VI.rotate(el, d) -> gira uma janela (usado pelo editor)
     VI.getRot(el) / VI.setRot(el, deg)
     VI.rebuild() / VI.apply(t) / VI.editing(bool)
   ============================================================ */
window.VI = (function () {
  function cfg() {
    return window.VI_SHOW || (window.VI_SHOW = { video: "assets/virtual-insanity-web.mp4", fade: 1.4, duration: 220, scale: true, authorW: 1280, poses: [] });
  }

  var on = false, editing = false;
  var hudEl = null, video = null, hud = null, tv = null, tvRestore = null, floatWin = null;
  var wins = [], home = [], timeline = {}, raf = 0;
  var fakeT = 0, fakeRate = 1, fakeLast = 0, fakePlaying = false, videoOk = false;

  /* ---------- suavizações ---------- */
  var EASE = {
    linear: function (u) { return u; },
    glide: function (u) { return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; },
    drift: function (u) { return 1 - Math.pow(1 - u, 3); },
    swing: function (u) { var c = 1.70158, c3 = c + 1; return 1 + c3 * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); },
    snap: function (u) { return u >= 1 ? 1 : 0; }
  };
  function ease(name) { return EASE[name] || EASE.glide; }

  /* ---------- as janelas ---------- */
  function collect() {
    var list = (window.Cheat && window.Cheat.wins) ? window.Cheat.wins()
      : Array.prototype.slice.call(document.querySelectorAll("#app .win, #about .win, #player .win"));
    var seen = {};
    wins = [];
    list.forEach(function (el) {
      var t = el.querySelector(".ttl");
      var id = (t ? t.textContent : "").replace(/\s+/g, " ").trim() || "janela";
      if (seen[id]) { seen[id]++; id = id + " #" + seen[id]; } else seen[id] = 1;
      el.setAttribute("data-vi", id);
      wins.push({ id: id, el: el });
    });
    return wins;
  }
  function readPos(el) {
    return [parseFloat(el.style.getPropertyValue("--dx")) || 0, parseFloat(el.style.getPropertyValue("--dy")) || 0];
  }
  function getRot(el) { return parseFloat(el.style.getPropertyValue("--rot")) || 0; }
  function setRot(el, deg) { el.style.setProperty("--rot", (Math.round(deg * 100) / 100) + "deg"); }
  function writeAll(el, x, y, deg) {
    el.style.setProperty("--dx", Math.round(x * 100) / 100 + "px");
    el.style.setProperty("--dy", Math.round(y * 100) / 100 + "px");
    setRot(el, deg);
    if (el._pos) { el._pos.x = x; el._pos.y = y; }   // mantém o arrastar coerente
  }
  function rotate(el, delta) { setRot(el, getRot(el) + delta); return getRot(el); }

  /* ---------- linha do tempo ---------- */
  function rebuild() {
    var poses = cfg().poses.slice().sort(function (a, b) { return (+a.t) - (+b.t); });
    timeline = {};
    wins.forEach(function (w) {
      var pk = [], rk = [];
      poses.forEach(function (p, i) {
        // só vira chave a pose que CITA a janela. Quem não é citado continua
        // indo pro próximo valor citado, em vez de congelar — assim dá pra
        // inserir poses pra uma janela sem travar as outras.
        var v = p.pos && p.pos[w.id];
        if (v && v.length >= 2) {
          if (!pk.length && i > 0) pk.push({ t: +poses[i - 1].t || 0, v: [0, 0], ease: p.ease || "glide" });
          pk.push({ t: +p.t || 0, v: [+v[0], +v[1]], ease: p.ease || "glide" });
        }
        var r = p.rot && p.rot[w.id];
        if (r !== undefined && r !== null && r !== "") {
          if (!rk.length && i > 0) rk.push({ t: +poses[i - 1].t || 0, v: 0, ease: p.easeRot || p.ease || "glide" });
          rk.push({ t: +p.t || 0, v: +r, ease: p.easeRot || p.ease || "glide" });
        }
      });
      timeline[w.id] = { pos: pk, rot: rk };
    });
    return timeline;
  }

  /* onde uma janela está em t, segundo a linha do tempo atual */
  function valueAt(id, t) {
    var tl = timeline[id];
    if (!tl) return { pos: [0, 0], rot: 0 };
    var p = trackAt(tl.pos, t, lerpXY), r = trackAt(tl.rot, t, lerpN);
    return { pos: p || [0, 0], rot: r == null ? 0 : r };
  }

  /* interpola uma trilha; lerp recebe (a, b, u) */
  function trackAt(keys, t, lerp) {
    if (!keys || !keys.length) return null;
    if (t <= keys[0].t) return keys[0].v;
    var i = 0;
    while (i < keys.length - 1 && keys[i + 1].t <= t) i++;
    if (i >= keys.length - 1) return keys[keys.length - 1].v;
    var a = keys[i], b = keys[i + 1], span = b.t - a.t;
    var u = span > 0 ? (t - a.t) / span : 1;
    u = ease(b.ease)(Math.max(0, Math.min(1, u)));
    return lerp(a.v, b.v, u);
  }
  var lerpXY = function (a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; };
  var lerpN = function (a, b, u) { return a + (b - a) * u; };

  function scaleK() {
    var c = cfg();
    if (!c.scale) return 1;
    return Math.max(.35, Math.min(1.25, window.innerWidth / (c.authorW || 1280)));
  }

  function apply(t) {
    var k = scaleK();
    for (var i = 0; i < wins.length; i++) {
      var w = wins[i];
      if (!w.el.isConnected) continue;
      var tl = timeline[w.id];
      if (!tl) continue;
      var p = trackAt(tl.pos, t, lerpXY) || [0, 0];
      var r = trackAt(tl.rot, t, lerpN);
      writeAll(w.el, p[0] * k, p[1] * k, r == null ? 0 : r);   // o ângulo não escala
    }
  }

  /* ---------- relógio ---------- */
  function time() { return (videoOk && video) ? (video.currentTime || 0) : fakeT; }
  function duration() {
    if (videoOk && video && isFinite(video.duration) && video.duration > 0) return video.duration;
    return cfg().duration || 220;
  }
  function playing() { return (videoOk && video) ? !video.paused : fakePlaying; }

  function tickFake(now) {
    if (!fakeLast) fakeLast = now;
    var dt = (now - fakeLast) / 1000;
    fakeLast = now;
    if (fakePlaying) fakeT = Math.min(duration(), fakeT + dt * fakeRate);
  }
  function frame(now) {
    if (!on) { raf = 0; return; }
    if (!videoOk) tickFake(now);
    // montando a dança com o vídeo parado: não mexe, senão briga com o arrastar
    if (!(editing && !playing())) apply(time());
    if (hud) hud.update();
    syncHud();
    raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && on) raf = requestAnimationFrame(frame); }

  /* ---------- transporte ---------- */
  function play() {
    if (videoOk && video) { var p = video.play(); if (p && p.catch) p.catch(function () { needsTap(); }); }
    else { fakePlaying = true; fakeLast = 0; }
    kick();
  }
  function pause() {
    if (videoOk && video) video.pause();
    else fakePlaying = false;
  }
  function seek(t) {
    t = Math.max(0, Math.min(duration(), t));
    if (videoOk && video) { try { video.currentTime = t; } catch (e) {} }
    else fakeT = t;
    apply(t);
    if (hud) hud.update();
  }
  function rate(r) {
    if (videoOk && video) video.playbackRate = r;
    fakeRate = r;
  }

  /* ---------- a tv: o clipe dentro da som.exe ---------- */
  function mountTV() {
    video = document.createElement("video");
    video.id = "vi-video";
    video.setAttribute("playsinline", "");
    video.preload = "auto";

    var host = document.getElementById("player");
    var win = host && host.querySelector(".win");
    var body = win && win.querySelector(".win-body");

    if (body) {
      tvRestore = {
        host: host, win: win,
        hidden: host.classList.contains("hidden"),
        shaded: win.classList.contains("shaded"),
        title: null, titleText: ""
      };
      host.classList.remove("hidden");
      win.classList.remove("shaded");
      host.classList.add("vi-tv-host");
      win.classList.add("vi-tv");
      body.insertBefore(video, body.firstChild);
      tv = win;
    } else {
      // sem player na página: uma janelinha própria, no mesmo estilo
      floatWin = document.createElement("div");
      floatWin.id = "vi-float";
      floatWin.innerHTML = '<section class="win vi-tv tone-2">' +
        '<div class="titlebar"><span aria-hidden="true">~</span><span class="ttl">virtual insanity</span></div>' +
        '<div class="win-body"></div></section>';
      document.body.appendChild(floatWin);
      floatWin.querySelector(".win-body").appendChild(video);
      tv = floatWin.querySelector(".win");
      dragBy(tv.querySelector(".titlebar"), floatWin);
    }
  }
  /* só depois de collect(): renomear antes mudaria o id da janela e
     quebraria as poses que já citam "som.exe" */
  function labelTV() {
    if (!tvRestore) return;
    var ttl = tvRestore.win.querySelector(".ttl");
    if (ttl) { tvRestore.title = ttl; tvRestore.titleText = ttl.textContent; ttl.textContent = ttl.textContent + " — virtual insanity"; }
  }

  function unmountTV() {
    if (video && video.parentNode) video.parentNode.removeChild(video);
    if (tvRestore) {
      tvRestore.host.classList.remove("vi-tv-host");
      tvRestore.win.classList.remove("vi-tv");
      if (tvRestore.hidden) tvRestore.host.classList.add("hidden");
      if (tvRestore.shaded) tvRestore.win.classList.add("shaded");
      if (tvRestore.title) tvRestore.title.textContent = tvRestore.titleText;
    }
    if (floatWin) { floatWin.remove(); floatWin = null; }
    tv = null; tvRestore = null;
  }
  function dragBy(bar, box) {
    var p = { x: 0, y: 0 };
    bar.addEventListener("pointerdown", function (e) {
      var sx = e.clientX - p.x, sy = e.clientY - p.y;
      try { bar.setPointerCapture(e.pointerId); } catch (err) {}
      function mv(ev) { p.x = ev.clientX - sx; p.y = ev.clientY - sy; box.style.transform = "translate(" + p.x + "px," + p.y + "px)"; }
      function up() { bar.removeEventListener("pointermove", mv); bar.removeEventListener("pointerup", up); }
      bar.addEventListener("pointermove", mv); bar.addEventListener("pointerup", up);
    });
  }

  /* ---------- hud ---------- */
  function needsTap() {
    var b = document.getElementById("vi-tap");
    if (b) b.hidden = false;
    if (hud && hud.needsTap) hud.needsTap();
  }
  function syncHud() {
    var b = document.getElementById("vi-pp");
    if (b) { var want = playing() ? "||" : ">"; if (b.textContent !== want) b.textContent = want; }
  }

  /* ---------- abrir / fechar ---------- */
  function open(opts) {
    if (on) return;
    opts = opts || {};
    on = true;
    editing = !!opts.editing;

    try { if (window.SomExe && window.SomExe.isPlaying && window.SomExe.isPlaying()) window.SomExe.pause(); } catch (e) {}

    document.body.classList.add("vi-on");
    if (editing) document.body.classList.add("vi-editing");

    mountTV();                 // a tv entra antes de medir as janelas
    collect();                 // ids fixados aqui (som.exe continua "som.exe")
    labelTV();                 // só agora muda o texto da barra de título
    home = wins.map(function (w) { return { el: w.el, p: readPos(w.el), r: getRot(w.el) }; });
    wins.forEach(function (w) { w.el.classList.remove("falling"); });
    rebuild();

    hudEl = document.createElement("div");
    hudEl.id = "vi-hud";
    hudEl.innerHTML =
      '<div id="vi-note" hidden></div>' +
      '<div id="vi-bar"><span id="vi-label">virtual insanity</span>' +
        '<button class="btn" id="vi-pp" aria-label="Tocar/pausar">&gt;</button>' +
        '<button class="btn" id="vi-tap" hidden>&gt; tocar</button>' +
        '<button class="btn" id="vi-exit">sair (esc)</button></div>';
    document.body.appendChild(hudEl);

    var note = document.getElementById("vi-note");
    var tap = document.getElementById("vi-tap");
    document.getElementById("vi-exit").addEventListener("click", function () { close(); });
    document.getElementById("vi-pp").addEventListener("click", function () { playing() ? pause() : play(); });
    tap.addEventListener("click", function () { tap.hidden = true; play(); });

    var src = cfg().video, settled = false, waiting = false;
    function useClock(msg) {
      videoOk = false;
      if (tv) tv.classList.add("no-video");
      note.hidden = false;
      note.innerHTML = msg;
      fakeLast = 0;
      fakePlaying = !editing;
      kick();
    }
    video.addEventListener("loadedmetadata", function () {
      settled = true;
      var pickUp = waiting ? fakeT : 0;        // se o relógio já andou, o vídeo entra no mesmo ponto
      videoOk = true;
      note.hidden = true;
      if (tv) { tv.classList.remove("no-video"); tv.classList.add("ready"); }
      if (pickUp) { try { video.currentTime = pickUp; } catch (e) {} }
      if (!editing) play(); else apply(time());
      kick();
    });
    video.addEventListener("error", function () {
      if (settled) return; settled = true;
      useClock("<b>cadê o vídeo?</b><br>põe o arquivo em <code>" + String(src).replace(/[<>&]/g, "") + "</code>.<br>" +
               "enquanto isso a dança roda no relógio interno.");
    });
    video.addEventListener("ended", function () { close(); });
    video.src = src;
    video.load();
    // arquivo grande demora: não desiste, só avisa e vai tocando no relógio interno
    setTimeout(function () {
      if (settled) return;
      waiting = true;
      useClock("<b>carregando o clipe…</b><br>arquivo grande. a dança já começou no relógio interno; o vídeo entra assim que chegar.");
    }, 8000);

    var hd = hudEl;
    requestAnimationFrame(function () { if (hd) hd.classList.add("in"); });
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("resize", onResize);
    kick();
  }

  function onResize() { if (on) apply(time()); }
  function onKey(e) { if (on && e.key === "Escape") { e.preventDefault(); close(); } }

  function close() {
    if (!on) return;
    on = false; editing = false;
    document.removeEventListener("keydown", onKey, true);
    window.removeEventListener("resize", onResize);
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    try { if (video) { video.pause(); video.removeAttribute("src"); video.load(); } } catch (e) {}
    unmountTV();
    if (hudEl) { hudEl.remove(); hudEl = null; }
    video = null; videoOk = false; fakePlaying = false;
    document.body.classList.remove("vi-on", "vi-editing");
    if (window.VIEdit && window.VIEdit.close) window.VIEdit.close();

    // volta deslizando (e desgirando) pro lugar
    var items = home.slice(), t0 = performance.now();
    var from = items.map(function (h) { return { p: readPos(h.el), r: getRot(h.el) }; });
    (function back(now) {
      var u = Math.min(1, (now - t0) / 800), e = EASE.glide(u);
      items.forEach(function (h, i) {
        if (!h.el.isConnected) return;
        writeAll(h.el,
          from[i].p[0] + (h.p[0] - from[i].p[0]) * e,
          from[i].p[1] + (h.p[1] - from[i].p[1]) * e,
          from[i].r + (h.r - from[i].r) * e);
      });
      if (u < 1) requestAnimationFrame(back);
    })(t0);
  }

  /* ---------- pro editor ---------- */
  function snapshot() {
    var pos = {}, rot = {}, k = scaleK();
    wins.forEach(function (w) {
      if (!w.el.isConnected) return;
      var v = readPos(w.el);
      pos[w.id] = [Math.round(v[0] / k), Math.round(v[1] / k)];   // guarda na escala de autoria
      rot[w.id] = Math.round(getRot(w.el) * 10) / 10;
    });
    return { pos: pos, rot: rot };
  }
  function setEditing(v) {
    editing = !!v;
    document.body.classList.toggle("vi-editing", editing);
    if (editing) pause();
  }

  return {
    open: open, close: close,
    toggle: function (o) { on ? close() : open(o); },
    play: play, pause: pause, seek: seek, rate: rate,
    time: time, duration: duration, playing: playing,
    isOpen: function () { return on; },
    hasVideo: function () { return videoOk; },
    wins: function () { return wins.slice(); },
    collect: collect,
    snapshot: snapshot,
    rebuild: rebuild,
    apply: apply,
    rotate: rotate, getRot: getRot, setRot: setRot,
    valueAt: valueAt,
    editing: setEditing,
    isEditing: function () { return editing; },
    _hud: function (h) { hud = h; },
    EASE: EASE
  };
})();

/* ---------- os cheats ---------- */
(function () {
  function addCheats() {
    var C = window.CHEATS;
    if (!C) return;
    C["virtual insanity"] = { run: function (c) { c.toast("*** código ativado ***\nvirtual insanity"); window.VI.open(); } };
    C["vi edit"] = { run: function (c) { c.toast("*** modo coreografia ***\nmonta a dança e exporta"); loadEditor(); } };
  }
  function loadEditor() {
    if (window.VIEdit) { window.VIEdit.open(); return; }
    var s = document.createElement("script");
    s.src = "show-editor.js";
    s.onload = function () { if (window.VIEdit) window.VIEdit.open(); };
    s.onerror = function () { if (window.Cheat) window.Cheat.toast("show-editor.js não está na pasta", 3000); };
    document.head.appendChild(s);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addCheats);
  else addCheats();
})();
