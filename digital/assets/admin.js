(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var suc = 'todas', day = 0, pri = 'Todas';
  var SV = ['Influenza', 'Hexavalente', 'Neumococo', 'TDAP', 'Asesoría', 'Herpes zóster', 'Rotavirus', 'Varicela'];
  var ST = ['c', 'p', 'a', 'c', 'p', 'a', 'c', 'c', 'p'];
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function citas(d) {
    var out = [];
    E.BR.forEach(function (b, i) {
      var n = 4 + ((i + d * 3) % 3);
      for (var j = 0; j < n; j++) { var k = i * 7 + j + d * 11; out.push({ b: b, h: 8 + ((j * 2 + i + d) % 9), m: (k % 2) * 30, s: SV[k % SV.length], e: d ? (k % 3 ? 'c' : 'p') : ST[k % ST.length], dom: k % 9 === 4, p: 'Paciente demo ' + (100 + k) }); }
    });
    return out;
  }
  var bsel = U.Sel($('[data-ab]'), [{ v: 'todas', t: 'Todas las sucursales' }].concat(E.BR.map(function (b) { return { v: b.k, t: b.n, s: b.z }; })), { label: 'ab-l', onChange: function (it) { suc = it.v; draw(); } });
  bsel.set('todas', true);
  $('[data-day]').addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; day = +b.dataset.d; $$('[data-d]').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); draw(); });
  var ALE = [['alta', 'alert', 'Cita por reprogramar', 'Paciente demo 107 · Piantini · hoy 10:30', 'piantini', false], ['alta', 'message', '3 solicitudes de domicilio sin asignar', 'Los Prados y Naco · esperando hace 2 h', 'todas', false],
    ['media', 'clock', 'Cadena de frío: revisión de la mañana', 'Alameda · registro de temperatura pendiente', 'alameda', true], ['media', 'alert', 'Inventario bajo: Shingrix', 'Luperón · quedan 4 dosis', 'luperon', true],
    ['baja', 'calendar', 'Jornada empresarial mañana', 'Empresa Demo Caribe · 2 enfermeras asignadas', 'todas', false]];
  var PRI = { alta: ['Alta', 'pr-a'], media: ['Media', 'pr-m'], baja: ['Baja', 'pr-b'] };
  function alert(a) {
    return '<div class="alert ' + PRI[a[0]][1] + '">' + U.ico(a[1]) + '<div><b>' + esc(a[2]) + '</b><small>' + esc(a[3]) + '</small>' + (a[5] ? '<span class="pill gray" style="margin-top:6px">Conceptual · fuente de datos por validar</span>' : '') + '</div><span class="pill ' + PRI[a[0]][1] + '">' + PRI[a[0]][0] + '</span></div>';
  }
  function draw() {
    var all = citas(day), list = all.filter(function (c) { return suc === 'todas' || c.b.k === suc; });
    var cnt = function (e) { return list.filter(function (c) { return c.e === e; }).length; };
    var conf = pct(cnt('c') + cnt('a'), list.length);
    $('[data-ak]').innerHTML = [['calendar', day ? 'Citas de mañana' : 'Citas de hoy', list.length], ['check-circle', 'Confirmadas o atendidas', conf + ' %'], ['clock', 'Pendientes de confirmar', cnt('p')], ['message', 'Respuesta media (demo)', '18 min']].map(function (k) {
      return '<div class="card k"><small>' + U.ico(k[0]) + k[1] + '</small><b>' + k[2] + '</b></div>';
    }).join('');
    var sol = suc === 'todas' ? 24 : 6, fun = [['Solicitudes recibidas', sol], ['Contactadas', Math.round(sol * .83)], ['Citas agendadas', Math.round(sol * .62)], ['Atendidas', Math.round(sol * .41)]];
    $('[data-funnel]').innerHTML = fun.map(function (f) { var p = pct(f[1], fun[0][1]); return '<div class="fn"><span>' + f[0] + '</span><div><i style="width:' + Math.max(p, 8) + '%"></i></div><b>' + f[1] + '</b></div>'; }).join('') + '<p class="note">' + U.ico('info') + 'Cifras de demostración. En producción se leerían del CRM de Odoo.</p>';
    var al = ALE.filter(function (a) { return suc === 'todas' || a[4] === 'todas' || a[4] === suc; });
    $('[data-aale-s]').innerHTML = al.filter(function (a) { return a[0] === 'alta'; }).map(alert).join('') || '<p class="note">' + U.ico('check') + 'Sin alertas prioritarias.</p>';
    $('[data-aale]').innerHTML = al.filter(function (a) { return pri === 'Todas' || PRI[a[0]][0] === pri; }).map(alert).join('') || '<p class="note">Sin alertas con ese filtro.</p>';
    var rows = suc === 'todas' ? E.BR : E.BR.filter(function (b) { return b.k === suc; });
    var h = '<div class="tl-h"><span></span>' + [8, 9, 10, 11, 12, 13, 14, 15, 16].map(function (x) { return '<span>' + (x > 12 ? x - 12 : x) + (x >= 12 ? ' p. m.' : ' a. m.') + '</span>'; }).join('') + '</div>';
    rows.forEach(function (b) {
      h += '<div class="tl-r"><b>' + esc(b.n) + '</b><div class="tl-t">' + all.filter(function (c) { return c.b === b; }).map(function (c) {
        var left = ((c.h - 8) + c.m / 60) / 9 * 100;
        return '<span class="tl-e st-' + (c.dom ? 'd' : c.e) + '" style="left:' + left.toFixed(1) + '%" title="' + esc(c.s + ' · ' + c.p) + '">' + esc(c.s) + '</span>';
      }).join('') + '</div></div>';
    });
    $('[data-tline]').innerHTML = h;
  }
  $('[data-af]').innerHTML = ['Todas', 'Alta', 'Media', 'Baja'].map(function (s) { return '<button type="button" class="chip" aria-pressed="' + (s === pri) + '" data-s="' + s + '">' + s + '</button>'; }).join('');
  $('[data-af]').addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (!b) return; pri = b.dataset.s; $$('[data-s]', $('[data-af]')).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); });
  var SOL = [['home', 'Domicilio · Los Prados', 'Influenza para 3 personas', 'Nueva'], ['briefcase', 'Empresa · 120 colaboradores', 'Jornada de influenza y plan anual', 'En contacto'], ['message', 'Consulta desde Estela', 'Precio de Shingrix', 'Respondida'], ['home', 'Domicilio · Naco', 'Adulto mayor · neumococo', 'Nueva']];
  if (U.qp.get('sol') === 'nueva') { SOL.unshift(['briefcase', 'Empresa Demo Caribe · Influenza 2027', 'Solicitud de jornada desde Escudea Business (simulación)', 'Nueva']); $('[data-nueva]').hidden = false; }
  var FLOW = ['Nueva', 'En contacto', 'Agendada', 'Respondida'];
  $('[data-asol]').innerHTML = SOL.map(function (s, i) {
    return '<div class="alert info">' + U.ico(s[0]) + '<div><b>' + esc(s[1]) + '</b><small>' + esc(s[2]) + '</small></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="pill" data-st="' + i + '">' + s[3] + '</span><button type="button" class="btn btn-line btn-xs" data-adv="' + i + '">Avanzar estado</button></div></div>';
  }).join('');
  $('[data-asol]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-adv]'); if (!b) return;
    var p = $('[data-st="' + b.dataset.adv + '"]'), i = FLOW.indexOf(p.textContent); p.textContent = FLOW[(i + 1) % FLOW.length];
    U.toast('Estado actualizado solo en esta demostración.');
  });
  $('[data-acam]').innerHTML = E.BIZ.campanas.map(function (c) {
    var p = pct(c.vac, c.inv);
    return '<tr><td>Empresa Demo Caribe</td><td><b>' + esc(c.n) + '</b></td><td>' + esc(c.per) + '</td><td><div class="bar" style="grid-template-columns:1fr 50px"><div><i style="width:' + p + '%"></i></div><b>' + p + ' %</b></div></td><td><span class="pill ' + (c.est === 'Finalizada' ? 'lime' : c.est === 'En curso' ? 'warn' : '') + '">' + c.est + '</span></td></tr>';
  }).join('');
  $('[data-aperm]').innerHTML = [['Recepción', 'Ver y editar', 'Sin acceso', 'Sin acceso'], ['Enfermería', 'Ver', 'Ver y registrar', 'Sin acceso'], ['Coordinación', 'Ver y editar', 'Ver', 'Ver'], ['Gerencia', 'Ver', 'Sin acceso', 'Ver y exportar'], ['Empresa cliente', 'Sin acceso', 'Sin acceso', 'Solo agregados']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('');
  $('[data-aaud]').innerHTML = [['09:42', 'Coordinación demo', 'Reprogramó una cita en Piantini'], ['09:15', 'Enfermería demo', 'Registró una vacuna aplicada'], ['08:50', 'Recepción demo', 'Confirmó 6 citas por WhatsApp'], ['08:02', 'Sistema', 'Respaldo diario completado']].map(function (a) {
    return '<li>' + U.ico('check') + '<span class="d">' + a[0] + '</span><div><b>' + esc(a[1]) + '</b><small>' + esc(a[2]) + '</small></div><span></span></li>';
  }).join('');
  var sel = U.tabs($('[data-atabs]'));
  document.addEventListener('click', function (e) { var g = e.target.closest('[data-goto]'); if (g) sel($('#' + g.dataset.goto), true); });
  if (U.qp.get('sol') === 'nueva') sel($('#at-sol'));
  draw();
})();
