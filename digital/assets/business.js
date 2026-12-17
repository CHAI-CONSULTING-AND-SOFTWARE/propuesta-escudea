(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$;
  var f = $('[data-bf]');
  var n = U.Sel($('[data-bf-n]'), [{ v: '1-25', t: '1 a 25' }, { v: '26-100', t: '26 a 100' }, { v: '101-300', t: '101 a 300' }, { v: '301-1000', t: '301 a 1,000' }, { v: '1000+', t: 'Más de 1,000' }], { label: 'bf-n-l', ph: 'Selecciona' });
  function err(id, m) { var i = $('#' + id), x = $('#' + id + '-x'); x.textContent = m || ''; if (i) { if (m) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); } return !m; }
  $$('input.inp', f).forEach(function (i) { i.addEventListener('input', function () { err(i.id, ''); }); });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true, first = null;
    [['bf-e', 'Escribe el nombre de la empresa.'], ['bf-c', 'Escribe el nombre de contacto.']].forEach(function (p) { var v = $('#' + p[0]).value.trim(); if (!err(p[0], v.length < 2 ? p[1] : '')) { ok = false; first = first || $('#' + p[0]); } });
    var m = $('#bf-m').value.trim();
    if (!err('bf-m', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m) ? '' : 'Escribe un correo válido, por ejemplo nombre@empresa.com.')) { ok = false; first = first || $('#bf-m'); }
    if (!n.get()) { $('#bf-n-x').textContent = 'Elige la cantidad de colaboradores.'; ok = false; if (!first) { n.invalid(); first = n.btn; } } else $('#bf-n-x').textContent = '';
    if (!ok) { if (first) first.focus(); return; }
    var srv = $$('input[name="srv"]:checked', f).map(function (c) { return c.value; });
    var msg = 'Hola, quiero una propuesta de Escudea Business.\nEmpresa: ' + $('#bf-e').value.trim() + '\nColaboradores: ' + n.text() + (srv.length ? '\nInterés: ' + srv.join(', ') : '');
    var box = $('[data-bf-ok]');
    box.hidden = false;
    box.innerHTML = U.ico('check-circle') + '<div><b style="font-family:var(--f-t);font-size:18px">Solicitud lista (demostración)</b><p style="margin:6px 0 12px">En producción esta solicitud llegaría al equipo comercial de Escudea. Hoy no se envió ni se guardó nada. Si quieres, puedes escribirle a Escudea por WhatsApp con un resumen sin datos personales.</p><a class="btn btn-lime btn-sm" target="_blank" rel="noopener" href="' + E.wa(msg) + '">' + U.ico('whatsapp') + 'Abrir WhatsApp de Escudea</a></div>';
    box.focus();
  });
})();
