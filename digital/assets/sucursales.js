(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var L = $('[data-bl]'), D = $('[data-bd]'), Z = $('[data-bz]'), M = $('[data-map]'), zona = 'todas', dist = null;
  var cur = E.BR.find(function (b) { return b.k === U.qp.get('s'); }) || E.BR[0];
  var zonas = ['todas', 'Distrito Nacional', 'Santo Domingo Oeste', 'Santo Domingo Este'];
  Z.innerHTML = zonas.map(function (z) { return '<button type="button" class="chip" aria-pressed="' + (z === zona) + '" data-z="' + z + '">' + (z === 'todas' ? 'Todas' : z) + '</button>'; }).join('');
  function km(a, b) { var R = 6371, r = Math.PI / 180, dl = (b.la - a.la) * r, dn = (b.lo - a.lo) * r; var h = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.sin(dn / 2) * Math.sin(dn / 2); return 2 * R * Math.asin(Math.sqrt(h)); }
  /* El mapa se carga cuando su contenedor ya tiene medidas reales, y se recarga si cambia el ancho. */
  var box = M.parentNode, lastW = 0, lastB = null, rt;
  function map(b, force) {
    lastB = b;
    var w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) { requestAnimationFrame(function () { map(b); }); return; }
    var dl = .012 * Math.max(.6, Math.min(1.4, w / 760)), dv = dl * h / w;
    var src = 'https://www.openstreetmap.org/export/embed.html?bbox=' + (b.lo - dl).toFixed(5) + '%2C' + (b.la - dv).toFixed(5) + '%2C' + (b.lo + dl).toFixed(5) + '%2C' + (b.la + dv).toFixed(5) + '&layer=mapnik&marker=' + b.la + '%2C' + b.lo;
    M.width = w; M.height = h; lastW = w;
    if (force || M.getAttribute('src') !== src) M.setAttribute('src', src);
    M.title = 'Mapa de Escudea ' + b.n;
  }
  addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (lastB && Math.abs(box.clientWidth - lastW) > 40) map(lastB, true); }, 300); });
  function list() {
    var bs = E.BR.filter(function (b) { return zona === 'todas' || b.z === zona; });
    if (dist) bs.sort(function (a, b) { return dist[a.k] - dist[b.k]; });
    L.innerHTML = bs.map(function (b) {
      return '<li><button type="button" aria-pressed="' + (b === cur) + '" data-k="' + b.k + '"><img src="' + U.img(b.img) + '" alt="" width="56" height="56" loading="lazy"><span><b>' + esc(b.n) + '</b><small>' + esc(b.z) + (dist ? ' · a ' + dist[b.k].toFixed(1) + ' km' : '') + '</small></span>' + U.ico('chev-right') + '</button></li>';
    }).join('');
    if (bs.indexOf(cur) < 0) { cur = bs[0]; show(); list(); }
  }
  function show() {
    var b = cur; map(b);
    D.innerHTML = '<img src="' + U.img(b.img) + '" alt="Fachada de la sucursal Escudea ' + esc(b.n) + '" width="401" height="386">' +
      '<div class="bd"><span class="pill">' + U.ico('pin') + esc(b.z) + '</span><h2>Escudea ' + esc(b.n) + '</h2><p class="addr">' + esc(b.a) + '</p>' +
      '<ul class="hrs" aria-label="Horario general">' + E.HOURS.map(function (h) { return '<li><b>' + h[0] + '</b><span>' + h[1] + '</span></li>'; }).join('') + '</ul>' +
      (b.check ? '<p class="note">' + U.ico('alert') + esc(b.check) + '</p>' : '') +
      '<div class="ac"><a class="btn btn-lime btn-sm" href="' + U.D + 'agendar/?sucursal=' + b.k + '">' + U.ico('calendar') + 'Agendar aquí</a><a class="btn btn-line btn-sm" target="_blank" rel="noopener" href="' + esc(b.m) + '">' + U.ico('external') + 'Cómo llegar</a></div></div>';
  }
  L.addEventListener('click', function (e) {
    var bt = e.target.closest('[data-k]'); if (!bt) return;
    cur = E.BR.find(function (b) { return b.k === bt.dataset.k; });
    $$('[data-k]', L).forEach(function (x) { x.setAttribute('aria-pressed', x === bt); }); show();
    if (matchMedia('(max-width:760px)').matches) $('.brm-r').scrollIntoView({ behavior: U.reduce ? 'auto' : 'smooth', block: 'start' });
  });
  Z.addEventListener('click', function (e) {
    var c = e.target.closest('[data-z]'); if (!c) return;
    zona = c.dataset.z; $$('[data-z]', Z).forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); list();
  });
  $('[data-geo]').addEventListener('click', function () {
    var msg = $('[data-geo-msg]');
    if (!('geolocation' in navigator)) { msg.textContent = 'Tu navegador no permite usar la ubicación.'; return; }
    msg.textContent = 'Pidiendo permiso para usar tu ubicación… Solo se usa en tu navegador y no se guarda.';
    navigator.geolocation.getCurrentPosition(function (p) {
      var me = { la: p.coords.latitude, lo: p.coords.longitude }; dist = {};
      E.BR.forEach(function (b) { dist[b.k] = km(me, b); });
      var near = E.BR.slice().sort(function (a, b) { return dist[a.k] - dist[b.k]; })[0];
      msg.textContent = 'La sucursal más cercana es Escudea ' + near.n + ', a ' + dist[near.k].toFixed(1) + ' km en línea recta.';
      cur = near; list(); show();
    }, function () { msg.textContent = 'No pudimos usar tu ubicación. Puedes elegir la sucursal en la lista.'; }, { timeout: 10000, maximumAge: 60000 });
  });
  list();
  requestAnimationFrame(function () { requestAnimationFrame(show); });
})();
