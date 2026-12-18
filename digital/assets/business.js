(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  /* simulador orientativo: supuestos generales de capacidad, sin precios */
  var n = $('#sm-n'), s = $('#sm-s'), out = $('[data-sim-out]'), last = null, turno = 'm';
  var MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'];
  var mes = U.Sel($('[data-sm-mes]'), MESES.map(function (m, i) { return { v: i, t: m + ' 2027' }; }), { label: 'sm-m-l', onChange: function () { sim(); } }); mes.set(1, true);
  $('[data-sm-turno]').addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (!b) return; turno = b.dataset.t; $$('[data-t]').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); sim(); });
  function sim() {
    var N = +n.value, Sd = +s.value, sv = $$('[data-sv] input:checked').map(function (c) { return c.value; });
    var vac = sv.filter(function (x) { return x !== 'Constancias por colaborador'; });
    $('[data-o-n]').textContent = N; $('[data-o-s]').textContent = Sd;
    var perNurseDay = turno === 'c' ? 70 : 38, part = .85, apps = Math.round(N * part) * Math.max(1, vac.length);
    var nurses = Math.max(2 * Sd, Math.min(12, Math.ceil(apps / perNurseDay / Math.max(1, Sd * 1.5)) * Sd));
    var days = Math.max(Sd, Math.ceil(apps / (perNurseDay * nurses)));
    last = { N: N, Sd: Sd, vac: vac, apps: apps, nurses: nurses, days: days, cons: sv.indexOf('Constancias por colaborador') > -1, mes: (mes.text() || 'Febrero 2027'), turno: { m: 'mañana (8:00–12:00)', t: 'tarde (1:00–5:00)', c: 'día completo (8:00–5:00)' }[turno] };
    var cal = ''; for (var d = 0; d < Math.min(days, 10); d++) cal += '<li><b>Día ' + (d + 1) + '</b>' + (Sd > 1 ? 'Sede ' + (d % Sd + 1) : 'Sede principal') + ' · ' + last.turno + '</li>';
    out.innerHTML = '<h3>Planificación orientativa</h3><div class="sim-k">' +
      '<div><small>Participación estimada</small><b>' + Math.round(N * part) + '</b><span>colaboradores (85 %)</span></div>' +
      '<div><small>Aplicaciones</small><b>' + apps + '</b><span>' + (vac.length ? esc(vac.join(', ')) : 'Elige al menos una vacuna') + '</span></div>' +
      '<div><small>Enfermeras</small><b>' + nurses + '</b><span>en total</span></div>' +
      '<div><small>Duración</small><b>' + days + (days === 1 ? ' día' : ' días') + '</b><span>' + Sd + (Sd === 1 ? ' sede' : ' sedes') + '</span></div></div>' +
      '<p class="sim-when">' + U.ico('calendar') + 'Propuesta para <b>' + esc(last.mes) + '</b>, turno de ' + esc(last.turno) + '. Fechas exactas por confirmar con Escudea.</p><ol class="sim-cal">' + cal + (days > 10 ? '<li>… y ' + (days - 10) + ' días más</li>' : '') + '</ol>' +
      '<ul class="chk"><li>' + U.ico('check') + 'Inscripción previa de colaboradores</li>' + (last.cons ? '<li>' + U.ico('check') + 'Constancias autorizadas por colaborador</li>' : '') + '<li>' + U.ico('check') + 'Informe de participación agregada</li></ul>' +
      '<button type="button" class="btn btn-lime" data-sim-go>' + U.ico('file') + 'Solicitar esta jornada</button>';
  }
  [n, s].forEach(function (el) { el.addEventListener('input', sim); });
  $('[data-sv]').addEventListener('change', sim);
  out.addEventListener('click', function (e) {
    if (!e.target.closest('[data-sim-go]')) return;
    var b = $('[data-sim-sum]'); b.hidden = false;
    b.innerHTML = '<b>Tu planificación</b>' + esc(last.mes) + ' · ' + last.N + ' colaboradores · ' + last.Sd + (last.Sd === 1 ? ' sede' : ' sedes') + ' · ' + esc(last.vac.join(', ') || 'Por definir') + ' · ' + last.days + (last.days === 1 ? ' día' : ' días');
    var sizes = [[25, '1-25'], [100, '26-100'], [300, '101-300'], [1000, '301-1000'], [1e9, '1000+']];
    ns.set(sizes.find(function (z) { return last.N <= z[0]; })[1], true);
    $('#bf-t').value = 'Planificación: ' + last.mes + ', turno de ' + last.turno + ', ' + last.N + ' colaboradores, ' + last.Sd + ' sede(s), ' + (last.vac.join(', ') || 'vacunas por definir') + '.';
    document.getElementById('propuesta').scrollIntoView({ behavior: U.reduce ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { $('#bf-e').focus({ preventScroll: true }); }, 400);
  });
  /* formulario */
  var f = $('[data-bf]');
  var ns = U.Sel($('[data-bf-n]'), [{ v: '1-25', t: '1 a 25' }, { v: '26-100', t: '26 a 100' }, { v: '101-300', t: '101 a 300' }, { v: '301-1000', t: '301 a 1,000' }, { v: '1000+', t: 'Más de 1,000' }], { label: 'bf-n-l', ph: 'Selecciona' });
  function err(id, m) { var i = $('#' + id), x = $('#' + id + '-x'); x.textContent = m || ''; if (i) { if (m) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); } return !m; }
  $$('input.inp', f).forEach(function (i) { i.addEventListener('input', function () { err(i.id, ''); }); });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true, first = null;
    [['bf-e', 'Escribe el nombre de la empresa.'], ['bf-c', 'Escribe el nombre de contacto.']].forEach(function (p) { var v = $('#' + p[0]).value.trim(); if (!err(p[0], v.length < 2 ? p[1] : '')) { ok = false; first = first || $('#' + p[0]); } });
    var m = $('#bf-m').value.trim();
    if (!err('bf-m', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m) ? '' : 'Escribe un correo válido, por ejemplo nombre@empresa.com.')) { ok = false; first = first || $('#bf-m'); }
    if (!ns.get()) { $('#bf-n-x').textContent = 'Elige la cantidad de colaboradores.'; ok = false; if (!first) { ns.invalid(); first = ns.btn; } } else $('#bf-n-x').textContent = '';
    if (!ok) { if (first) first.focus(); return; }
    var box = $('[data-bf-ok]');
    box.hidden = false;
    box.innerHTML = U.ico('check-circle') + '<div><b style="font-family:var(--f-t);font-size:18px">Solicitud registrada (simulación)</b><p style="margin:6px 0 12px">En producción llegaría al equipo comercial de Escudea y se crearía una oportunidad en su Odoo. Hoy no se envió ni se guardó nada.</p><a class="btn btn-blue btn-sm" href="' + U.D + 'business/portal/?nueva=1">' + U.ico('grid') + 'Ver la campaña simulada en el portal</a></div>';
    box.focus();
  });
  sim();
  if (U.qp.get('sim')) setTimeout(function () { document.getElementById('simulador').scrollIntoView({ block: 'start' }); }, 300);
})();
