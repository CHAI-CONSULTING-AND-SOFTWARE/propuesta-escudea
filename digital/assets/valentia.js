(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$;
  var nm = $('#vn'), stars = 5, vs = $('[data-vs]'), vd = $('[data-vd]');
  if (U.qp.get('n')) nm.value = U.qp.get('n').slice(0, 28);
  var bsel = U.Sel($('[data-vb]'), E.BR.map(function (b) { return { v: b.k, t: b.n, s: b.z }; }), { label: 'vb-l', onChange: draw });
  bsel.set('piantini', true);
  var d = new Date(); vd.value = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  vs.innerHTML = [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" role="radio" aria-checked="' + (i === stars) + '" aria-label="' + i + (i > 1 ? ' estrellas' : ' estrella') + '" data-n="' + i + '">' + U.ico('star') + '</button>'; }).join('');
  function draw() {
    var v = nm.value.trim();
    $('[data-cn]').textContent = v || 'Nombre';
    $$('button', vs).forEach(function (b) { var n = +b.dataset.n; b.classList.toggle('on', n <= stars); b.setAttribute('aria-checked', n === stars); b.tabIndex = n === stars ? 0 : -1; });
    $('[data-cs]').innerHTML = new Array(stars + 1).join(U.ico('star'));
    $('[data-cs]').setAttribute('aria-label', stars + ' estrellas de valentía');
    var dt = vd.value ? new Date(vd.value + 'T12:00:00') : null;
    $('[data-cd]').textContent = dt ? dt.toLocaleDateString('es-DO', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    $('[data-cb]').textContent = bsel.text() ? 'Escudea ' + bsel.text() : '';
  }
  vs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { stars = +b.dataset.n; draw(); } });
  vs.addEventListener('keydown', function (e) {
    var k = e.key; if (k !== 'ArrowRight' && k !== 'ArrowLeft' && k !== 'ArrowUp' && k !== 'ArrowDown') return;
    e.preventDefault(); stars = Math.max(1, Math.min(5, stars + (k === 'ArrowRight' || k === 'ArrowUp' ? 1 : -1))); draw(); $('[data-n="' + stars + '"]', vs).focus();
  });
  nm.addEventListener('input', function () { $('[data-ve]').textContent = ''; nm.removeAttribute('aria-invalid'); draw(); });
  vd.addEventListener('change', draw);
  $('[data-vf]').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!nm.value.trim()) { $('[data-ve]').textContent = 'Escribe un nombre para el certificado.'; nm.setAttribute('aria-invalid', 'true'); nm.focus(); return; }
    window.print();
  });
  draw();
})();
