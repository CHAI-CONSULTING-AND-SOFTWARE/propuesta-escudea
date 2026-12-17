(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var cur = E.FAM.find(function (m) { return m.k === U.qp.get('m'); }) || E.FAM[0];
  var memBox = $('[data-mem]');
  memBox.insertAdjacentHTML('beforeend', E.FAM.map(function (m) {
    return '<button type="button" class="mem" aria-pressed="' + (m === cur) + '" data-k="' + m.k + '"><span class="av lg" style="background:' + m.c + '">' + m.ini + '</span><span><b>' + esc(m.rel === 'Mamá' || m.rel === 'Papá' ? m.rel : m.n) + '</b><small>' + esc(m.edad) + '</small></span></button>';
  }).join('') + '<button type="button" class="mem add" data-demo="Demostración: agregar un familiar requiere verificar su identidad y autorización.">' + U.ico('plus') + '<span><b>Agregar</b><small>familiar</small></span></button>');
  function hist(m, n) {
    return m.hist.slice(0, n || 99).map(function (h) {
      return '<li>' + U.ico('check') + '<span class="d">' + esc(h[0]) + '</span><div><b>' + esc(h[1]) + '</b><small>' + esc(h[2]) + ' · ' + esc(h[3]) + '</small></div><span class="pill lime">' + U.ico('check') + 'Aplicada</span></li>';
    }).join('');
  }
  function render() {
    var m = cur, p = m.prox;
    $('[data-carnet]').innerHTML = '<img class="lg" src="' + U.D + 'img/escudea-logo.webp" alt="Escudea" width="445" height="100"><h3>Carnet de vacunación</h3><img class="esc float" src="' + U.D + 'img/estela/estela.svg" alt="" width="840" height="906">' +
      '<div class="who"><span class="av xl" style="background:' + m.c + '">' + m.ini + '</span><div><b>' + esc(m.n) + '<br>' + esc(m.ap) + '</b><small>' + esc(m.edad) + ' · ID de demostración: ' + esc(m.id) + '</small></div></div>' +
      '<div class="stats"><div class="first">' + U.ico('clipboard') + '<span><b>Registro</b>de muestra</span></div><div>' + U.ico('calendar') + '<span>Última vacuna<b>' + esc(m.hist[0][1]) + '</b>' + esc(m.hist[0][0]) + '</span></div><div>' + U.ico('shield') + '<span>Próxima dosis<b>' + esc(p.v) + '</b>' + esc(p.d === '—' ? 'Por definir' : p.d + ' ' + p.m) + '</span></div></div>';
    $('[data-next]').innerHTML = (p.d === '—' ? '<div class="dose"><span class="date">—</span><div><b>' + esc(p.v) + '</b><span>' + esc(p.det) + '</span></div></div>' :
      '<div class="dose"><span class="date">' + p.d + '<small>' + p.m + '</small></span><div><b>' + esc(p.v) + '</b><span>' + esc(p.det) + '</span></div><span class="pill lime">' + esc(p.en) + '</span>' + U.ico('chev-right') + '</div>') +
      '<div class="remind">' + U.ico('bell') + '<div><b>Recordatorio</b><strong style="display:block">Agenda la cita de ' + esc(m.n) + '</strong><small>Te avisaremos unos días antes.</small></div><a class="btn btn-line btn-sm" href="' + U.D + 'agendar/">' + U.ico('calendar') + 'Agendar cita</a></div>';
    $('[data-hist-s]').innerHTML = hist(m, 3);
    $('[data-hist]').innerHTML = hist(m);
    $('[data-citas]').innerHTML = E.FAM.map(function (x) {
      var q = x.prox; return '<div class="dose"><span class="date">' + (q.d === '—' ? '—' : q.d + '<small>' + q.m + '</small>') + '</span><div><b>' + esc(x.n) + ' · ' + esc(q.v) + '</b><span>' + esc(q.det) + '</span></div>' + (q.en ? '<span class="pill lime">' + esc(q.en) + '</span>' : '<span></span>') + U.ico('chev-right') + '</div>';
    }).join('');
    $('[data-docs]').innerHTML = [['file', 'Carnet de vacunación de ' + m.n, 'PDF de muestra'], ['clipboard', 'Constancia escolar', 'Muestra no verificable'], ['award', 'Certificado de valentía', 'Reconocimiento simbólico']].map(function (d) {
      return '<div class="doc">' + U.ico(d[0]) + '<b>' + esc(d[1]) + '</b><small>' + esc(d[2]) + '</small><button type="button" class="btn btn-line btn-xs" data-demo="Demostración: este documento es de muestra y no se descarga.">' + U.ico('download') + 'Descargar</button></div>';
    }).join('');
    $('[data-pp]').href = U.D + 'pasaporte/?m=' + m.k;
    $('[data-val]').href = U.D + 'valentia/?n=' + encodeURIComponent(m.n + ' ' + m.ap);
  }
  memBox.addEventListener('click', function (e) {
    var b = e.target.closest('.mem[data-k]'); if (!b) return;
    cur = E.FAM.find(function (m) { return m.k === b.dataset.k; });
    $$('.mem[data-k]', memBox).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render();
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
  var sel = U.tabs($('[data-ftabs]'));
  document.addEventListener('click', function (e) { var g = e.target.closest('[data-goto]'); if (g) { sel($('#' + g.dataset.goto), true); scrollTo({ top: 0, behavior: U.reduce ? 'auto' : 'smooth' }); } });
  render();
})();
