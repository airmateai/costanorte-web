/* Navidad 2026 · nieve en la portada, nieve posada en el titular y trineo cruzando.
   Se apaga solo el 7-ene-2027. Se quita borrando el <script> marcado con navidad-nieve. */
(function () {
  if (Date.now() > Date.parse('2027-01-07T23:59:59Z')) return;
  var hero = document.querySelector('.hero');
  if (!hero) return;
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = document.createElement('style');
  css.textContent =
    '#nv-nieve,#nv-trineo{position:absolute;pointer-events:none}' +
    '#nv-nieve{inset:0;width:100%;height:100%;z-index:1}' +
    '.hero__txt{z-index:2}' +
    '.nv-w{position:relative}' +
    '.nv-cap{position:absolute;left:0;top:0;pointer-events:none}' +
    '#nv-trineo{left:0;top:0;width:clamp(170px,22vw,300px);z-index:1;transform:translateX(-110%);will-change:transform;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))}' +
    '#nv-trineo svg{display:block;width:100%;height:auto;overflow:visible}';
  document.head.appendChild(css);

  /* ── 1. Nieve cayendo sobre el vídeo ── */
  if (!quieto) {
    var c = document.createElement('canvas');
    c.id = 'nv-nieve'; c.setAttribute('aria-hidden', 'true');
    var img = hero.querySelector('.hero__img');
    img ? img.after(c) : hero.prepend(c);
    var x = c.getContext('2d'), F = [], W = 0, H = 0, vis = true;
    var tam = function () {
      var d = Math.min(devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      F = Array.from({ length: Math.round(W / 11) }, function () {
        return { x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6,
                 v: .3 + Math.random() * .7, o: Math.random() * 6, a: .45 + Math.random() * .45 };
      });
    };
    tam(); addEventListener('resize', tam);
    var paso = function (t) {
      if (!vis) return;
      x.clearRect(0, 0, W, H); x.fillStyle = '#fff';
      for (var i = 0; i < F.length; i++) {
        var f = F[i];
        f.y += f.v; f.x += Math.sin(t / 1100 + f.o) * .35;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        x.globalAlpha = f.a; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill();
      }
      requestAnimationFrame(paso);
    };
    new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis) requestAnimationFrame(paso); }).observe(hero);
  }

  /* ── 2. Nieve posada encima de las letras del titular ── */
  var h1 = hero.querySelector('h1');
  if (h1 && !h1.querySelector('.nv-w')) {
    var palabras = h1.textContent.trim().split(/\s+/);
    h1.textContent = '';
    palabras.forEach(function (p, k) {
      var s = document.createElement('span'); s.className = 'nv-w'; s.textContent = p;
      h1.appendChild(s); if (k < palabras.length - 1) h1.appendChild(document.createTextNode(' '));
    });
  }
  function capas() {
    document.querySelectorAll('.nv-cap').forEach(function (n) { n.remove(); });
    hero.querySelectorAll('h1 .nv-w').forEach(function (sp, k) {
      var st = getComputedStyle(sp), d = Math.min(devicePixelRatio || 1, 2), fs = parseFloat(st.fontSize);
      var base = 0;
      var w = Math.ceil(sp.offsetWidth + fs * .3), h = Math.ceil(sp.offsetHeight);
      var m = document.createElement('canvas'); m.width = w; m.height = h;
      var mx = m.getContext('2d');
      mx.font = st.fontStyle + ' ' + st.fontWeight + ' ' + st.fontSize + ' ' + st.fontFamily;
      try { mx.letterSpacing = st.letterSpacing; } catch (e) {}
      /* el canvas no aplica font-stretch (72 %): se estrecha a mano hasta el ancho real de la palabra */
      var fm = mx.measureText('Hg'), cont = fm.fontBoundingBoxAscent + fm.fontBoundingBoxDescent;
      base = fm.fontBoundingBoxAscent + (sp.getClientRects()[0].height - cont) / 2;
      var real = sp.getClientRects()[0].width, med = mx.measureText(sp.textContent).width;
      if (med > 0) mx.setTransform(real / med, 0, 0, 1, 0, 0);
      mx.fillStyle = '#000'; mx.fillText(sp.textContent, 0, base);
      var px = mx.getImageData(0, 0, w, h).data, top = new Array(w).fill(-1);
      for (var u = 0; u < w; u++) for (var y = 0; y < h; y++) { if (px[(y * w + u) * 4 + 3] > 140) { top[u] = y; break; } }
      var cv = document.createElement('canvas'); cv.className = 'nv-cap'; cv.setAttribute('aria-hidden', 'true');
      cv.width = w * d; cv.height = h * d; cv.style.width = w + 'px'; cv.style.height = h + 'px';
      var g = cv.getContext('2d'); g.scale(d, d);
      var T = fs * .16, seed = 7 + k * 13;
      var rnd = function () { return (seed = (seed * 16807) % 2147483647) / 2147483647; };
      var ph = [rnd() * 6, rnd() * 6];
      g.shadowColor = 'rgba(20,45,70,.55)'; g.shadowBlur = fs * .05; g.shadowOffsetY = fs * .015; g.fillStyle = '#fff';
      var i = 0;
      while (i < w) {
        if (top[i] < 0) { i++; continue; }
        var j = i; while (j < w && top[j] >= 0 && Math.abs(top[j] - top[i]) < fs * .09) j++;
        if (j - i > fs * .06) {
          g.beginPath();
          for (var q = i; q < j; q++) {
            var e2 = Math.min(1, (q - i) / (fs * .05), (j - 1 - q) / (fs * .05));
            var t = T * (.55 + .25 * Math.sin(q * .09 + ph[0]) + .2 * Math.sin(q * .23 + ph[1])) * Math.sqrt(Math.max(0, e2));
            var yy = top[q] + fs * .02 - t; q === i ? g.moveTo(q, yy) : g.lineTo(q, yy);
          }
          for (var r = j - 1; r >= i; r--) g.lineTo(r, top[r] + fs * .035);
          g.closePath(); g.fill();
          if (rnd() < .35) { var z = i + Math.floor((j - i) * rnd()); g.beginPath(); g.ellipse(z, top[z] + fs * .03, fs * .012, fs * .03, 0, 0, 6.283); g.fill(); }
        }
        i = j;
      }
      sp.appendChild(cv);
    });
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { setTimeout(capas, 60); });
  var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(capas, 200); });

  /* ── Música de Navidad: solo suena si el visitante pulsa el botón ──
     «Jingle Bells on a Music Box», MJvGent (freesound.org/s/546207), CC0. */
  var TXT = { es: ['Música de Navidad', 'Parar música'], en: ['Christmas music', 'Stop music'],
              fr: ['Musique de Noël', 'Arrêter la musique'], de: ['Weihnachtsmusik', 'Musik stoppen'],
              it: ['Musica di Natale', 'Ferma la musica'], nl: ['Kerstmuziek', 'Muziek stoppen'],
              ar: ['موسيقى عيد الميلاد', 'إيقاف الموسيقى'] };
  var lg = TXT[(document.documentElement.lang || 'es').slice(0, 2)] || TXT.es;
  var css2 = document.createElement('style');
  css2.textContent =
    '#nv-musica{position:absolute;top:104px;right:var(--gutter,64px);z-index:3;display:inline-flex;align-items:center;gap:10px;' +
    'padding:10px 16px;border:1px solid rgba(255,255,255,.7);border-radius:6px;background:rgba(6,18,26,.45);color:#fff;' +
    'font:600 .95rem/1 var(--font-body,sans-serif);cursor:pointer;backdrop-filter:blur(4px)}' +
    '#nv-musica:hover{background:rgba(6,18,26,.7)}' +
    '#nv-musica:focus-visible{outline:2px solid #fff;outline-offset:3px}' +
    '#nv-musica svg{width:18px;height:18px;flex:none}' +
    '@media (max-width:800px){#nv-musica{top:84px;right:16px;padding:10px}#nv-musica span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}';
  document.head.appendChild(css2);
  var bt = document.createElement('button'); bt.type = 'button'; bt.id = 'nv-musica'; bt.setAttribute('aria-pressed', 'false');
  var icoNota = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="17" cy="16" r="3" fill="currentColor"/></svg>';
  var icoPara = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" fill="currentColor"/><rect x="14" y="5" width="4" height="14" fill="currentColor"/></svg>';
  var pinta = function (on) { bt.innerHTML = (on ? icoPara : icoNota) + '<span>' + lg[on ? 1 : 0] + '</span>'; bt.setAttribute('aria-pressed', on ? 'true' : 'false'); };
  pinta(false); hero.appendChild(bt);
  var au = null;
  bt.addEventListener('click', function () {
    if (!au) { au = new Audio('/audio/musica-navidad.mp3'); au.loop = true; au.volume = .6; }
    if (au.paused) { au.play().then(function () { pinta(true); }, function () {}); }
    else { au.pause(); pinta(false); }
  });

  /* ── 3. Papá Noel en trineo cruzando el vídeo ── */
  if (quieto) return;
  var ink = '#fff';
  var reno = function (id, nariz, tx, ty) {
    return '<g id="' + id + '"><g transform="translate(' + tx + ' ' + ty + ')"><g class="cu">' +
      '<path d="M0 40 C4 31 16 29 30 31 C36 31 40 27 42 22 L46 16 C47 13 52 13 53 16 L55 20 C56 23 54 26 51 27 C48 29 46 33 45 37 C44 42 40 45 34 45 L12 46 C6 46 1 45 0 40Z" fill="' + ink + '"/>' +
      '<path d="M47 15 L44 6 M44 6 L40 3 M44 6 L46 1 M51 14 L54 5 M54 5 L58 2 M54 5 L53 0" stroke="' + ink + '" stroke-width="1.8" stroke-linecap="round" fill="none"/>' +
      '<path d="M0 40 L-6 36" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' + (nariz ? '<circle cx="57" cy="21" r="3.4" fill="#e0182f"/>' : '') + '</g>' +
      '<path class="pt" d="M10 44 L4 55 L-1 57 M14 44 L12 56" stroke="' + ink + '" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
      '<path class="pd" d="M32 44 L38 53 L43 52 M36 43 L43 50" stroke="' + ink + '" stroke-width="2.6" stroke-linecap="round" fill="none"/></g></g>';
  };
  var svg = '<svg viewBox="-4 -16 330 96" aria-hidden="true">' +
    '<path id="nv-riendas" stroke="' + ink + '" stroke-width="1.1" opacity=".7" fill="none"/>' +
    '<g id="nvS"><g transform="translate(6 6)">' +
    '<path d="M4 50 C2 60 10 64 22 64 L96 64 C104 64 108 60 110 56" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path d="M22 64 L26 56 M84 64 L80 56" stroke="' + ink + '" stroke-width="3"/>' +
    '<path d="M10 26 C8 40 12 56 28 57 L88 57 C100 57 108 50 112 38 L104 36 C98 46 92 48 84 48 L34 48 C26 48 24 40 26 26Z" fill="' + ink + '"/>' +
    '<path d="M26 30 C22 18 30 10 44 16 L50 22 C56 20 64 22 66 30 L66 44 L28 44Z" fill="#8a6440"/>' +
    '<circle cx="78" cy="32" r="14" fill="#e0182f"/>' +
    '<rect x="64" y="38" width="28" height="12" rx="3" fill="#e0182f"/>' +
    '<path d="M68 44 L92 44" stroke="#fff" stroke-width="3"/>' +
    '<circle cx="80" cy="14" r="8" fill="#f2c9a5"/>' +
    '<path d="M72 14 C72 24 88 24 88 14 C86 20 74 20 72 14Z" fill="#fff"/>' +
    '<path d="M71 11 C72 0 84 -4 92 4 L97 10 L88 8 C86 8 84 9 71 11Z" fill="#e0182f"/>' +
    '<circle cx="98" cy="11" r="3" fill="#fff"/><rect x="70" y="9" width="20" height="4" rx="2" fill="#fff"/>' +
    '<path d="M90 30 C98 28 104 34 110 36" stroke="#e0182f" stroke-width="5" stroke-linecap="round" fill="none"/>' +
    '</g></g>' + reno('nvR1', false, 176, 6) + reno('nvR2', true, 238, 2) + '</svg>';
  var tr = document.createElement('div'); tr.id = 'nv-trineo'; tr.innerHTML = svg; hero.appendChild(tr);
  var S = tr.querySelector('#nvS'), R1 = tr.querySelector('#nvR1'), R2 = tr.querySelector('#nvR2'), RI = tr.querySelector('#nv-riendas');
  var P = [{ el: S, x: 60, cy: 40 }, { el: R1, x: 206, cy: 36 }, { el: R2, x: 268, cy: 32 }];
  function vuelo() {
    var W = hero.clientWidth, H = hero.clientHeight, w = tr.offsetWidth, k = w / 330;
    var y0 = H * (.15 + Math.random() * .08), A = H * (.04 + Math.random() * .03), L1 = W * (.5 + Math.random() * .3), L2 = W * (.19 + Math.random() * .08);
    var f1 = Math.random() * 6.3, f2 = Math.random() * 6.3, sube = (Math.random() < .5 ? -1 : 1) * H * .05;
    var y = function (X) { return y0 + A * Math.sin(X / L1 + f1) + A * .35 * Math.sin(X / L2 + f2) + sube * (X / W); };
    var v = Math.max(.11, W / 9000), xx = -w * 1.1, last = performance.now(), t0 = last;
    function paso(now) {
      var dt = Math.min(50, now - last); last = now; var s = (now - t0) / 1000;
      xx += dt * v * (1 + .18 * Math.sin(s * .9) + .07 * Math.sin(s * 2.3));
      var base = y(xx + P[0].x * k);
      tr.style.transform = 'translate(' + xx + 'px,' + (base - 40 * k) + 'px)';
      var pos = P.map(function (p, i) {
        var X = xx + p.x * k, dd = (y(X + 4) - y(X - 4)) / 8, ang = Math.atan(dd) * 57.3 * .8;
        var gal = i ? Math.sin(s * 13 + i * 1.7) : 0;
        var dy = (y(X) - base) / k - (i ? Math.abs(gal) * 2.2 : 0);
        p.el.setAttribute('transform', 'translate(0 ' + dy.toFixed(2) + ') rotate(' + ang.toFixed(2) + ' ' + p.x + ' ' + p.cy + ')');
        if (i) {
          var a = gal * 22;
          p.el.querySelector('.pd').setAttribute('transform', 'rotate(' + (-a) + ' 34 44)');
          p.el.querySelector('.pt').setAttribute('transform', 'rotate(' + (a * .8) + ' 12 44)');
          p.el.querySelector('.cu').setAttribute('transform', 'rotate(' + (gal * -2) + ' 28 40)');
        }
        return dy;
      });
      RI.setAttribute('d', 'M118 ' + (44 + pos[0]) + ' Q150 ' + (42 + (pos[0] + pos[1]) / 2) + ' 182 ' + (40 + pos[1]) + ' M182 ' + (40 + pos[1]) + ' Q215 ' + (38 + (pos[1] + pos[2]) / 2) + ' 244 ' + (36 + pos[2]));
      if (xx < W + 20) requestAnimationFrame(paso);
      else { tr.style.transform = 'translateX(-110%)'; setTimeout(vuelo, 14000 + Math.random() * 10000); }
    }
    requestAnimationFrame(paso);
  }
  setTimeout(vuelo, 2500);
})();
