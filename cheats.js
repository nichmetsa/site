/* ============================================================
   CHEAT CODES / EASTER EGGS
   Type a code in the search bar and press Enter.

   To add a new one, add an entry to CHEATS below:

     "mycode": { run: function (c) { ...your code... } }

   The helper `c` gives you:
     c.toast("text")                 show a message at the top
     c.wins()                        all the windows (array of elements)
     c.animate("fx-spin", 1200)      add a CSS class to every window for 1200ms
                                     (wrfite the @keyframes in style.css)
     c.setPos(win, x, y)             move a window (px, relative to where it sits)
     c.theme("vapor") / c.theme("fall")   switch colour theme
     c.reset()                       put everything back (also the "tidy up" button)
     c.run("360")                    trigger another cheat
   ============================================================ */
window.CHEATS = {

  /* every window does a full 360 */
  "360": { run: function (c) { c.animate("fx-spin", 1200); } },

  /* SSX Tricky: double spin with a pop, one after another */
  "tricky": { run: function (c) { c.animate("fx-trick", 2600, 0.07); } },

  /* Need for Speed Underground 2: nitrous */
  "nos": {
    run: function (c) {
      document.body.classList.add("fx-nos");
      c.toast("*** código ativado ***\nnitro!");
      setTimeout(function () { document.body.classList.remove("fx-nos"); }, 1500);
    }
  },

  /* The Matrix: green rain for a few seconds */
  "matrix": {
    run: function () {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var cv = document.createElement("canvas");
      cv.className = "fx-matrix"; cv.width = innerWidth; cv.height = innerHeight;
      document.body.appendChild(cv);
      var g = cv.getContext("2d"), size = 16, cols = Math.ceil(cv.width / size), drops = [];
      for (var i = 0; i < cols; i++) drops[i] = Math.random() * -40;
      var chars = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ0123456789", t0 = performance.now();
      (function frame(now) {
        var elapsed = now - t0;
        g.fillStyle = "rgba(0,0,0," + (elapsed > 4200 ? .25 : .08) + ")";
        g.fillRect(0, 0, cv.width, cv.height);
        g.font = size + "px monospace";
        for (var i = 0; i < cols; i++) {
          g.fillStyle = Math.random() > .96 ? "#d9ffd9" : "#19ff5a";
          g.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, drops[i] * size);
          if (drops[i] * size > cv.height && Math.random() > .975) drops[i] = 0;
          drops[i]++;
        }
        if (elapsed < 5200) requestAnimationFrame(frame); else cv.remove();
      })(t0);
    }
  },

  /* everything falls to the bottom of the screen */
  "gravity": {
    run: function (c) {
      c.wins().forEach(function (w) {
        var r = w.getBoundingClientRect();
        var floor = innerHeight - 58;
        var dy = Math.max(0, floor - r.bottom);
        var p = w._pos || { x: 0, y: 0 };
        w.classList.add("falling");
        c.setPos(w, p.x, p.y + dy);
      });
    }
  },

  /* a 1967 Beetle (ok, a car) drives across the screen */
  "fusca": {
    run: function (c) {
      var car = document.createElement("div");
      car.className = "fx-car"; car.textContent = "[=o=o]"; car.setAttribute("aria-hidden", "true");
      document.body.appendChild(car);
      c.toast("*** código ativado ***\nbrrrrrum brrrrum");
      setTimeout(function () { car.remove(); }, 3800);
    }
  },

  /* Seinfeld */
  "seinfeld": { run: function (c) { c.toast("*** código ativado ***\nyada yada yada", 3000); } },

  /* vaporwave theme (toggle). "fall" brings the default back */
  "vaporwave": { run: function (c) { c.theme(c.theme() === "vapor" ? "fall" : "vapor"); } },
  "fall": { run: function (c) { c.theme("fall"); } },

  /* list the codes */
  "help": { run: function (c) { c.toast("códigos:\n" + Object.keys(window.CHEATS).join(" · "), 5000); } }
};

/* Konami (cima cima baixo baixo esq dir esq dir B A) dispara um cheat */
(function () {
  var seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"], pos = 0;
  document.addEventListener("keydown", function (e) {
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = (k === seq[pos]) ? pos + 1 : (k === seq[0] ? 1 : 0);
    if (pos === seq.length) { pos = 0; window.Cheat.run("matrix"); }
  });
})();
