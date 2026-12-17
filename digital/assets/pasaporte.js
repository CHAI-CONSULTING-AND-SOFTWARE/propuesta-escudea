(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var cur = E.FAM.find(function (m) { return m.k === U.qp.get('m'); }) || E.FAM[0];
  var L = $('[data-pp-list]');
  function status(m) { return m.prox.en ? '<span class="pill" style="font-size:11px">' + U.ico('calendar') + 'Refuerzo pendiente</span>' : '<span class="pill gray" style="font-size:11px">Sin dosis programadas</span>'; }
  function qr(seed) {
    var c = document.createElement('canvas'), n = 25; c.width = c.height = n; var x = c.getContext('2d'), s = seed;
    x.fillStyle = '#fff'; x.fillRect(0, 0, n, n); x.fillStyle = '#14344B';
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) { s = (s * 9301 + 49297) % 233280; if (s / 233280 > .52) x.fillRect(i, j, 1, 1); }
    [[0, 0], [n - 7, 0], [0, n - 7]].forEach(function (p) { x.fillStyle = '#14344B'; x.fillRect(p[0], p[1], 7, 7); x.fillStyle = '#fff'; x.fillRect(p[0] + 1, p[1] + 1, 5, 5); x.fillStyle = '#14344B'; x.fillRect(p[0] + 2, p[1] + 2, 3, 3); });
    return c;
  }
  function render() {
    L.innerHTML = E.FAM.map(function (m) {
      return '<button type="button" class="pp-m" aria-pressed="' + (m === cur) + '" data-k="' + m.k + '"><span class="av lg" style="background:' + m.c + ';width:50px;height:50px">' + m.ini + '</span><span><b>' + esc(m.n + ' ' + m.ap) + '</b><small>' + esc(m.edad) + '</small>' + status(m) + '</span>' + U.ico('chev-right') + '</button>';
    }).join('');
    var nx = E.FAM.filter(function (m) { return m.prox.en; })[0];
    $('[data-pp-next]').innerHTML = '<div><b style="display:flex;gap:8px;align-items:center">' + U.ico('calendar') + 'Próxima dosis</b><span>' + esc(nx.n + ' · ' + nx.prox.v) + '</span> <span class="pill" style="float:right">' + nx.prox.d + ' ' + nx.prox.m + '</span></div>';
    var m = cur;
    $('[data-pp-cert]').innerHTML = '<h3>' + U.ico('shield') + 'Pasaporte digital de vacunación</h3><div class="qr" role="img" aria-label="Código de muestra, no verificable"></div>' +
      '<span class="pill warn">' + U.ico('alert') + 'Certificado de muestra · no verificable</span>' +
      '<div style="display:flex;gap:10px;align-items:center;margin-top:12px;text-align:left"><span class="av" style="background:' + m.c + '">' + m.ini + '</span><span><b style="font-family:var(--f-t)">' + esc(m.n + ' ' + m.ap) + '</b><small style="display:block;color:var(--muted);font-size:12px">ID de demostración: ' + esc(m.id) + '</small></span></div>' +
      '<div class="kv"><div><span>Registro</span><b>Datos ficticios</b></div><div><span>Última vacuna</span><b>' + esc(m.hist[0][1]) + ' · ' + esc(m.hist[0][0]) + '</b></div><div><span>Validez</span><b>Sin validez clínica</b></div></div>';
    var q = $('.qr', $('[data-pp-cert]')); q.appendChild(qr(m.id.charCodeAt(m.id.length - 1) * 977)); q.insertAdjacentHTML('beforeend', '<span><em>MUESTRA</em></span>');
    $('[data-pp-rem]').innerHTML = E.FAM.filter(function (x) { return x.prox.en; }).map(function (x) {
      return '<div class="pp-m" style="cursor:default"><span class="av lg" style="background:' + x.c + ';width:50px;height:50px">' + x.ini + '</span><span><b>' + esc(x.n + ' ' + x.ap) + '</b><small>' + U.ico('syringe') + ' ' + esc(x.prox.v) + '</small><span class="pill lime" style="margin-top:6px;font-size:12px">' + U.ico('calendar') + 'Próxima dosis: ' + x.prox.d + ' ' + x.prox.m + '</span></span><span></span></div>';
    }).join('');
  }
  L.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]'); if (!b) return;
    cur = E.FAM.find(function (m) { return m.k === b.dataset.k; }); render();
    var f = $('[data-k="' + cur.k + '"]', L); if (f) f.focus();
    if (matchMedia('(max-width:760px)').matches) $('#scr-1').scrollIntoView({ behavior: U.reduce ? 'auto' : 'smooth', block: 'start' });
  });
  $$('[data-scr]').forEach(function (b) {
    b.addEventListener('click', function () {
      var i = +b.dataset.scr; $$('[data-scr]').forEach(function (x) { if (x === b) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
      var t = i ? $('#scr-' + i) : null; if (t) t.scrollIntoView({ behavior: U.reduce ? 'auto' : 'smooth', block: 'center', inline: 'center' });
    });
  });
  render();
})();
