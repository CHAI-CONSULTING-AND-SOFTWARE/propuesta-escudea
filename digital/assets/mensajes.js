(function () {
  var U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  /* Cada caso: inicio + respuestas. Una respuesta lleva a mensajes nuevos y, a veces, a más botones. */
  var M = [
    { k: 'confirma', n: 'Confirmación de cita', ico: 'check-circle', when: 'Al registrar la solicitud en la agenda de Escudea.', data: 'Nombre de quien agenda, sucursal, fecha y hora.', fl: [0, 1, 2],
      start: [['e', '¡Hola, Carolina! Te saluda Estela Manitos de Seda, de Escudea. Recibimos tu solicitud para Mateo: lunes 15 de febrero de 2027, 10:00 a. m., Escudea Piantini. ¿Nos confirmas tu asistencia?']],
      btn: { 'Confirmo': { say: [['e', '¡Perfecto! Tu cita quedó confirmada. Te escribiré un día antes para recordártela. Estamos felices de acompañarte.'], ['s', 'Odoo: cita marcada como confirmada (simulación)']], fl: [1, 2] },
        'Reprogramar': { say: [['e', 'Claro que sí. ¿Cuál de estos horarios te queda mejor?']], btn: { 'Martes 16 · 9:00 a. m.': 1, 'Miércoles 17 · 2:30 p. m.': 1, 'Sábado 20 · 10:00 a. m.': 1 }, next: [['e', '¡Listo! Pasamos tu solicitud al equipo para confirmar el nuevo horario. Te avisamos por aquí.'], ['s', 'Odoo: solicitud de cambio creada para el equipo (simulación)']], fl: [1, 2, 3] },
        'Hablar con el equipo': { say: [['e', 'Con gusto. Te paso con una persona del equipo de Escudea Piantini.'], ['s', 'Conversación transferida a Recepción · Piantini (simulación)']], fl: [1, 3] } } },
    { k: 'recuerda', n: 'Recordatorio de cita', ico: 'bell', when: 'Un día antes de la cita confirmada.', data: 'Fecha, hora y sucursal.', fl: [2, 1],
      start: [['e', '¡Hola! Te saluda Estela Manitos de Seda, de Escudea. Queremos recordarte que tienes una cita de vacunación programada mañana a las 10:00 a. m. en Escudea Piantini. Estamos felices de acompañarte.']],
      btn: { 'Ahí estaré': { say: [['e', '¡Te esperamos! Recuerda traer el carnet de vacunación y el de tu seguro.']], fl: [1, 2] },
        'Reprogramar': { say: [['e', 'Sin problema. Le aviso al equipo para buscarte otro horario.'], ['s', 'Odoo: solicitud de cambio creada (simulación)']], fl: [1, 2, 3] } } },
    { k: 'dosis', n: 'Recordatorio de dosis validada', ico: 'calendar', when: 'Solo cuando el personal de salud registró y validó la próxima dosis.', data: 'Nombre de la vacuna y fecha validada. Sin diagnósticos.', fl: [2, 1],
      start: [['e', '¡Hola, Carolina! Soy Estela, de Escudea. Según el registro validado por nuestro personal de salud, el refuerzo DPT de Sofía está previsto a partir del 15 de febrero de 2027. ¿Te ayudo a solicitar la cita?']],
      btn: { 'Solicitar cita': { say: [['e', '¡Genial! Te dejo el enlace para elegir sucursal y horario. También puedes responderme aquí.'], ['s', 'Odoo: oportunidad de cita creada (simulación)']], fl: [1, 2] },
        'Más adelante': { say: [['e', 'Está bien. Te lo recuerdo de nuevo en unas semanas. Cuídense mucho.']], fl: [1] } } },
    { k: 'domicilio', n: 'Solicitud a domicilio', ico: 'home', when: 'Cuando alguien pide vacunación en casa.', data: 'Sector y cantidad de personas. La dirección se coordina con el equipo.', fl: [0, 1, 2, 3],
      start: [['u', 'Hola, quiero vacunación a domicilio.'], ['e', '¡Con mucho gusto vamos a tu casa! ¿En qué sector estás?']],
      btn: { 'Los Prados': { say: [['u', 'Los Prados'], ['e', 'Gracias. ¿Para cuántas personas sería?']], btn: { '1 persona': 1, '2 a 3 personas': 1, 'Más de 3': 1 }, next: [['e', 'Perfecto. Una persona del equipo te escribe en breve para confirmar el día y la hora.'], ['s', 'Odoo: solicitud de domicilio asignada al equipo (simulación)']], fl: [1, 2, 3] } } },
    { k: 'sucursal', n: 'Atención por sucursal', ico: 'building', when: 'Cuando alguien escribe al número de una sucursal.', data: 'Sucursal y horario publicado.', fl: [1],
      start: [['u', 'Buenas, ¿hasta qué hora están hoy?'], ['e', '¡Hola! Gracias por escribir a Escudea Arroyo Hondo. Soy Estela. Hoy te atendemos hasta las 5:00 p. m. y los sábados hasta las 4:00 p. m. ¿Te ayudo con algo más?']],
      btn: { 'Solicitar cita aquí': { say: [['e', '¡Claro! Te comparto el enlace para solicitar tu cita en Arroyo Hondo.']], fl: [1, 2] }, 'Cómo llegar': { say: [['e', 'Estamos en la Plaza Patio Chiquito, local 4, al lado del Supermercado Nacional. Te comparto la ubicación.']], fl: [1] } } },
    { k: 'humano', n: 'Paso al personal humano', ico: 'users', when: 'Ante cualquier consulta de salud o cuando la persona lo pide.', data: 'Ninguno: la conversación pasa completa al equipo.', fl: [1, 3],
      start: [['u', 'Mi hija tuvo fiebre después de la vacuna.'], ['e', 'Gracias por contarnos. Te paso ahora mismo con una enfermera Manitos de Seda, que te va a orientar. Si es una urgencia, por favor acude a la emergencia más cercana.'], ['s', 'Conversación transferida a Enfermería · Escudea Piantini (simulación)']] }
  ];
  var L = $('[data-ml]'), W = $('[data-wl]'), I = $('[data-mi]'), timers = [], ci = 0;
  L.innerHTML = M.map(function (m, i) { return '<li><button type="button" role="tab" id="mt-' + m.k + '" aria-selected="false" tabindex="-1" aria-controls="mp">' + U.ico(m.ico) + m.n + '</button></li>'; }).join('');
  W.id = 'mp'; W.setAttribute('role', 'tabpanel');
  var t = 0;
  function time() { t++; return '10:' + String(t).padStart(2, '0') + ' a. m.'; }
  function bubble(line) {
    var d = document.createElement('div');
    if (line[0] === 's') { d.className = 'wa-sys'; d.textContent = line[1]; }
    else { d.className = 'wa-b ' + (line[0] === 'u' ? 'u' : 'e'); d.textContent = line[1]; var s = document.createElement('small'); s.textContent = time(); d.appendChild(s); }
    W.appendChild(d); W.scrollTop = W.scrollHeight;
  }
  function play(lines, then) {
    lines.forEach(function (l, j) { if (U.reduce) bubble(l); else timers.push(setTimeout(function () { bubble(l); }, j * 520)); });
    var wait = U.reduce ? 0 : lines.length * 520;
    if (then) timers.push(setTimeout(then, wait));
  }
  function buttons(map, onPick) {
    var d = document.createElement('div'); d.className = 'wa-btns';
    Object.keys(map).forEach(function (k) { var b = document.createElement('button'); b.type = 'button'; b.textContent = k; b.addEventListener('click', function () { d.parentNode.removeChild(d); onPick(k); }); d.appendChild(b); });
    W.appendChild(d); W.scrollTop = W.scrollHeight;
    var f = d.querySelector('button'); if (f && document.activeElement && document.activeElement.closest && document.activeElement.closest('.wa-phone')) f.focus();
  }
  function light(list) { $$('[data-fl]').forEach(function (li) { li.classList.toggle('on', list.indexOf(+li.dataset.fl) > -1); }); }
  function step(node) {
    if (!node.btn) return;
    buttons(node.btn, function (k) {
      var nx = node.btn[k];
      bubble(['u', k]);
      if (nx === 1) { play(node.next || [], null); light(node.fl || []); return; }
      play(nx.say, function () { if (nx.fl) light(nx.fl); step(nx); });
    });
  }
  function show(i) {
    ci = i; var m = M[i]; timers.forEach(clearTimeout); timers = []; W.innerHTML = ''; t = 0;
    $$('[role="tab"]', L).forEach(function (x, j) { x.setAttribute('aria-selected', i === j); x.tabIndex = i === j ? 0 : -1; });
    W.setAttribute('aria-labelledby', 'mt-' + m.k); light(m.fl);
    I.innerHTML = '<h2 style="font-size:22px;margin-bottom:14px">' + esc(m.n) + '</h2><dl class="kvx"><div><dt>' + U.ico('clock') + 'Cuándo se envía</dt><dd>' + esc(m.when) + '</dd></div><div><dt>' + U.ico('lock') + 'Datos que usa</dt><dd>' + esc(m.data) + '</dd></div><div><dt>' + U.ico('users') + 'Personal humano</dt><dd>Siempre disponible con un toque.</dd></div></dl><span class="demo-tag">Simulación · no se envía nada</span>';
    play(m.start, function () { step(m); });
  }
  $$('[role="tab"]', L).forEach(function (x, i) {
    x.addEventListener('click', function () { show(i); });
    x.addEventListener('keydown', function (e) { var j = -1, n = M.length; if (e.key === 'ArrowDown' || e.key === 'ArrowRight') j = (i + 1) % n; if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') j = (i - 1 + n) % n; if (e.key === 'Home') j = 0; if (e.key === 'End') j = n - 1; if (j > -1) { e.preventDefault(); show(j); $$('[role="tab"]', L)[j].focus(); } });
  });
  $('[data-reset]').addEventListener('click', function () { show(ci); });
  var start = M.findIndex(function (m) { return m.k === U.qp.get('m'); });
  show(start > -1 ? start : 0);
})();
