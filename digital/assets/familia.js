(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var cur = E.FAM.find(function (m) { return m.k === U.qp.get('m'); }) || E.FAM[0];
  var memBox = $('[data-mem]');
  memBox.innerHTML = E.FAM.map(function (m) {
    return '<button type="button" class="mem" aria-pressed="' + (m === cur) + '" data-k="' + m.k + '"><span class="av lg" style="background:' + m.c + '">' + m.ini + '</span><span><b>' + esc(m.n) + '</b><small>' + esc(m.rel + ' · ' + m.edad) + '</small></span></button>';
  }).join('') + '<button type="button" class="mem add" data-demo="Demostración: agregar un familiar requiere verificar su identidad y autorización.">' + U.ico('plus') + '<span><b>Agregar</b><small>familiar</small></span></button>';
  var pend = E.FAM.filter(function (m) { return m.prox; }).length;
  $('[data-hi-sum]').textContent = 'Tienen ' + pend + ' recordatorios de vacunación pendientes.';
  function empty(ico, t, d, a) { return '<div class="empty-s">' + U.ico(ico) + '<b>' + t + '</b><span>' + d + '</span>' + (a || '') + '</div>'; }
  function hist(m, n) {
    if (!m.hist.length) return empty('history', 'Sin vacunas registradas', 'Cuando Escudea registre una vacuna, aparecerá aquí.');
    return m.hist.slice(0, n || 99).map(function (h) {
      return '<li>' + U.ico('check') + '<span class="d">' + esc(h[0]) + '</span><div><b>' + esc(h[1]) + '</b><small>' + esc(h[2]) + ' · ' + esc(h[3]) + '</small></div><span class="pill lime">Aplicada</span></li>';
    }).join('');
  }
  function carnet(m, full) {
    var p = m.prox;
    return '<div class="cn-top"><img src="' + U.D + 'img/escudea-logo.webp" alt="Escudea" width="445" height="100"><span class="pill warn">Muestra</span></div>' +
      '<div class="who"><span class="av xl" style="background:' + m.c + '">' + m.ini + '</span><div><b>' + esc(m.n + ' ' + m.ap) + '</b><small>' + esc(m.edad) + ' · ID de demostración ' + esc(m.id) + '</small></div></div>' +
      '<div class="stats"><div>' + U.ico('calendar') + '<span>Última vacuna<b>' + esc(m.hist[0][1]) + '</b>' + esc(m.hist[0][0]) + '</span></div><div>' + U.ico('shield') + '<span>Próxima dosis<b>' + (p ? esc(p.v) : 'Sin programar') + '</b>' + (p ? esc(p.d + ' ' + p.m + ' ' + p.y) : 'Consulta al personal de salud') + '</span></div></div>' +
      (full ? '<ul class="tl" style="margin-top:14px">' + hist(m) + '</ul>' : '');
  }
  function qr(seed) {
    var c = document.createElement('canvas'), n = 25; c.width = c.height = n; var x = c.getContext('2d'), s = seed;
    x.fillStyle = '#fff'; x.fillRect(0, 0, n, n); x.fillStyle = '#14344B';
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) { s = (s * 9301 + 49297) % 233280; if (s / 233280 > .52) x.fillRect(i, j, 1, 1); }
    [[0, 0], [n - 7, 0], [0, n - 7]].forEach(function (q) { x.fillStyle = '#14344B'; x.fillRect(q[0], q[1], 7, 7); x.fillStyle = '#fff'; x.fillRect(q[0] + 1, q[1] + 1, 5, 5); x.fillStyle = '#14344B'; x.fillRect(q[0] + 2, q[1] + 2, 3, 3); });
    return c;
  }
  function etapa(m) { return m.rel === 'Hija' || m.rel === 'Hijo' ? (parseInt(m.edad, 10) >= 1 && m.edad.indexOf('año') > -1 ? 'nino' : 'bebe') : 'adulto'; }
  function render() {
    var m = cur, p = m.prox;
    $$('.mem[data-k]', memBox).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.k === m.k); });
    var on = $('.mem[aria-pressed="true"]', memBox); if (on && memBox.scrollWidth > memBox.clientWidth) memBox.scrollLeft = Math.max(0, on.offsetLeft - memBox.offsetLeft - 16);
    $('[data-acts]').innerHTML = (p ? '<a class="act-c lime" href="' + U.D + 'agendar/?para=' + etapa(m) + '&vacuna=' + encodeURIComponent(p.v === 'Refuerzo DPT' ? 'DPT y polio' : p.v) + '">' + U.ico('calendar') + '<span><b>Agendar ' + esc(p.v) + '</b><small>' + esc(m.n) + ' · a partir del ' + esc(p.d + ' ' + p.m + ' ' + p.y) + '</small></span>' + U.ico('arrow-right') + '</a>'
      : '<div class="act-c">' + U.ico('info') + '<span><b>' + esc(m.n) + ' no tiene dosis programadas</b><small>Puedes pedir una asesoría para revisar su carnet.</small></span><a class="btn btn-line btn-xs" href="' + U.D + 'agendar/?vacuna=asesoria">Pedir asesoría</a></div>') +
      '<button type="button" class="act-c" data-goto="t-rec">' + U.ico('bell') + '<span><b>Avisos de la familia</b><small>' + pend + ' recordatorios pendientes</small></span>' + U.ico('arrow-right') + '</button>' +
      '<button type="button" class="act-c" data-goto="t-pass">' + U.ico('qr') + '<span><b>Pasaporte digital</b><small>Carnet e historial de ' + esc(m.n) + '</small></span>' + U.ico('arrow-right') + '</button>';
    $('[data-carnet]').innerHTML = carnet(m);
    $('[data-carnet2]').innerHTML = carnet(m, true);
    $('[data-hist-s]').innerHTML = hist(m, 3);
    $('[data-hist]').innerHTML = hist(m);
    var c = $('[data-cert]');
    c.innerHTML = '<h3>' + U.ico('shield') + 'Pasaporte de ' + esc(m.n) + '</h3><div class="qr" role="img" aria-label="Código de muestra, no verificable"></div><span class="pill warn">' + U.ico('alert') + 'Certificado de muestra · no verificable</span><div class="kv"><div><span>Registro</span><b>Datos ficticios</b></div><div><span>Última vacuna</span><b>' + esc(m.hist[0][1]) + '</b></div><div><span>Validez</span><b>Sin validez clínica</b></div></div>';
    var q = $('.qr', c); q.appendChild(qr(m.id.charCodeAt(m.id.length - 1) * 977)); q.insertAdjacentHTML('beforeend', '<span><em>MUESTRA</em></span>');
    $('[data-citas]').innerHTML = E.FAM.map(function (x) {
      var q2 = x.prox;
      return '<div class="dose' + (x === m ? ' sel' : '') + '"><span class="date">' + (q2 ? q2.d + '<small>' + q2.m + '</small>' : '—') + '</span><div><b>' + esc(x.n) + ' · ' + (q2 ? esc(q2.v) : 'Sin dosis programadas') + '</b><span>' + (q2 ? esc(q2.det + ' · ' + q2.suc) : 'Puedes pedir una asesoría') + '</span></div>' + (q2 ? '<span class="pill lime">' + esc(q2.en) + '</span>' : '<span class="pill gray">Pendiente</span>') + '</div>';
    }).join('');
    $('[data-avisos]').innerHTML = E.FAM.filter(function (x) { return x.prox; }).map(function (x) {
      return '<div class="alert info">' + U.ico('bell') + '<div><b>Tienes un recordatorio de vacunación pendiente</b><small>' + esc(x.n + ': ' + x.prox.v + ' a partir del ' + x.prox.d + ' ' + x.prox.m + ' ' + x.prox.y) + '</small></div><a class="btn btn-line btn-xs" href="' + U.D + 'agendar/">Agendar</a></div>';
    }).join('') + '<div class="alert info">' + U.ico('calendar') + '<div><b>Consulta las próximas citas de tu familia</b><small>Todas en un solo lugar</small></div><button type="button" class="btn btn-line btn-xs" data-goto="t-citas">Ver citas</button></div>';
    $('[data-docs]').innerHTML = m.docs.length ? m.docs.map(function (d) {
      return '<div class="doc">' + U.ico(d[0]) + '<b>' + esc(d[1]) + '</b><small>' + esc(d[2]) + '</small><button type="button" class="btn btn-line btn-xs" data-demo="Demostración: este documento es de muestra y no se descarga.">' + U.ico('download') + 'Descargar</button></div>';
    }).join('') : empty('folder', esc(m.n) + ' aún no tiene documentos', 'Las constancias y certificados aparecerán aquí después de cada visita.', '<a class="btn btn-line btn-xs" href="' + U.D + 'agendar/">Solicitar cita</a>');
    $('[data-val]').href = U.D + 'valentia/?n=' + encodeURIComponent(m.n + ' ' + m.ap);
    $('[data-adv]').href = U.D + 'aventuras/?n=' + encodeURIComponent(m.n);
  }
  memBox.addEventListener('click', function (e) {
    var b = e.target.closest('.mem[data-k]'); if (!b) return;
    cur = E.FAM.find(function (m) { return m.k === b.dataset.k; }); render();
  });
  var prefs = [['WhatsApp de Estela', 'Recordatorio de citas y de dosis registradas y validadas', true], ['Correo electrónico', 'Resumen mensual de la familia', false], ['Campañas de temporada', 'Aviso cuando llegue la vacuna de influenza', true], ['Un día antes', 'Aviso el día anterior a cada cita', true]];
  $('[data-prefs]').innerHTML = prefs.map(function (p, i) {
    return '<div class="pref"><span id="pf' + i + '"><b>' + p[0] + '</b><small>' + p[1] + '</small></span><button type="button" class="sw" role="switch" aria-checked="' + p[2] + '" aria-labelledby="pf' + i + '"></button></div>';
  }).join('');
  $('[data-prefs]').addEventListener('click', function (e) {
    var s = e.target.closest('.sw'); if (!s) return;
    var on = s.getAttribute('aria-checked') !== 'true'; s.setAttribute('aria-checked', on);
    U.toast((on ? 'Activado' : 'Desactivado') + ' en la demostración. No se guarda ni se envía nada.');
  });
  var sel = U.tabs($('[data-ftabs]'), function (t) {
    $$('[data-bnav] button').forEach(function (b) { if (b.dataset.goto === t.id) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  });
  document.addEventListener('click', function (e) { var g = e.target.closest('[data-goto]'); if (g) { sel($('#' + g.dataset.goto)); scrollTo({ top: 0, behavior: U.reduce ? 'auto' : 'smooth' }); } });
  sel($(U.qp.get('vista') === 'pasaporte' ? '#t-pass' : '#t-inicio'));
  render();
})();
