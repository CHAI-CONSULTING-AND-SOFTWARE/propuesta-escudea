(function () {
  var B = ESC.BIZ, U = UI, $ = U.$, esc = U.esc;
  var pct = function (a, b) { return b ? Math.round(a / b * 100) : 0; };
  var cam = B.campanas[0];
  var sel = U.Sel($('[data-cam]'), B.campanas.map(function (c, i) { return { v: i, t: c.n, s: c.per }; }), { label: 'cam-l', onChange: function (it) { cam = B.campanas[it.v]; draw(); } });
  sel.set(0, true);
  var tone = function (e) { return e === 'Finalizada' ? 'lime' : e === 'En curso' ? 'warn' : ''; };
  function bars(scale) {
    return B.areas.map(function (a) {
      var v = Math.round(a[1] * scale), p = pct(v, a[2]);
      return '<div class="bar"><span>' + esc(a[0]) + '</span><div role="img" aria-label="' + p + ' %"><i style="width:' + p + '%"></i></div><b>' + p + ' %</b></div>';
    }).join('');
  }
  function draw() {
    var p = pct(cam.vac, cam.inv), scale = cam.inv ? cam.vac / 352 : 0;
    $('[data-kpis]').innerHTML = [['users', 'Inscritos', cam.inv, 'colaboradores'], ['syringe', 'Vacunados', cam.vac, p + ' % de participación'], ['file', 'Constancias', cam.vac, 'emitidas'], ['pin', 'Sedes', cam.sedes, cam.per]].map(function (k) {
      return '<div class="card k"><small>' + U.ico(k[0]) + k[1] + '</small><b>' + k[2] + '</b><span>' + esc(k[3]) + '</span></div>';
    }).join('');
    $('[data-bars]').innerHTML = cam.vac ? bars(scale) : '<p class="note">' + U.ico('info') + 'Esta campaña aún no empieza.</p>';
    $('[data-bars2]').innerHTML = cam.vac ? bars(scale) : '<p class="note">' + U.ico('info') + 'Esta campaña aún no empieza.</p>';
  }
  $('[data-cams]').innerHTML = B.campanas.map(function (c) {
    return '<tr><td><b>' + esc(c.n) + '</b></td><td>' + esc(c.per) + '</td><td>' + c.sedes + '</td><td>' + c.inv + '</td><td>' + c.vac + ' (' + pct(c.vac, c.inv) + ' %)</td><td><span class="pill ' + tone(c.est) + '">' + esc(c.est) + '</span></td></tr>';
  }).join('');
  $('[data-cons]').innerHTML = [['CN-DEMO-0141', 'Colaborador 0141', 'Sí'], ['CN-DEMO-0142', 'Colaborador 0142', 'Sí'], ['CN-DEMO-0157', 'Colaborador 0157', 'No compartida'], ['CN-DEMO-0163', 'Colaborador 0163', 'Sí']].map(function (r) {
    var ok = r[2] === 'Sí';
    return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>Influenza 2026</td><td><span class="pill ' + (ok ? 'lime' : 'gray') + '">' + (ok ? 'Autorizada' : 'No compartida') + '</span></td><td>' + (ok ? '<button type="button" class="btn btn-line btn-xs" data-demo="Demostración: la constancia de muestra no se descarga.">' + U.ico('download') + 'Descargar</button>' : '') + '</td></tr>';
  }).join('');
  $('[data-reps]').innerHTML = [['chart', 'Informe de participación', 'Totales por área y sede'], ['file', 'Resumen ejecutivo', 'Para gerencia y recursos humanos'], ['calendar', 'Plan anual propuesto', 'Campañas sugeridas por Escudea']].map(function (r) {
    return '<div class="card doc">' + U.ico(r[0]) + '<b>' + r[1] + '</b><small>' + r[2] + '</small><button type="button" class="btn btn-line btn-xs" data-demo="Demostración: el informe de muestra no se descarga.">' + U.ico('download') + 'Descargar PDF</button></div>';
  }).join('');
  U.tabs($('[data-ptabs]'));
  draw();
})();
