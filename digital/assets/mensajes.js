(function () {
  var U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var M = [
    { k: 'confirma', n: 'Confirmación de cita', ico: 'check-circle', when: 'Al registrar la cita en la agenda de Escudea.', data: 'Nombre de quien agenda, sucursal, fecha y hora.',
      chat: [['e', '¡Hola, Carolina! Te saluda Estela Manitos de Seda, de Escudea. Tu cita para Sofía quedó registrada para el jueves 15 de abril a las 10:00 a. m. en Escudea Piantini. ¿Nos confirmas tu asistencia?'], ['b', ['Confirmo', 'Reprogramar', 'Hablar con el equipo']]] },
    { k: 'recuerda', n: 'Recordatorio de cita', ico: 'bell', when: 'Un día antes de la cita.', data: 'Fecha, hora y sucursal de la cita.',
      chat: [['e', '¡Hola! Te saluda Estela Manitos de Seda, de Escudea. Queremos recordarte que tienes una cita de vacunación programada para mañana a las 10:00 a. m. en Escudea Piantini. Estamos felices de acompañarte.'], ['b', ['Ahí estaré', 'Reprogramar']]] },
    { k: 'dosis', n: 'Recordatorio de dosis', ico: 'calendar', when: 'Solo cuando el personal de salud registró y validó la próxima dosis.', data: 'Nombre de la vacuna y fecha validada. Sin diagnósticos.',
      chat: [['e', '¡Hola, Carolina! Soy Estela, de Escudea. Según el registro validado por nuestro personal de salud, la próxima dosis de Sofía (refuerzo DPT) está prevista a partir del 15 de abril. ¿Te ayudo a agendarla?'], ['b', ['Agendar', 'Más adelante']]] },
    { k: 'domicilio', n: 'Solicitud a domicilio', ico: 'home', when: 'Cuando alguien pide vacunación en casa.', data: 'Sector y cantidad de personas. La dirección se coordina con el equipo.',
      chat: [['u', 'Hola, quiero vacunación a domicilio.'], ['e', '¡Con mucho gusto vamos a tu casa! ¿En qué sector estás y para cuántas personas sería?'], ['u', 'Los Prados, somos 3.'], ['e', 'Gracias. Una persona del equipo te escribe en breve para confirmar el día y la hora. ¡Ya casi estamos!']] },
    { k: 'sucursal', n: 'Atención por sucursal', ico: 'building', when: 'Cuando alguien escribe al número de una sucursal.', data: 'Sucursal y horario publicado.',
      chat: [['u', 'Buenas, ¿hasta qué hora están hoy?'], ['e', '¡Hola! Gracias por escribir a Escudea Arroyo Hondo. Soy Estela. Hoy te atendemos hasta las 5:00 p. m. y los sábados hasta las 4:00 p. m. ¿Te ayudo a agendar?'], ['b', ['Agendar aquí', 'Cómo llegar']]] },
    { k: 'humano', n: 'Paso al personal humano', ico: 'users', when: 'Ante cualquier consulta de salud o cuando la persona lo pide.', data: 'Ninguno: la conversación pasa completa al equipo.',
      chat: [['u', 'Mi hija tuvo fiebre después de la vacuna.'], ['e', 'Gracias por contarnos. Te paso ahora mismo con una enfermera Manitos de Seda, que te va a orientar. Si es una urgencia, por favor acude a la emergencia más cercana.'], ['s', 'Conversación transferida a Enfermería · Escudea Piantini (demostración)']] }
  ];
  var L = $('[data-ml]'), W = $('[data-wl]'), I = $('[data-mi]'), timers = [];
  L.innerHTML = M.map(function (m, i) { return '<li><button type="button" role="tab" id="mt-' + m.k + '" aria-selected="' + (!i) + '" tabindex="' + (i ? -1 : 0) + '" aria-controls="mp">' + U.ico(m.ico) + m.n + '</button></li>'; }).join('');
  W.id = 'mp'; W.setAttribute('role', 'tabpanel');
  function bubble(line) {
    var d = document.createElement('div');
    if (line[0] === 'b') { d.className = 'wa-btns'; d.innerHTML = line[1].map(function (b) { return '<button type="button" data-demo="Demostración: los botones de respuesta no envían nada.">' + esc(b) + '</button>'; }).join(''); }
    else if (line[0] === 's') { d.className = 'wa-sys'; d.textContent = line[1]; }
    else { d.className = 'wa-b ' + (line[0] === 'u' ? 'u' : 'e'); d.textContent = line[1]; var t = document.createElement('small'); t.textContent = '10:0' + (W.children.length % 9) + ' a. m.'; d.appendChild(t); }
    W.appendChild(d); W.scrollTop = W.scrollHeight;
  }
  function show(i) {
    var m = M[i]; timers.forEach(clearTimeout); timers = []; W.innerHTML = '';
    $$('[role="tab"]', L).forEach(function (t, j) { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; });
    W.setAttribute('aria-labelledby', 'mt-' + m.k);
    m.chat.forEach(function (line, j) { if (U.reduce) bubble(line); else timers.push(setTimeout(function () { bubble(line); }, j * 550)); });
    I.innerHTML = '<h2 style="font-size:22px;margin-bottom:14px">' + esc(m.n) + '</h2><dl class="kvx"><div><dt>' + U.ico('clock') + 'Cuándo se envía</dt><dd>' + esc(m.when) + '</dd></div><div><dt>' + U.ico('lock') + 'Datos que usa</dt><dd>' + esc(m.data) + '</dd></div><div><dt>' + U.ico('users') + 'Personal humano</dt><dd>Siempre disponible con un toque.</dd></div></dl><span class="demo-tag">Plantilla de demostración</span>';
  }
  $$('[role="tab"]', L).forEach(function (t, i) {
    t.addEventListener('click', function () { show(i); });
    t.addEventListener('keydown', function (e) { var j = -1, n = M.length; if (e.key === 'ArrowDown') j = (i + 1) % n; if (e.key === 'ArrowUp') j = (i - 1 + n) % n; if (e.key === 'Home') j = 0; if (e.key === 'End') j = n - 1; if (j > -1) { e.preventDefault(); show(j); $$('[role="tab"]', L)[j].focus(); } });
  });
  show(0);
})();
