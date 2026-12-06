(function () {
  var SITE = window.SITE;
  var POSTS = (window.POSTS || []).slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
  var app = document.getElementById("app");
  var state = { closed: {} };
  var zTop = 10;
  var API = "https://api.dicionario-aberto.net";

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  var MES_CURTO = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  function fmt(d) { try { var p = d.split("-"); return (+p[2]) + " " + MES_CURTO[(+p[1]) - 1] + " " + p[0]; } catch (e) { return d; } }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function tone(s) { return "tone-" + (hash(s) % 6); }
  function slugFile(p) { return p.slug + ".html"; }

  /* ---------- clock ---------- */
  var clock = document.getElementById("clock");
  function tick() { clock.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }
  tick(); setInterval(tick, 20000);

  /* ---------- window helper ---------- */
  function winHTML(title, icon, body, cls, extra) {
    return '<section class="win ' + (cls || "") + '" ' + (extra || "") + '>' +
      '<div class="titlebar"><span aria-hidden="true">' + (icon || "#") + '</span><span class="ttl">' + esc(title) + '</span>' +
      '<button class="wbtn" data-act="min" aria-label="Minimizar janela" title="Minimizar">_</button>' +
      '<button class="wbtn" data-act="close" aria-label="Fechar janela" title="Fechar">x</button></div>' +
      body + '</section>';
  }

  function setPos(win, x, y) {
    win._pos = { x: x, y: y };
    win.style.setProperty("--dx", x + "px");
    win.style.setProperty("--dy", y + "px");
  }

  function wire(scope) {
    scope.querySelectorAll(".win").forEach(function (win) {
      var bar = win.querySelector(".titlebar");
      win._pos = { x: 0, y: 0 };
      bar.addEventListener("pointerdown", function (e) {
        if (e.target.closest(".wbtn")) return;
        win.classList.remove("falling");
        var sx = e.clientX - win._pos.x, sy = e.clientY - win._pos.y;
        win.classList.add("dragging"); win.style.zIndex = ++zTop;
        try { bar.setPointerCapture(e.pointerId); } catch (err) {}
        function move(ev) { setPos(win, ev.clientX - sx, ev.clientY - sy); }
        function up() { win.classList.remove("dragging"); bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); bar.removeEventListener("pointercancel", up); }
        bar.addEventListener("pointermove", move); bar.addEventListener("pointerup", up); bar.addEventListener("pointercancel", up);
      });
      win.querySelectorAll(".wbtn").forEach(function (b) {
        b.addEventListener("click", function () {
          if (b.dataset.act === "min") { win.classList.toggle("min"); return; }
          var key = win.dataset.key;
          if (key) { state.closed[key] = true; renderGrid(); }
          else win.classList.toggle("min");
        });
      });
    });
  }

  /* ---------- footer / about ---------- */
  function about() {
    var body = '<div class="win-body about-body"><div><img class="avatar" src="' + esc(SITE.photo) + '" alt="Foto de ' + esc(SITE.name) + '" onerror="this.style.visibility=\'hidden\'">' +
      '<div class="polaroid-note">eu, nvr :D</div></div><div>' +
      "<h2>" + esc(SITE.name) + "</h2><p>" + esc(SITE.bio) + "</p>" +
      '<div class="buttons88">' + SITE.links.map(function (l) { return '<a class="b88 ' + tone(l.label) + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join("") + "</div>" +
      '<div class="badges">' + (SITE.badges || []).map(function (b) { return '<span class="badge">' + esc(b) + "</span>"; }).join("") + "</div>" +
      "</div></div>";
    var el = document.getElementById("about");
    el.className = "about";
    el.innerHTML = winHTML("about_the_webmaster.txt", "@", body, "tone-0", "") +
      '<p class="fine">Escrito a mão, sem propagandas, sem rastreio, sem necessidade de login. © ' + new Date().getFullYear() + " " + esc(SITE.name) + "<br>voce entrou aqui " + Number(counter) + (Number(counter) === 1 ? " vez" : " vezes") + ".</p>";
    wire(el);
  }

  /* ---------- counter ---------- */
  function visits() {
    var n = 1;
    try { n = (parseInt(localStorage.getItem("visits") || "0", 10) || 0) + 1; localStorage.setItem("visits", n); } catch (e) {}
    return String(n).padStart(6, "0");
  }
  var counter = visits();

  /* ---------- cover ---------- */
  function cover(p) {
    if (p.image) return '<div class="cover" style="background-image:url(\'' + esc(p.image) + '\')" role="img" aria-label="' + esc(p.title) + '"></div>';
    return '<div class="cover pat" aria-hidden="true">' + esc(p.emoji || "*") + "</div>";
  }

  /* ---------- palavra aleatória do dia (Dicionário Aberto) ---------- */
  function cleanText(s) { return String(s || "").replace(/_/g, "").replace(/\s+/g, " ").trim(); }

  function parseEntry(xml) {
    var def = "", pos = "";
    try {
      var doc = new DOMParser().parseFromString(xml, "text/xml");
      if (doc.getElementsByTagName("parsererror").length) throw new Error("xml");
      var d = doc.getElementsByTagName("def")[0];
      var g = doc.getElementsByTagName("gramGrp")[0];
      def = d ? d.textContent : "";
      pos = g ? cleanText(g.textContent) : "";
    } catch (e) {
      var m = /<def[^>]*>([\s\S]*?)<\/def>/.exec(xml || "");
      def = m ? m[1].replace(/<[^>]+>/g, "") : "";
    }
    // entries usually start with the word class between underscores, e.g. "_v. t._ (e der.) O mesmo que..."
    var lead = /^\s*_([^_]+)_\s*(\([^)]*\))?\s*/.exec(def);
    if (lead && !pos) { pos = cleanText(lead[1] + " " + (lead[2] || "")); def = def.slice(lead[0].length); }
    return { def: cleanText(def), pos: pos };
  }

  function getJSON(url) {
    return fetch(url, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }

  function fetchWord(tries) {
    return getJSON(API + "/random").then(function (r) {
      return getJSON(API + "/word/" + encodeURIComponent(r.word) + "/" + r.sense).then(function (res) {
        var entry = Array.isArray(res) ? res[0] : res;
        var parsed = parseEntry(entry && entry.xml);
        // prefer entries with a real definition (skip empty ones and bare "O mesmo que ..." cross-references)
        var weak = parsed.def.length < 30 || /^O mesmo que/i.test(parsed.def);
        if (weak && tries > 1) return fetchWord(tries - 1);
        return { word: r.word, sense: r.sense, def: parsed.def, pos: parsed.pos };
      });
    });
  }

  function loadWord() {
    var box = document.getElementById("wotd-body");
    if (!box) return;
    box.innerHTML = '<p class="wotd-loading">procurando uma palavra</p>';
    fetchWord(4).then(function (w) {
      if (!document.getElementById("wotd-body")) return;
      box.innerHTML = '<div class="wotd-label">Palavra aleatória do dia</div>' +
        '<div class="wotd-word">' + esc(w.word) + '</div>' +
        (w.pos ? '<div class="wotd-pos">' + esc(w.pos) + (w.sense > 1 ? " · acepção " + esc(w.sense) : "") + "</div>" : "") +
        '<p class="wotd-def">' + (w.def ? esc(w.def) : "Sem definição disponível para esta entrada.") + "</p>" +
        '<div class="wotd-actions"><button class="btn" id="wotd-again">&gt; outra palavra</button>' +
        '<span class="wotd-src">fonte: <a href="https://dicionario-aberto.net/" target="_blank" rel="noopener">Dicionário Aberto</a></span></div>';
      document.getElementById("wotd-again").addEventListener("click", loadWord);
    }).catch(function () {
      box.innerHTML = '<p class="wotd-def">Não consegui buscar uma palavra agora (a API pode estar fora do ar ou bloqueando o navegador).</p>' +
        '<div class="wotd-actions"><button class="btn" id="wotd-again">&gt; tentar de novo</button>' +
        '<span class="wotd-src"><a href="https://dicionario-aberto.net/" target="_blank" rel="noopener">Dicionário Aberto</a></span></div>';
      document.getElementById("wotd-again").addEventListener("click", loadWord);
    });
  }

  /* ---------- home ---------- */
  var MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  function unique(arr) { return arr.filter(function (v, i, a) { return v && a.indexOf(v) === i; }); }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function metaLine(p) { return [p.category, p.subcategory, fmt(p.date)].filter(Boolean).join(" · "); }
  function resetFilters() { state.cat = "Tudo"; state.sub = "Tudo"; state.year = "all"; state.month = "all"; state.sort = "new"; state.q = ""; }
  resetFilters();

  function home() {
    document.title = SITE.title;
    setTask("bem-vindo ao " + SITE.title);
    var statuses = SITE.statuses || [];
    var status = statuses.length ? statuses[Math.floor(Math.random() * statuses.length)] : "";
    var heroBody = '<div class="win-body hero-grid"><div class="hero-text"><div class="eyebrow">' + esc(SITE.eyebrow || "come on in") + '</div>' +
      '<h1>' + esc(SITE.title) + '</h1><p class="tagline">' + esc(SITE.tagline) + "</p>" +
      (status ? '<div class="status">' + esc(status) + "</div>" : "") + "</div>" +
      '<figure class="hero-photo"><img src="' + esc(SITE.photo) + '" alt="Foto de ' + esc(SITE.name) + '" onerror="this.parentNode.style.display=\'none\'"><figcaption>eu, na vida real</figcaption></figure></div>';
    var tool = '<div class="win-body"><div class="frow"><label for="search">Endereço:</label>' +
      '<div class="addr"><span aria-hidden="true">&gt;</span><input id="search" type="search" autocomplete="off" placeholder="buscar, ou digitar um código secreto" value="' + esc(state.q) + '"></div></div>' +
      '<div id="filter-chips"></div></div>';

    app.innerHTML = '<div class="stack">' +
      winHTML("hey.txt", "*", heroBody, "hero tone-0", "") +
      winHTML("palavra_aleatoria_do_dia.txt", "=", '<div class="win-body" id="wotd-body"></div>', "wotd tone-4", "") +
      winHTML("explorer: /things_i_like", "/", tool, "toolbar tone-5", "") +
      '<div id="grid" class="grid"></div><div id="closed" class="closed-note"></div></div>';
    wire(app);
    loadWord();
    var s = document.getElementById("search");
    s.addEventListener("input", function () { state.q = s.value; renderGrid(); });
    s.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      var code = s.value.trim().toLowerCase();
      if (code && window.Cheat && window.Cheat.run(code)) { s.value = ""; state.q = ""; renderGrid(); }
    });
    renderFilters();
    renderGrid();
  }

  function chips(field, values, current) {
    return values.map(function (v) {
      return '<button class="btn chip" data-f="' + field + '" data-v="' + esc(v) + '" aria-pressed="' + (v === current) + '">' + esc(v) + "</button>";
    }).join("");
  }
  function select(name, label, options, current) {
    return '<label class="sel-wrap"><span class="sr">' + esc(label) + '</span><select class="sel" data-sel="' + name + '">' +
      options.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === current ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></label>";
  }

  function renderFilters() {
    var box = document.getElementById("filter-chips");
    if (!box) return;
    var cats = ["Tudo"].concat(unique(POSTS.map(function (p) { return p.category; })));
    var subs = unique(POSTS.filter(function (p) { return state.cat === "Tudo" || p.category === state.cat; }).map(function (p) { return p.subcategory; }));
    var years = unique(POSTS.map(function (p) { return p.date.slice(0, 4); })).sort().reverse();
    var h = '<div class="frow"><span class="flabel">Categoria</span>' + chips("cat", cats, state.cat) + "</div>";
    if (subs.length) h += '<div class="frow"><span class="flabel">Subcategoria</span>' + chips("sub", ["Tudo"].concat(subs), state.sub) + "</div>";
    h += '<div class="frow"><span class="flabel">Quando</span>' +
      select("year", "Ano", [["all", "Qualquer ano"]].concat(years.map(function (y) { return [y, y]; })), state.year) +
      select("month", "Mês", [["all", "Qualquer mês"]].concat(MONTHS.map(function (m, i) { return [pad2(i + 1), m]; })), state.month) +
      select("sort", "Ordem", [["new", "Mais novas primeiro"], ["old", "Mais antigas primeiro"]], state.sort) +
      '<button class="btn" id="clear-filters">limpar filtros</button><span class="count" id="count"></span></div>';
    box.innerHTML = h;
    box.querySelectorAll("[data-f]").forEach(function (b) {
      b.addEventListener("click", function () {
        state[b.dataset.f] = b.dataset.v;
        if (b.dataset.f === "cat") state.sub = "Tudo";
        renderFilters(); renderGrid();
      });
    });
    box.querySelectorAll("[data-sel]").forEach(function (el) {
      el.addEventListener("change", function () { state[el.dataset.sel] = el.value; renderGrid(); });
    });
    document.getElementById("clear-filters").addEventListener("click", clearAll);
  }

  function clearAll() {
    resetFilters();
    var s = document.getElementById("search"); if (s) s.value = "";
    renderFilters(); renderGrid();
  }

  function renderGrid() {
    var q = state.q.toLowerCase();
    var list = POSTS.filter(function (p) {
      return (state.cat === "Tudo" || p.category === state.cat) &&
        (state.sub === "Tudo" || p.subcategory === state.sub) &&
        (state.year === "all" || p.date.slice(0, 4) === state.year) &&
        (state.month === "all" || p.date.slice(5, 7) === state.month) &&
        !state.closed[p.slug] &&
        (!q || (p.title + " " + p.summary + " " + p.category + " " + (p.subcategory || "")).toLowerCase().indexOf(q) > -1);
    }).sort(function (a, b) { return state.sort === "old" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date); });
    var grid = document.getElementById("grid");
    grid.innerHTML = list.length ? list.map(function (p) {
      var body = '<div class="win-body">' + cover(p) +
        '<div class="meta" style="margin-top:8px">' + esc(metaLine(p)) + "</div>" +
        '<h3><a href="#/post/' + esc(p.slug) + '">' + esc(p.title) + "</a></h3><p>" + esc(p.summary) + "</p>" +
        '<a class="btn" href="#/post/' + esc(p.slug) + '">Abrir &gt;</a></div>';
      return winHTML(p.category.toLowerCase() + "/" + slugFile(p), p.emoji, body, "card " + tone(p.category), 'data-key="' + esc(p.slug) + '"');
    }).join("") : winHTML("404.txt", "?", '<div class="win-body empty">arquivo não encontrado. nada bate com essa combinação.<br><br><button class="btn" id="empty-clear">limpar filtros</button></div>', "tone-3", 'style="grid-column:1/-1"');
    wire(grid);
    var ec = document.getElementById("empty-clear"); if (ec) ec.addEventListener("click", clearAll);
    var cnt = document.getElementById("count"); if (cnt) cnt.textContent = list.length + " de " + POSTS.length + " janelas";
    var n = Object.keys(state.closed).length, c = document.getElementById("closed");
    c.innerHTML = n ? n + " janela" + (n > 1 ? "s fechadas" : " fechada") + " · " : "";
    if (n) { var r = document.createElement("button"); r.className = "btn"; r.textContent = "restaurar tudo"; r.onclick = function () { state.closed = {}; renderGrid(); }; c.appendChild(r); }
  }

  /* ---------- post ---------- */
  function post(slug) {
    var p = POSTS.filter(function (x) { return x.slug === slug; })[0];
    if (!p) { app.innerHTML = '<div class="stack post">' + winHTML("404.html", "!", '<div class="win-body empty">Página não encontrada. <a href="#/">Voltar ao início</a></div>', "tone-3") + "</div>"; wire(app); return; }
    document.title = p.title + " · " + SITE.title;
    setTask(p.title);
    var links = p.links && p.links.length ? '<div class="links out"><h3>Links</h3><ul>' + p.links.map(function (l) { return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a></li>"; }).join("") + "</ul></div>" : "";
    var tb = '<div class="win-toolbar"><a class="btn" href="#/">&lt; Voltar</a><div class="addr" style="flex:1"><span aria-hidden="true">=</span><input readonly value="~/' + esc(p.category.toLowerCase() + "/" + slugFile(p)) + '" aria-label="Caminho da página"></div></div>';
    var body = '<div class="win-body"><div class="meta">' + esc(metaLine(p)) + "</div><h1>" + esc(p.title) + "</h1>" + cover(p) +
      '<div class="content">' + p.body + "</div>" + links + "</div>";
    app.innerHTML = '<div class="stack post">' + winHTML(slugFile(p) + " - " + SITE.title, p.emoji, tb + body, tone(p.category), "") + "</div>";
    wire(app);
    window.scrollTo(0, 0);
  }

  function setTask(t) { document.getElementById("task-title").textContent = "[] " + t; }

  function route() {
    var m = location.hash.match(/^#\/post\/(.+)$/);
    if (m) return post(decodeURIComponent(m[1]));
    if (location.hash === "#about") return;
    home();
  }

  /* ---------- public helpers for cheats.js ---------- */
  var toastTimer;
  window.Cheat = {
    codes: function () { return Object.keys(window.CHEATS || {}); },
    run: function (code) {
      var c = (window.CHEATS || {})[code];
      if (!c) return false;
      this.toast("*** código ativado ***\n" + code);
      try { c.run(window.Cheat); } catch (e) { console.error(e); }
      return true;
    },
    toast: function (msg, ms) {
      var old = document.querySelector(".cheat-toast"); if (old) old.remove();
      var t = document.createElement("div");
      t.className = "cheat-toast"; t.setAttribute("role", "status"); t.textContent = msg;
      document.body.appendChild(t);
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { t.remove(); }, ms || 2400);
    },
    wins: function () { return Array.prototype.slice.call(document.querySelectorAll("#app .win, #about .win")); },
    /* add a class to every window for a while (CSS animations live in style.css) */
    animate: function (cls, ms, stagger) {
      this.wins().forEach(function (w, i) {
        if (stagger) w.style.setProperty("--d", (i * stagger) + "s");
        w.classList.remove(cls); void w.offsetWidth; w.classList.add(cls);
        setTimeout(function () { w.classList.remove(cls); }, ms);
      });
    },
    setPos: setPos,
    theme: function (name) { if (name) document.documentElement.setAttribute("data-theme", name === "fall" ? "" : name); return document.documentElement.getAttribute("data-theme") || "fall"; },
    reset: function () { document.body.className = ""; document.documentElement.removeAttribute("data-theme"); state.closed = {}; route(); about(); }
  };

  document.getElementById("tidy").addEventListener("click", function () { window.Cheat.reset(); });
  window.addEventListener("hashchange", route);
  about();
  route();
})();
