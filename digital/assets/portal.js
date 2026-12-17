(function () {
  var B = ESC.BIZ, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var cams = B.campanas.slice(), nueva = U.qp.get('nueva') === '1';
  if (nueva) { cams.push(B.nueva); $('[data-nueva]').hidden = false; }
  var cam = nueva ? B.nueva : cams[0], sede = -1, per = 'tri';
  var pct = function (a, b) { return b ? Math.round(a / b * 100) : 0; };
  var tone = function (e) { return e === 'Finalizada' ? 'lime' : e === 'En curso' ? 'warn' : e === 'Solicitada' ? 'gray' : ''; };
  U.Sel($('[data-cam]'), cams.map(function (c, i) { return { v: i, t: c.n, s: c.per }; }), { label: 'f-cam', onChange: function (it) { cam = cams[it.v]; draw(); } }).set(cams.indexOf(cam), true);
  U.Sel($('[data-sede]'), [{ v: -1, t: 'Todas las sedes' }].concat(B.sedes.map(function (s, i) { return { v: i, t: s }; })), { label: 'f-sede', onChange: function (it) { sede = it.v; draw(); } }).set(-1, true);
  $('[data-per]').addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b) return; per = b.dataset.p; $$('[data-p]').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); draw(); });
  function totals() {
    if (sede < 0) return { inv: cam.inv, vac: cam.vac };
    return { inv: cam.sedes[sede], vac: cam.vacS[sede] };
  }
  function donut(p) {
    return '<svg viewBox="0 0 42 42" role="img" aria-label="' + p + ' % de participación"><circle cx="21" cy="21" r="15.9" fill="none" stroke="#EEF2F5" stroke-width="6"/><circle cx="21" cy="21" r="15.9" fill="none" stroke="#ACD05C" stroke-width="6" stroke-dasharray="' + p + ' ' + (100 - p) + '" stroke-dashoffset="25"/><text x="21" y="23.5" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="8" fill="#14344B">' + p + '%</text></svg>';
  }
  function trend(v) {
    var W = 320, H = 130, m = Math.max(1, Math.max.apply(null, v)), step = W / (v.length - 1);
    var pts = v.map(function (y, i) { return [Math.round(i * step), Math.round(H - 14 - (y / m) * (H - 34))]; });
    var path = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0] + ' ' + p[1]; }).join(' ');
    return '<svg viewBox="-10 0 ' + (W + 20) + ' ' + (H + 20) + '" role="img" aria-label="Vacunaciones por semana: ' + v.join(', ') + '"><path d="' + path + ' L' + W + ' ' + (H - 14) + ' L0 ' + (H - 14) + 'Z" fill="#E8F5FF"/><path d="' + path + '" fill="none" stroke="#2F7FC8" stroke-width="3" stroke-linejoin="round"/>' +
      pts.map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#fff" stroke="#2F7FC8" stroke-width="2"/><text x="' + p[0] + '" y="' + (H + 8) + '" font-size="11" text-anchor="middle" fill="#5E7183">S' + (i + 1) + '</text><text x="' + p[0] + '" y="' + (p[1] - 9) + '" font-size="11" text-anchor="middle" fill="#14344B" font-weight="700">' + v[i] + '</text>'; }).join('') + '</svg>';
  }
  function bars(list) { return list.map(function (a) { var p = pct(a[1], a[2]); return '<div class="bar"><span>' + esc(a[0]) + '</span><div role="img" aria-label="' + p + ' %"><i style="width:' + p + '%"></i></div><b>' + p + ' %</b></div>'; }).join(''); }
  function draw() {
    var t = totals(), p = pct(t.vac, t.inv), scale = cam.vac / 352;
    var perF = per === 'mes' ? .45 : per === 'tri' ? 1 : 1;
    var vac = Math.round(t.vac * (per === 'mes' ? .45 : 1));
    $('[data-per-l]').textContent = { mes: 'Último mes', tri: 'Último trimestre', ano: 'Último año' }[per];
    $('[data-kpis]').innerHTML = [['users', 'Inscritos', t.inv], ['syringe', 'Vacunados', vac], ['chart', 'Participación', p + ' %'], ['file', 'Constancias', Math.round(vac * .9)]].map(function (k) {
      return '<div class="card k"><small>' + U.ico(k[0]) + k[1] + '</small><b>' + k[2] + '</b></div>';
    }).join('');
    var empty = '<p class="note">' + U.ico('info') + (cam.est === 'Solicitada' ? 'Campaña solicitada: los datos aparecerán cuando inicie.' : cam.est === 'Programada' ? 'Campaña programada: aún no inicia.' : 'Sin datos para este filtro.') + '</p>';
    $('[data-donut]').innerHTML = t.inv && t.vac ? donut(p) + '<div class="lgd"><span><i style="background:#ACD05C"></i>Vacunados<b>' + t.vac + '</b></span><span><i style="background:#D5DCE2"></i>Pendientes<b>' + (t.inv - t.vac) + '</b></span></div>' : empty;
    $('[data-trend]').innerHTML = cam.vac ? trend(cam.sem.map(function (x) { return Math.round(x * perF); })) : empty;
    $('[data-bars]').innerHTML = cam.vac ? bars(B.areas.map(function (a) { return [a[0], Math.round(a[1] * scale), Math.round(a[2] * Math.max(scale, .01))]; })) : empty;
    $('[data-bars-s]').innerHTML = cam.vac ? bars(B.sedes.map(function (s, i) { return [s, cam.vacS[i], cam.sedes[i]]; }).filter(function (x) { return x[2]; })) : empty;
  }
  $('[data-cams]').innerHTML = cams.map(function (c) {
    var p = pct(c.vac, c.inv);
    return '<tr><td><b>' + esc(c.n) + '</b></td><td>' + esc(c.per) + '</td><td>' + c.inv + '</td><td>' + c.vac + '</td><td><div class="bar" style="grid-template-columns:1fr 46px"><div><i style="width:' + p + '%"></i></div><b>' + p + ' %</b></div></td><td><span class="pill ' + tone(c.est) + '">' + esc(c.est) + '</span></td></tr>';
  }).join('');
  $('[data-cons]').innerHTML = [['CN-DEMO-0141', 'Colaborador 0141', 'Sí'], ['CN-DEMO-0142', 'Colaborador 0142', 'Sí'], ['CN-DEMO-0157', 'Colaborador 0157', 'No'], ['CN-DEMO-0163', 'Colaborador 0163', 'Sí']].map(function (r) {
    var ok = r[2] === 'Sí';
    return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>Influenza 2026</td><td><span class="pill ' + (ok ? 'lime' : 'gray') + '">' + (ok ? 'Autorizada' : 'No compartida') + '</span></td><td>' + (ok ? '<button type="button" class="btn btn-line btn-xs" data-demo="Demostración: la constancia de muestra no se descarga.">' + U.ico('download') + 'Descargar</button>' : '') + '</td></tr>';
  }).join('');
  $('[data-reps]').innerHTML = [['chart', 'Informe de participación', 'Totales por área y sede'], ['file', 'Resumen ejecutivo', 'Para gerencia y gestión humana'], ['calendar', 'Plan anual propuesto', 'Campañas sugeridas por Escudea']].map(function (r) {
    return '<div class="card doc">' + U.ico(r[0]) + '<b>' + r[1] + '</b><small>' + r[2] + '</small><button type="button" class="btn btn-line btn-xs" data-demo="Demostración: el informe de muestra no se descarga.">' + U.ico('download') + 'Descargar PDF</button></div>';
  }).join('');
  /* calendario */
  var MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  var cy = 2026, cm = 11, TODAY = '2026-12-17';
  function cal() {
    $('[data-cal-t]').textContent = MES[cm] + ' ' + cy;
    var first = new Date(cy, cm, 1), off = (first.getDay() + 6) % 7, dim = new Date(cy, cm + 1, 0).getDate(), h = '';
    ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'].forEach(function (d) { h += '<span class="cal-h">' + d + '</span>'; });
    for (var i = 0; i < off; i++) h += '<span class="cal-d x"></span>';
    for (var d = 1; d <= dim; d++) {
      var iso = cy + '-' + String(cm + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      var ev = cams.filter(function (c) { return c.dias.indexOf(iso) > -1; });
      h += '<span class="cal-d' + (iso === TODAY ? ' today' : '') + '"><b>' + d + '</b>' + ev.map(function (c) { return '<em class="' + (c.est === 'En curso' ? 'ev-c' : 'ev-p') + '">' + esc(c.n) + '</em>'; }).join('') + '</span>';
    }
    $('[data-cal-g]').innerHTML = h;
  }
  $$('[data-cal]').forEach(function (b) { b.addEventListener('click', function () { cm += +b.dataset.cal; if (cm < 0) { cm = 11; cy--; } if (cm > 11) { cm = 0; cy++; } cal(); }); });
  var sel = U.tabs($('[data-ptabs]'));
  if (U.qp.get('vista') === 'calendario') sel($('#pt-cal'));
  draw(); cal();
})();
