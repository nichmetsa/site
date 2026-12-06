/* ============================================================
   show-editor.js — monta e sincroniza a dança das janelas.
   Carregado só quando você digita  vi edit  na barra de busca.
   Visitante normal nunca baixa esse arquivo.

   COMO USAR
     1. digita  vi edit
     2. arrasta o scrub até o instante da música que te interessa
     3. arrasta as janelas pro lugar que elas devem estar NESSE instante
     4. tecla C (ou "capturar pose")
     5. repete. dá play pra conferir.
     6. "exportar" e cola o resultado em show-data.js

   TECLAS (com o editor aberto)
     espaço  toca / pausa          C  capturar pose
     esq/dir  anda 0.1s             T  tap (marca o tempo tocando)
     shift+esq/dir  anda 1s            delete  apaga a pose selecionada
   ============================================================ */
window.VIEdit = (function () {
  var el = null, listEl = null, open_ = false, sel = -1, outBox = null;
  var DRAFT = "vi.draft";

  function cfg() { return window.VI_SHOW; }
  function poses() { return cfg().poses; }
  function fmt(t) {
    t = Math.max(0, t);
    var m = Math.floor(t / 60), s = t - m * 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s.toFixed(2);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function sortPoses() { poses().sort(function (a, b) { return (+a.t) - (+b.t); }); }
  function changed() {
    sortPoses();
    window.VI.rebuild();
    try { localStorage.setItem(DRAFT, JSON.stringify(poses())); } catch (e) {}
    render();
  }

  /* ---------- painel ---------- */
  function build() {
    el = document.createElement("div");
    el.id = "vi-ed";
    el.innerHTML =
      '<section class="win tone-4">' +
        '<div class="titlebar"><span aria-hidden="true">+</span><span class="ttl">sync.exe — coreografia</span>' +
          '<button class="wbtn" data-ed="shade" title="Encolher">_</button>' +
          '<button class="wbtn" data-ed="close" title="Fechar">x</button></div>' +
        '<div class="win-body">' +
          '<div class="ed-head"><b id="ed-t">00:00.00</b><span id="ed-dur"></span><span id="ed-src"></span></div>' +
          '<input type="range" id="ed-scrub" min="0" max="10000" value="0" aria-label="Posição no vídeo">' +
          '<div class="ed-row">' +
            '<button class="btn" data-ed="-1">&lt;&lt;</button>' +
            '<button class="btn" data-ed="-.1">&lt;</button>' +
            '<button class="btn ed-play" data-ed="play">&gt;</button>' +
            '<button class="btn" data-ed="+.1">&gt;</button>' +
            '<button class="btn" data-ed="+1">&gt;&gt;</button>' +
            '<select class="sel" id="ed-rate" aria-label="Velocidade">' +
              '<option value="0.25">0.25×</option><option value="0.5">0.5×</option>' +
              '<option value="1" selected>1×</option></select>' +
          '</div>' +
          '<div class="ed-row">' +
            '<button class="btn ed-cap" data-ed="capture">* capturar pose <kbd>C</kbd></button>' +
            '<button class="btn" data-ed="tap">tap <kbd>T</kbd></button>' +
            '<label class="ed-chk"><input type="checkbox" id="ed-diff" checked> só o que mudou</label>' +
          '</div>' +
          '<div class="ed-row ed-gen">' +
            '<button class="btn" data-ed="scatter">espalhar na tela</button>' +
            '<button class="btn" data-ed="gen">gerar deriva a cada</button>' +
            '<input class="ed-num" id="ed-every" value="4" aria-label="Intervalo em segundos"><span>s</span>' +
            '<label class="ed-chk"><input type="checkbox" id="ed-spin" checked> girar</label>' +
          '</div>' +
          '<div class="ed-row ed-tip"><span>roda do mouse sobre uma janela = girar · shift = fino</span>' +
            '<button class="btn" data-ed="unspin">zerar giros</button></div>' +
          '<div id="ed-list" class="ed-list"></div>' +
          '<div class="ed-row ed-foot">' +
            '<button class="btn" data-ed="export">exportar</button>' +
            '<button class="btn" data-ed="clear">limpar tudo</button>' +
            '<span class="ed-hint" id="ed-hint"></span>' +
          '</div>' +
          '<div id="ed-out" hidden><textarea id="ed-ta" readonly rows="8" spellcheck="false"></textarea>' +
            '<div class="ed-row"><button class="btn" data-ed="copy">copiar</button>' +
            '<span class="ed-hint">cola isso em <code>show-data.js</code></span></div></div>' +
        '</div>' +
      '</section>';
    document.body.appendChild(el);
    listEl = el.querySelector("#ed-list");
    outBox = el.querySelector("#ed-out");

    el.addEventListener("click", onClick);
    el.querySelector("#ed-scrub").addEventListener("input", function () {
      window.VI.seek(this.value / 10000 * window.VI.duration());
    });
    el.querySelector("#ed-rate").addEventListener("change", function () { window.VI.rate(parseFloat(this.value)); });
    drag(el.querySelector(".titlebar"), el);
  }

  function drag(bar, box) {
    var p = { x: 0, y: 0 };
    bar.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".wbtn")) return;
      var sx = e.clientX - p.x, sy = e.clientY - p.y;
      try { bar.setPointerCapture(e.pointerId); } catch (err) {}
      function mv(ev) { p.x = ev.clientX - sx; p.y = ev.clientY - sy; box.style.transform = "translate(" + p.x + "px," + p.y + "px)"; }
      function up() { bar.removeEventListener("pointermove", mv); bar.removeEventListener("pointerup", up); }
      bar.addEventListener("pointermove", mv); bar.addEventListener("pointerup", up);
    });
  }

  /* ---------- ações ---------- */
  function onClick(e) {
    var b = e.target.closest("[data-ed]");
    if (!b) return;
    var a = b.dataset.ed;
    if (a === "close") return close();
    if (a === "shade") return el.classList.toggle("shaded");
    if (a === "play") return togglePlay();
    if (a === "capture") return capture(false);
    if (a === "tap") return capture(true);
    if (a === "scatter") return addPose(window.VI.time(), scatterPose(), {});
    if (a === "gen") return generate();
    if (a === "unspin") {
      window.VI.wins().forEach(function (w) { window.VI.setRot(w.el, 0); });
      hint("giros zerados — tecla C pra gravar");
      return;
    }
    if (a === "export") return doExport();
    if (a === "copy") return copyOut(b);
    if (a === "clear") return clearAll(b);
    if (a === "jump") return window.VI.seek(+poses()[+b.dataset.i].t);
    if (a === "del") { poses().splice(+b.dataset.i, 1); sel = -1; return changed(); }
    if (a === "+1" || a === "-1" || a === "+.1" || a === "-.1") return window.VI.seek(window.VI.time() + parseFloat(a));
  }

  function togglePlay() {
    if (window.VI.playing()) { window.VI.pause(); window.VI.editing(true); }
    else { window.VI.editing(false); window.VI.play(); }
    render();
  }

  /* captura o layout atual como pose no tempo atual */
  function capture(quick) {
    var t = Math.round(window.VI.time() * 1000) / 1000;
    var snap = window.VI.snapshot();              // { pos, rot }
    var pos = snap.pos, rot = snap.rot;
    var diffOnly = el.querySelector("#ed-diff").checked;
    if (diffOnly && poses().length) {
      var prev = resolvedAt(t);
      pos = {}; rot = {};
      Object.keys(snap.pos).forEach(function (k) {
        var p = prev.pos[k] || [0, 0];
        if (snap.pos[k][0] !== p[0] || snap.pos[k][1] !== p[1]) pos[k] = snap.pos[k];
      });
      Object.keys(snap.rot).forEach(function (k) {
        var r = prev.rot[k] || 0;
        if (Math.abs((snap.rot[k] || 0) - r) > .05) rot[k] = snap.rot[k];
      });
      if (!Object.keys(pos).length && !Object.keys(rot).length && !quick) {
        hint("nada mudou desde a pose anterior");
        return;
      }
    } else {
      // pose cheia: guarda só os giros que não são zero
      rot = {};
      Object.keys(snap.rot).forEach(function (k) { if (Math.abs(snap.rot[k]) > .05) rot[k] = snap.rot[k]; });
    }
    addPose(t, pos, rot);
  }

  /* onde cada janela estaria em t, segundo as poses já existentes
     (pergunta pro motor, pra usar exatamente a mesma interpolação) */
  function resolvedAt(t) {
    var pos = {}, rot = {};
    window.VI.wins().forEach(function (w) {
      var v = window.VI.valueAt(w.id, t);
      pos[w.id] = [Math.round(v.pos[0]), Math.round(v.pos[1])];
      rot[w.id] = Math.round(v.rot * 10) / 10;
    });
    return { pos: pos, rot: rot };
  }

  function addPose(t, pos, rot) {
    t = Math.round(t * 1000) / 1000;
    rot = rot || {};
    var existing = poses().filter(function (p) { return Math.abs(p.t - t) < .02; })[0];
    var n = Object.keys(pos).length, nr = Object.keys(rot).length;
    if (existing) {
      existing.pos = Object.assign(existing.pos || {}, pos);
      existing.rot = Object.assign(existing.rot || {}, rot);
      hint("pose em " + fmt(t) + " atualizada");
    } else {
      poses().push({ t: t, ease: "glide", easeRot: "glide", pos: pos, rot: rot });
      hint("pose em " + fmt(t) + " · " + n + " movida(s)" + (nr ? ", " + nr + " girada(s)" : ""));
    }
    changed();
  }

  /* espalha todas as janelas dentro da tela */
  function scatterPose() {
    var pose = {};
    window.VI.wins().forEach(function (w) {
      var e = w.el;
      if (!e.isConnected) return;
      var dx = e.style.getPropertyValue("--dx"), dy = e.style.getPropertyValue("--dy");
      e.style.setProperty("--dx", "0px"); e.style.setProperty("--dy", "0px");
      var r = e.getBoundingClientRect();
      var maxX = Math.max(10, window.innerWidth - r.width - 14);
      var maxY = Math.max(10, window.innerHeight - r.height - 64);
      var tx = 10 + Math.random() * maxX, ty = 10 + Math.random() * maxY;
      pose[w.id] = [Math.round(tx - r.left), Math.round(ty - r.top)];
      e.style.setProperty("--dx", dx); e.style.setProperty("--dy", dy);
    });
    return pose;
  }

  /* base automática: uma ou duas janelas deslizam (e giram) a cada N segundos */
  function generate() {
    var every = Math.max(.5, parseFloat(el.querySelector("#ed-every").value) || 4);
    var spin = el.querySelector("#ed-spin").checked;
    var dur = window.VI.duration();
    var ws = window.VI.wins().filter(function (w) { return w.el.isConnected; });
    if (!ws.length) return hint("nenhuma janela na tela");
    var first = { t: 0, ease: "glide", easeRot: "glide", pos: scatterPose(), rot: {} };
    var out = [first];
    var live = {};
    Object.keys(first.pos).forEach(function (k) { live[k] = first.pos[k]; });
    for (var t = every; t < dur; t += every) {
      var pos = {}, rot = {}, n = 1 + Math.floor(Math.random() * 2);
      for (var i = 0; i < n; i++) {
        var w = ws[Math.floor(Math.random() * ws.length)];
        var cur = live[w.id] || [0, 0];
        var r = w.el.getBoundingClientRect();
        var nx = Math.round(cur[0] + (Math.random() - .5) * window.innerWidth * .7);
        var ny = Math.round(cur[1] + (Math.random() - .5) * window.innerHeight * .45);
        nx = Math.max(cur[0] - r.left + 10, Math.min(cur[0] + (window.innerWidth - r.right - 10), nx));
        ny = Math.max(cur[1] - r.top + 10, Math.min(cur[1] + (window.innerHeight - r.bottom - 60), ny));
        pos[w.id] = [nx, ny];
        live[w.id] = [nx, ny];
        if (spin && Math.random() < .5) rot[w.id] = Math.round((Math.random() - .5) * 24);
      }
      out.push({
        t: Math.round(t * 100) / 100,
        ease: Math.random() < .18 ? "snap" : "glide",
        easeRot: Math.random() < .25 ? "swing" : "glide",
        pos: pos, rot: rot
      });
    }
    cfg().poses = out;
    sel = -1;
    hint(out.length + " poses geradas — agora ajusta no braço");
    changed();
  }

  function clearAll(b) {
    if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "tem certeza?"; setTimeout(function () { b.dataset.sure = ""; b.textContent = "limpar tudo"; }, 3000); return; }
    cfg().poses = []; sel = -1; b.textContent = "limpar tudo"; b.dataset.sure = "";
    changed();
  }

  /* ---------- exportar ---------- */
  function serialize() {
    var c = cfg();
    sortPoses();
    function block(name, obj, fmtv) {
      var keys = Object.keys(obj || {});
      if (!keys.length) return name + ": {}";
      return name + ": {\n" + keys.map(function (k) {
        return "      " + JSON.stringify(k) + ": " + fmtv(obj[k]);
      }).join(",\n") + "\n    }";
    }
    var lines = c.poses.map(function (p) {
      var parts = [
        "t: " + p.t,
        'ease: "' + (p.ease || "glide") + '"',
        'easeRot: "' + (p.easeRot || p.ease || "glide") + '"'
      ].join(", ");
      var pos = block("pos", p.pos, function (v) { return "[" + v[0] + ", " + v[1] + "]"; });
      var rot = block("rot", p.rot, function (v) { return String(v); });
      return "    { " + parts + ",\n    " + pos + ",\n    " + rot + " }";
    }).join(",\n");
    return "window.VI_SHOW = {\n" +
      "  video: " + JSON.stringify(c.video) + ",\n" +
      "  fade: " + (c.fade || 1.4) + ",\n" +
      "  duration: " + Math.round(window.VI.duration()) + ",\n" +
      "  scale: " + (c.scale !== false) + ",\n" +
      "  authorW: " + window.innerWidth + ",\n" +
      "  poses: [\n" + lines + "\n  ]\n};\n";
  }

  function doExport() {
    outBox.hidden = false;
    el.querySelector("#ed-ta").value = serialize();
    el.querySelector("#ed-ta").select();
  }
  function copyOut(b) {
    var ta = el.querySelector("#ed-ta");
    ta.select();
    var done = function () { b.textContent = "copiado!"; setTimeout(function () { b.textContent = "copiar"; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(ta.value).then(done, function () { try { document.execCommand("copy"); done(); } catch (e) {} });
    else { try { document.execCommand("copy"); done(); } catch (e) {} }
  }

  /* ---------- render ---------- */
  var hintTimer;
  function hint(msg) {
    var h = el && el.querySelector("#ed-hint");
    if (!h) return;
    h.textContent = msg;
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { h.textContent = ""; }, 3500);
  }

  function render() {
    if (!el) return;
    var ps = poses();
    listEl.innerHTML = ps.length ? ps.map(function (p, i) {
      var n = Object.keys(p.pos || {}).length, nr = Object.keys(p.rot || {}).length;
      return '<div class="ed-pose' + (i === sel ? " on" : "") + '" data-i="' + i + '">' +
        '<input class="ed-num ed-time" data-i="' + i + '" value="' + p.t + '" aria-label="Tempo da pose">' +
        '<select class="sel ed-ease" data-i="' + i + '" title="suavização do movimento" aria-label="Suavização do movimento">' +
          ["glide", "drift", "swing", "snap", "linear"].map(function (k) {
            return '<option value="' + k + '"' + ((p.ease || "glide") === k ? " selected" : "") + ">pos " + k + "</option>";
          }).join("") + "</select>" +
        '<select class="sel ed-easerot" data-i="' + i + '" title="suavização do giro (independente)" aria-label="Suavização do giro">' +
          ["glide", "drift", "swing", "snap", "linear"].map(function (k) {
            return '<option value="' + k + '"' + ((p.easeRot || p.ease || "glide") === k ? " selected" : "") + ">giro " + k + "</option>";
          }).join("") + "</select>" +
        '<span class="ed-n" title="janelas movidas / giradas">' + n + (nr ? "·" + nr + "g" : "") + "</span>" +
        '<button class="ed-mini" data-ed="jump" data-i="' + i + '" title="Ir pra esse instante">&gt;</button>' +
        '<button class="ed-mini" data-ed="del" data-i="' + i + '" title="Apagar">x</button>' +
        "</div>";
    }).join("") : '<p class="ed-empty">sem poses ainda. arrasta as janelas e tecla <kbd>C</kbd>, ou clica em “gerar deriva”.</p>';

    listEl.querySelectorAll(".ed-time").forEach(function (inp) {
      inp.addEventListener("change", function () { ps[+inp.dataset.i].t = parseFloat(inp.value) || 0; sel = -1; changed(); });
    });
    listEl.querySelectorAll(".ed-ease").forEach(function (s) {
      s.addEventListener("change", function () { ps[+s.dataset.i].ease = s.value; changed(); });
    });
    listEl.querySelectorAll(".ed-easerot").forEach(function (s) {
      s.addEventListener("change", function () { ps[+s.dataset.i].easeRot = s.value; changed(); });
    });
    listEl.querySelectorAll(".ed-pose").forEach(function (row) {
      row.addEventListener("click", function (e) {
        if (e.target.closest("[data-ed]") || e.target.closest("input,select")) return;
        sel = +row.dataset.i; window.VI.seek(+ps[sel].t); render();
      });
    });
    el.querySelector(".ed-play").textContent = window.VI.playing() ? "||" : ">";
  }

  function update() {
    if (!el) return;
    var t = window.VI.time(), d = window.VI.duration();
    el.querySelector("#ed-t").textContent = fmt(t);
    el.querySelector("#ed-dur").textContent = "/ " + fmt(d);
    el.querySelector("#ed-src").textContent = window.VI.hasVideo() ? "vídeo" : "relógio interno";
    var sc = el.querySelector("#ed-scrub");
    if (document.activeElement !== sc) sc.value = Math.round(t / d * 10000);
    var pb = el.querySelector(".ed-play");
    var want = window.VI.playing() ? "||" : ">";
    if (pb.textContent !== want) pb.textContent = want;
  }

  /* ---------- roda do mouse sobre uma janela = girar ---------- */
  function onWheel(e) {
    if (!open_ || window.VI.playing()) return;
    var w = e.target.closest(".win[data-vi]");
    if (!w) return;                       // o painel do editor não tem data-vi: rola normal
    e.preventDefault();
    var step = e.shiftKey ? .5 : 3;
    var deg = window.VI.rotate(w, e.deltaY > 0 ? step : -step);
    hint((w.getAttribute("data-vi") || "") + " · " + (deg > 0 ? "+" : "") + deg.toFixed(1) + "°");
  }

  /* ---------- teclado ---------- */
  function onKey(e) {
    if (!open_) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    var k = e.key.toLowerCase();
    if (k === "c") { e.preventDefault(); capture(false); }
    else if (k === "t") { e.preventDefault(); capture(true); }
    else if (k === " ") { e.preventDefault(); togglePlay(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); window.VI.seek(window.VI.time() - (e.shiftKey ? 1 : .1)); }
    else if (e.key === "ArrowRight") { e.preventDefault(); window.VI.seek(window.VI.time() + (e.shiftKey ? 1 : .1)); }
    else if ((e.key === "Delete" || e.key === "Backspace") && sel > -1) { e.preventDefault(); poses().splice(sel, 1); sel = -1; changed(); }
  }

  /* ---------- abrir / fechar ---------- */
  function open() {
    if (open_) return;
    open_ = true;
    if (!window.VI.isOpen()) window.VI.open({ editing: true });
    else window.VI.editing(true);
    window.VI.editing(true);
    if (!el) build();
    el.hidden = false;
    window.VI._hud({ update: update, needsTap: function () { hint("o navegador segurou o som: aperta >"); } });
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("wheel", onWheel, { capture: true, passive: false });

    // rascunho salvo?
    try {
      var d = localStorage.getItem(DRAFT);
      if (d && JSON.stringify(poses()) !== d) {
        var saved = JSON.parse(d);
        if (saved && saved.length) {
          hint("");
          var h = el.querySelector("#ed-hint");
          h.innerHTML = 'rascunho com ' + saved.length + ' poses · <button class="ed-mini" id="ed-use">usar</button> <button class="ed-mini" id="ed-drop">descartar</button>';
          el.querySelector("#ed-use").onclick = function () { cfg().poses = saved; changed(); hint("rascunho carregado"); };
          el.querySelector("#ed-drop").onclick = function () { try { localStorage.removeItem(DRAFT); } catch (e) {} hint("rascunho descartado"); };
        }
      }
    } catch (e) {}

    render();
    update();
  }
  function close() {
    if (!open_) return;
    open_ = false;
    document.removeEventListener("keydown", onKey, true);
    document.removeEventListener("wheel", onWheel, true);
    if (el) el.hidden = true;
    if (window.VI.isOpen()) window.VI.editing(false);
  }

  return { open: open, close: close, export: serialize, render: render };
})();
