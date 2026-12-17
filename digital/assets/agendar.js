(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var st = { para: null, vac: null, modo: null, suc: null, sector: '', ars: null, pref: null }, cur = 0;
  var qp = U.qp;
  if (qp.get('para') && E.ETAPAS.some(function (s) { return s.k === qp.get('para'); })) st.para = qp.get('para');
  if (qp.get('vacuna') && E.VAX.some(function (v) { return v.n === qp.get('vacuna'); })) st.vac = qp.get('vacuna');
  if (qp.get('sucursal') && E.BR.some(function (b) { return b.k === qp.get('sucursal'); })) { st.modo = 'sucursal'; st.suc = qp.get('sucursal'); }
  if (qp.get('donde') === 'domicilio') st.modo = 'domicilio';
  if (qp.get('ars') && E.ARS.some(function (a) { return a.n === qp.get('ars'); })) st.ars = qp.get('ars');

  var etapa = function () { return E.ETAPAS.find(function (s) { return s.k === st.para; }); };
  var branch = function () { return E.BR.find(function (b) { return b.k === st.suc; }); };
  var STEPS = [
    { t: 'Para quién', d: 'Elige quién se va a vacunar.', ico: 'users', tipT: 'Estela te acompaña', tip: '¿Vas a vacunar a varias personas? Agenda una y en WhatsApp le cuentas al equipo quiénes vienen. Nosotros coordinamos el resto.',
      sum: function () { var s = etapa(); return s ? s.n + ' (' + s.a + ')' : 'Pendiente'; }, ok: function () { return !!st.para; }, err: 'Elige para quién es la cita.' },
    { t: 'Vacuna', d: 'Elige la vacuna o pide asesoría.', ico: 'syringe', tipT: 'Estamos aquí para ayudarte', tip: 'Si no sabes cuál vacuna toca, elige «Quiero asesoría». Una enfermera Manitos de Seda revisa el carnet y te orienta.',
      sum: function () { return st.vac === 'asesoria' ? 'Solicitud general (asesoría)' : st.vac || 'Pendiente'; }, ok: function () { return !!st.vac; }, err: 'Elige una vacuna o la opción de asesoría.' },
    { t: 'Sucursal o domicilio', d: 'Dinos dónde prefieres vacunarte.', ico: 'pin', tipT: 'Permítenos ayudarte a coordinar tu vacunación', tip: 'Para domicilio solo necesitamos el sector. La dirección completa la coordinas con el equipo por WhatsApp.',
      sum: function () { return st.modo === 'domicilio' ? 'A domicilio' + (st.sector ? ' · ' + st.sector : '') : branch() ? 'Sucursal ' + branch().n : 'Pendiente'; },
      ok: function () { return st.modo === 'domicilio' ? st.sector.trim().length > 1 : !!st.suc; }, err: function () { return st.modo === 'domicilio' ? 'Escribe tu sector o zona.' : 'Elige una sucursal o la opción a domicilio.'; } },
    { t: 'Aseguradora', d: 'Opcional: dinos si usarás tu ARS.', ico: 'shield', tipT: 'Sin sorpresas con tu ARS', tip: 'Elegir tu ARS no confirma la cobertura. El equipo la valida antes de vacunarte, según tu plan.',
      sum: function () { return st.ars === 'sin' ? 'Sin ARS' : st.ars ? st.ars + ' · pendiente de validación' : 'Opcional'; }, ok: function () { return true; } },
    { t: 'Resumen', d: 'Revisa y confirma por WhatsApp.', ico: 'clipboard', tipT: 'Tu próxima visita está en buenas manos', tip: 'Al confirmar se abre el WhatsApp real de Escudea con tu mensaje listo. Tú decides cuándo enviarlo.',
      sum: function () { return 'Confirmación por WhatsApp'; }, ok: function () { return true; } }
  ];
  var ol = $('[data-steps]'), body = $('[data-wz-b]'), errEl = $('[data-wz-err]');
  function drawSteps() {
    ol.innerHTML = STEPS.map(function (s, i) {
      var done = i < cur && s.ok(), en = i <= cur || STEPS.slice(0, i).every(function (x) { return x.ok(); });
      return '<li class="' + (i === cur ? 'cur' : done ? 'done' : '') + '"><button type="button" data-go="' + i + '"' + (en ? '' : ' disabled') + (i === cur ? ' aria-current="step"' : '') + '><span class="n">' + (i + 1) + '</span><span><b>' + s.t + '</b><small>' + esc(s.sum()) + '</small></span>' + U.ico('check-circle', 'okc') + '</button></li>';
    }).join('');
  }
  function opt(attrs, inner, on) { return '<button type="button" class="opt" role="radio" aria-checked="' + !!on + '" ' + attrs + '>' + inner + '</button>'; }
  function radios(container) {
    var list = $$('[role="radio"]', container);
    list.forEach(function (r, i) {
      r.tabIndex = (r.getAttribute('aria-checked') === 'true' || (!list.some(function (x) { return x.getAttribute('aria-checked') === 'true'; }) && i === 0)) ? 0 : -1;
      r.addEventListener('keydown', function (e) {
        var j = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % list.length;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + list.length) % list.length;
        if (j > -1) { e.preventDefault(); list[j].focus(); list[j].click(); }
      });
    });
  }
  function render(focus) {
    var s = STEPS[cur]; errEl.textContent = '';
    $('[data-wz-t]').textContent = s.t; $('[data-wz-d]').textContent = s.d; $('[data-tip]').textContent = s.tip; $('[data-tip-t]').textContent = s.tipT;
    $('.wz-h > .ic use').setAttribute('href', '#i-' + s.ico);
    var h = '';
    if (cur === 0) {
      h = '<h3 id="g0">¿A quién vas a vacunar?</h3><div class="opts" role="radiogroup" aria-labelledby="g0">' + E.ETAPAS.map(function (e) {
        return opt('data-para="' + e.k + '"', U.ico(e.ico) + '<span><b>' + e.n + '</b><small>' + e.a + '</small></span>', st.para === e.k);
      }).join('') + '</div>';
    } else if (cur === 1) {
      var list = E.VAX.filter(function (v) { return !st.para || v.e.indexOf(st.para) > -1; });
      h = '<h3 id="g1">Vacunas para ' + esc(etapa() ? etapa().n.toLowerCase() : 'esta etapa') + '</h3><div class="opts" role="radiogroup" aria-labelledby="g1">' + list.map(function (v) {
        return opt('data-vac="' + esc(v.n) + '"', U.ico('syringe') + '<span><b>' + esc(v.n) + '</b><small>' + esc(v.b.join(', ')) + '</small></span>', st.vac === v.n);
      }).join('') + opt('data-vac="asesoria"', U.ico('message') + '<span><b>No sé cuál necesito</b><small>Solicitud general: el personal de salud te orienta</small></span>', st.vac === 'asesoria') + '</div>' +
        '<p class="note" style="margin-top:16px">' + U.ico('info') + esc(E.ETAPA_NOTE) + '</p>';
    } else if (cur === 2) {
      h = '<h3 id="g2a">¿Dónde prefieres vacunarte?</h3><div class="opts c2" role="radiogroup" aria-labelledby="g2a">' +
        opt('data-modo="sucursal"', U.ico('building') + '<span><b>En una sucursal</b><small>8 sucursales en Santo Domingo</small></span>', st.modo === 'sucursal') +
        opt('data-modo="domicilio"', U.ico('home') + '<span><b>A domicilio</b><small>Vamos a tu casa</small></span>', st.modo === 'domicilio') + '</div>';
      if (st.modo === 'sucursal') {
        h += '<h3 id="g2b" style="margin-top:22px">Elige la sucursal</h3><div class="opts" role="radiogroup" aria-labelledby="g2b">' + E.BR.map(function (b) {
          return opt('data-suc="' + b.k + '"', U.ico('pin') + '<span><b>' + esc(b.n) + '</b><small>' + esc(b.z) + '</small></span>', st.suc === b.k);
        }).join('') + '</div>';
      } else if (st.modo === 'domicilio') {
        h += '<div class="fld" style="margin-top:22px;max-width:420px"><label for="sector">Sector o zona</label><input class="inp" id="sector" maxlength="60" autocomplete="off" placeholder="Ejemplo: Naco, Los Prados, Alma Rosa" value="' + esc(st.sector) + '" aria-describedby="sector-h"><small id="sector-h" class="note">Solo el sector. No escribas tu dirección completa aquí.</small></div>';
      }
      h += '<p class="note" style="margin-top:16px">' + U.ico('clock') + esc(E.HOURS.map(function (x) { return x[0] + ': ' + x[1]; }).join(' · ')) + '. ' + esc(E.HOURS_NOTE) + '</p>';
    } else if (cur === 3) {
      h = '<h3 id="g3">Selecciona tu aseguradora (ARS)</h3><div class="opts c4" role="radiogroup" aria-labelledby="g3">' + E.ARS.map(function (a) {
        return opt('data-ars="' + esc(a.n) + '" aria-label="' + esc(a.n) + '"', '<img class="lg" src="' + U.img('assets/ars/' + a.img) + '" alt="" width="150" height="110">', st.ars === a.n).replace('class="opt"', 'class="opt ars"');
      }).join('') + opt('data-ars="sin"', U.ico('heart') + '<span><b>Sin ARS</b><small>Pago directo</small></span>', st.ars === 'sin') + '</div>' +
        '<div style="margin-top:18px" aria-live="polite">' + (st.ars && st.ars !== 'sin' ? '<div class="pending">' + U.ico('clock') + '<div><b>Cobertura pendiente de validación</b><span>Seleccionaste ' + esc(st.ars) + '. ' + esc(E.ARS_NOTE) + ' Lleva tu carnet del seguro el día de la cita.</span></div></div>' :
          '<p class="note">' + U.ico('info') + 'Este paso es opcional. No te pedimos cédula ni número de póliza en esta demostración.</p>') + '</div>';
    } else {
      var rows = [['users', 'Para quién', STEPS[0].sum(), 0], ['syringe', 'Vacuna', STEPS[1].sum(), 1], ['pin', 'Dónde', STEPS[2].sum(), 2], ['shield', 'ARS', STEPS[3].sum(), 3]];
      h = '<dl class="sum">' + rows.map(function (r) { return '<div><dt>' + U.ico(r[0]) + r[1] + '</dt><dd>' + esc(r[2]) + '</dd><button type="button" class="btn btn-ghost btn-xs" data-go="' + r[3] + '">Editar<span class="sr"> ' + r[1] + '</span></button></div>'; }).join('') + '</dl>' +
        '<h3 id="g4" style="margin-top:22px">¿Qué horario te conviene más? <small style="font:400 14px var(--f-b);color:var(--muted)">(opcional)</small></h3><div class="chips" role="radiogroup" aria-labelledby="g4">' +
        ['Mañana', 'Tarde', 'Sábado'].map(function (p) { return '<button type="button" class="chip" role="radio" aria-checked="' + (st.pref === p) + '" aria-pressed="' + (st.pref === p) + '" data-pref="' + p + '">' + p + '</button>'; }).join('') + '</div>' +
        '<div class="pending" style="margin-top:20px;background:var(--bg-blue)">' + U.ico('info') + '<div><b style="color:var(--blue)">Aún no hay una cita reservada</b><span>Esta demostración no consulta disponibilidad real. Al enviar el mensaje, Escudea te confirma día y hora por WhatsApp.</span></div></div>';
    }
    body.innerHTML = h; radios(body);
    var back = $('[data-back]'), next = $('[data-next]');
    back.style.visibility = cur ? 'visible' : 'hidden';
    $('[data-back-t]').textContent = cur ? 'Anterior: ' + STEPS[cur - 1].t : 'Anterior';
    $('[data-next-t]').textContent = cur === 4 ? 'Preparar solicitud' : cur === 3 && !st.ars ? 'Omitir y continuar' : 'Continuar';
    next.querySelector('use').setAttribute('href', cur === 4 ? '#i-check' : '#i-arrow-right'); next.hidden = false;
    $('[data-prog]').style.width = ((cur + 1) / 5 * 100) + '%'; $('[data-prog-t]').textContent = 'Paso ' + (cur + 1) + ' de 5 · ' + STEPS[cur].t;
    drawSteps();
    if (focus) $('[data-wz-t]').focus();
    var inp = $('#sector'); if (inp) inp.addEventListener('input', function () { st.sector = inp.value; drawSteps(); });
  }
  body.addEventListener('click', function (e) {
    var b = e.target.closest('[role="radio"],[data-go]'); if (!b) return;
    if (b.dataset.go) { done = false; cur = +b.dataset.go; return render(true); }
    if (b.dataset.para) { if (st.para !== b.dataset.para) { st.para = b.dataset.para; var v = E.VAX.find(function (x) { return x.n === st.vac; }); if (v && v.e.indexOf(st.para) < 0) st.vac = null; } }
    if (b.dataset.vac) st.vac = b.dataset.vac;
    if (b.dataset.modo) { st.modo = b.dataset.modo; render(); var f = st.modo === 'domicilio' ? $('#sector') : $('[data-suc]'); if (f && !e.detail) {} return; }
    if (b.dataset.suc) st.suc = b.dataset.suc;
    if (b.dataset.ars) { st.ars = b.dataset.ars; render(); var a = $('[data-ars="' + CSS.escape(st.ars) + '"]'); if (a) a.focus(); return; }
    if (b.dataset.pref) { st.pref = st.pref === b.dataset.pref ? null : b.dataset.pref; render(); var p = $('[data-pref="' + b.dataset.pref + '"]'); if (p) p.focus(); return; }
    $$('[role="radio"]', b.parentNode).forEach(function (x) { x.setAttribute('aria-checked', x === b); x.tabIndex = x === b ? 0 : -1; });
    errEl.textContent = ''; drawSteps();
  });
  ol.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (b && !b.disabled) { cur = +b.dataset.go; render(true); } });
  var done = false;
  $('[data-back]').addEventListener('click', function () { if (done) { done = false; return render(true); } if (cur) { cur--; render(true); } });
  $('[data-next]').addEventListener('click', function () {
    var s = STEPS[cur];
    if (!s.ok()) { errEl.textContent = typeof s.err === 'function' ? s.err() : s.err; var f = $('#sector') || $('[role="radio"]', body); if (f) f.focus(); return; }
    if (cur < 4) { cur++; return render(true); }
    var e = etapa(), b = branch();
    var msg = 'Hola, quiero agendar una cita de vacunación.\nPara: ' + e.msg + ' (' + e.n.toLowerCase() + ')' +
      '\n' + (st.vac === 'asesoria' ? 'Necesito asesoría sobre qué vacuna corresponde.' : 'Vacuna: ' + st.vac) +
      '\nDónde: ' + (st.modo === 'domicilio' ? 'a domicilio, sector ' + st.sector.trim() : 'sucursal ' + b.n) +
      (st.ars && st.ars !== 'sin' ? '\nARS: ' + st.ars + ' (quisiera validar la cobertura)' : st.ars === 'sin' ? '\nPago sin ARS' : '') +
      (st.pref ? '\nHorario preferido: ' + st.pref.toLowerCase() : '');
    var sumHtml = $('.sum', body) ? $('.sum', body).outerHTML : '';
    body.innerHTML = '<div class="req-ok">' + U.ico('check-circle') + '<div><b>Tu solicitud está lista</b><span>Esto es una <strong>solicitud de cita</strong>, todavía no es una cita confirmada. Escudea revisa la disponibilidad y te confirma el día y la hora.</span></div></div>' + sumHtml.replace(/<button[^>]*data-go[^>]*>.*?<\/button>/g, '') +
      '<div class="req-ac"><button type="button" class="btn btn-lime" data-send>' + U.ico('whatsapp') + 'Enviar a Escudea por WhatsApp</button><a class="btn btn-line" href="' + U.D + 'mensajes/?m=confirma">' + U.ico('eye') + 'Ver la confirmación simulada</a><button type="button" class="btn btn-ghost" data-go="0">' + U.ico('arrow-left') + 'Editar respuestas</button></div>' +
      '<p class="note">' + U.ico('info') + 'El botón de WhatsApp abre la conversación real de Escudea con el mensaje listo; solo se envía si tú lo envías. Demostración: no se guarda nada.</p>';
    $('[data-wz-t]').textContent = 'Solicitud preparada'; $('[data-wz-d]').textContent = 'Revisa y elige cómo enviarla.';
    $('[data-next]').hidden = true; $('[data-back]').style.visibility = 'visible'; $('[data-back-t]').textContent = 'Volver al resumen';
    $('[data-prog-t]').textContent = 'Solicitud lista'; done = true;
    $('[data-send]').addEventListener('click', function () { window.open(E.wa(msg), '_blank', 'noopener'); });
    $('[data-wz-t]').focus();
  });
  // abre en el primer paso pendiente si vino con datos
  for (var i = 0; i < 3; i++) { if (!STEPS[i].ok()) break; }
  cur = qp.toString() ? Math.min(i, 3) : 0;
  render();
})();
