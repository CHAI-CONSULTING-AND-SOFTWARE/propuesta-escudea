(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var suc = 'todas', est = 'Todas';
  var SV = ['Influenza', 'Hexavalente', 'Neumococo', 'TDAP', 'Asesoría', 'Herpes zóster', 'Rotavirus', 'Varicela'];
  var ST = ['Confirmada', 'Pendiente', 'Atendida', 'Confirmada', 'Pendiente', 'Atendida', 'Confirmada', 'Reprogramar'];
  var CITAS = [];
  E.BR.forEach(function (b, i) { for (var j = 0; j < 3; j++) { var n = i * 3 + j; CITAS.push({ h: (8 + (n % 9)) + ':' + (n % 2 ? '30' : '00'), p: 'Paciente demo ' + String(100 + n), s: SV[n % SV.length], b: b, d: n % 7 === 3, a: ['Humano', 'SeNaSa', 'ARS Universal', 'Sin ARS', 'Mapfre Salud'][n % 5], e: ST[n % ST.length] }); } });
  CITAS.sort(function (a, b) { return parseFloat(a.h.replace(':', '.')) - parseFloat(b.h.replace(':', '.')); });
  var tone = { Confirmada: 'lime', Pendiente: 'warn', Atendida: 'gray', Reprogramar: '' };
  var bs = U.Sel($('[data-ab]'), [{ v: 'todas', t: 'Todas las sucursales' }].concat(E.BR.map(function (b) { return { v: b.k, t: b.n, s: b.z }; })), { label: 'ab-l', onChange: function (it) { suc = it.v; draw(); } });
  bs.set('todas', true);
  var ALE = [['alert', 'Inventario bajo: Shingrix', 'Quedan 4 dosis en Luperón', 'warn', 'luperon'], ['clock', 'Cadena de frío', 'Revisar registro de temperatura de la mañana en Alameda', 'warn', 'alameda'], ['message', '3 solicitudes de domicilio sin asignar', 'Sector Los Prados y Naco', 'info', 'todas'], ['calendar', 'Jornada empresarial mañana', 'Empresa Demo Caribe · 2 enfermeras asignadas', 'info', 'todas'], ['alert', 'Cita por reprogramar', 'Paciente demo 107 en Piantini', 'warn', 'piantini']];
  function rows() { return CITAS.filter(function (c) { return (suc === 'todas' || c.b.k === suc) && (est === 'Todas' || c.e === est); }); }
  function citaRow(c) { return '<tr><td><b>' + c.h + '</b></td><td>' + esc(c.p) + '</td><td>' + esc(c.s) + '</td><td>' + (c.d ? 'Domicilio' : esc(c.b.n)) + '</td><td>' + esc(c.a) + '</td><td><span class="pill ' + tone[c.e] + '">' + c.e + '</span></td></tr>'; }
  function alert(a) { return '<div class="alert ' + (a[3] === 'info' ? 'info' : '') + '">' + U.ico(a[0]) + '<div><b>' + esc(a[1]) + '</b><small>' + esc(a[2]) + '</small></div><button type="button" class="btn btn-line btn-xs" data-demo="Demostración: la gestión de alertas no está conectada.">Revisar</button></div>'; }
  function draw() {
    var list = CITAS.filter(function (c) { return suc === 'todas' || c.b.k === suc; });
    var cnt = function (e) { return list.filter(function (c) { return c.e === e; }).length; };
    $('[data-ak]').innerHTML = [['calendar', 'Citas de hoy', list.length, cnt('Atendida') + ' atendidas'], ['check-circle', 'Confirmadas', cnt('Confirmada'), 'por WhatsApp'], ['clock', 'Pendientes', cnt('Pendiente') + cnt('Reprogramar'), 'requieren seguimiento'], ['home', 'A domicilio', list.filter(function (c) { return c.d; }).length, 'visitas asignadas']].map(function (k) {
      return '<div class="card k"><small>' + U.ico(k[0]) + k[1] + '</small><b>' + k[2] + '</b><span>' + k[3] + '</span></div>';
    }).join('');
    $('[data-acitas-s]').innerHTML = list.slice(0, 5).map(function (c) { return '<div class="dose" style="grid-template-columns:64px 1fr auto"><span class="date" style="font-size:18px">' + c.h + '</span><div><b>' + esc(c.s) + '</b><span>' + esc(c.p) + ' · ' + (c.d ? 'Domicilio' : esc(c.b.n)) + '</span></div><span class="pill ' + tone[c.e] + '">' + c.e + '</span></div>'; }).join('');
    $('[data-acitas]').innerHTML = rows().map(citaRow).join('') || '<tr><td colspan="6">No hay citas con ese filtro.</td></tr>';
    var al = ALE.filter(function (a) { return suc === 'todas' || a[4] === 'todas' || a[4] === suc; });
    $('[data-aale-s]').innerHTML = al.slice(0, 4).map(alert).join('');
    $('[data-aale]').innerHTML = al.map(alert).join('');
  }
  $('[data-af]').innerHTML = ['Todas', 'Confirmada', 'Pendiente', 'Atendida', 'Reprogramar'].map(function (s) { return '<button type="button" class="chip" aria-pressed="' + (s === est) + '" data-s="' + s + '">' + s + '</button>'; }).join('');
  $('[data-af]').addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (!b) return; est = b.dataset.s; $$('[data-s]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); });
  $('[data-asuc]').innerHTML = E.BR.map(function (b, i) {
    var occ = [72, 58, 85, 40, 66, 91, 54, 47][i];
    return '<div class="card k"><small>' + U.ico('building') + esc(b.n) + '</small><b>' + occ + ' %</b><span>Ocupación de agenda de hoy</span><div class="bar" style="grid-template-columns:1fr;margin-top:10px"><div><i style="width:' + occ + '%"></i></div></div></div>';
  }).join('');
  var SOL = [['home', 'Domicilio · Los Prados', 'Influenza para 3 personas', 'Nueva'], ['briefcase', 'Empresa · 120 colaboradores', 'Jornada de influenza y plan anual', 'En contacto'], ['message', 'Consulta · precio Shingrix', 'Desde el asistente Estela', 'Respondida'], ['home', 'Domicilio · Naco', 'Adulto mayor · neumococo', 'Nueva']];
  $('[data-asol]').innerHTML = SOL.map(function (s, i) {
    return '<div class="alert info">' + U.ico(s[0]) + '<div><b>' + esc(s[1]) + '</b><small>' + esc(s[2]) + '</small></div><div style="display:flex;gap:8px;align-items:center"><span class="pill" data-st="' + i + '">' + s[3] + '</span><button type="button" class="btn btn-line btn-xs" data-adv="' + i + '">Avanzar estado</button></div></div>';
  }).join('');
  var FLOW = ['Nueva', 'En contacto', 'Agendada', 'Respondida'];
  $('[data-asol]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-adv]'); if (!b) return;
    var p = $('[data-st="' + b.dataset.adv + '"]'), i = FLOW.indexOf(p.textContent); p.textContent = FLOW[(i + 1) % FLOW.length];
    U.toast('Estado actualizado solo en esta demostración.');
  });
  $('[data-acam]').innerHTML = E.BIZ.campanas.map(function (c) {
    var p = c.inv ? Math.round(c.vac / c.inv * 100) : 0;
    return '<tr><td>Empresa Demo Caribe</td><td><b>' + esc(c.n) + '</b></td><td>' + esc(c.per) + '</td><td><div class="bar" style="grid-template-columns:1fr 50px"><div><i style="width:' + p + '%"></i></div><b>' + p + ' %</b></div></td><td><span class="pill ' + (c.est === 'Finalizada' ? 'lime' : c.est === 'En curso' ? 'warn' : '') + '">' + c.est + '</span></td></tr>';
  }).join('');
  $('[data-aperm]').innerHTML = [['Recepción', 'Ver y editar', 'Sin acceso', 'Sin acceso'], ['Enfermería', 'Ver', 'Ver y registrar', 'Sin acceso'], ['Coordinación', 'Ver y editar', 'Ver', 'Ver'], ['Gerencia', 'Ver', 'Sin acceso', 'Ver y exportar'], ['Empresa cliente', 'Sin acceso', 'Sin acceso', 'Solo agregados']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'; }).join('');
  $('[data-aaud]').innerHTML = [['09:42', 'Coordinación demo', 'Reprogramó una cita en Piantini'], ['09:15', 'Enfermería demo', 'Registró una vacuna aplicada'], ['08:50', 'Recepción demo', 'Confirmó 6 citas por WhatsApp'], ['08:02', 'Sistema', 'Respaldo diario completado']].map(function (a) {
    return '<li>' + U.ico('check') + '<span class="d">' + a[0] + '</span><div><b>' + esc(a[1]) + '</b><small>' + esc(a[2]) + '</small></div><span></span></li>';
  }).join('');
  var sel = U.tabs($('[data-atabs]'));
  document.addEventListener('click', function (e) { var g = e.target.closest('[data-goto]'); if (g) sel($('#' + g.dataset.goto), true); });
  draw();
})();
