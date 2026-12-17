(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var nm = $('#vn'), en = $('#ve'), stars = 5, vs = $('[data-vs]'), vk = $('[data-vk]'), vd = $('[data-vd]');
  var picked = (U.qp.get('st') || 'estrella,corazon').split(',').filter(function (k) { return E.STICKERS.some(function (s) { return s.k === k; }); }).slice(0, 3);
  if (U.qp.get('n')) nm.value = U.qp.get('n').slice(0, 28);
  var bsel = U.Sel($('[data-vb]'), E.BR.map(function (b) { return { v: b.k, t: b.n, s: b.z }; }), { label: 'vb-l', onChange: draw });
  bsel.set(E.BR.some(function (b) { return b.k === U.qp.get('s'); }) ? U.qp.get('s') : 'piantini', true);
  var d = new Date(); vd.value = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  vs.innerHTML = [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" role="radio" aria-checked="' + (i === stars) + '" aria-label="' + i + (i > 1 ? ' estrellas' : ' estrella') + '" data-n="' + i + '">' + U.ico('star') + '</button>'; }).join('');
  vk.innerHTML = E.STICKERS.map(function (s) { return '<button type="button" class="stk" aria-pressed="false" data-k="' + s.k + '" style="--c:' + s.c + '" aria-label="' + esc(s.n) + '">' + U.ico(s.ico) + '</button>'; }).join('');
  function sticker(s) { return '<span class="stk on" style="--c:' + s.c + '" title="' + esc(s.n) + '">' + U.ico(s.ico) + '</span>'; }
  function draw() {
    var v = nm.value.trim();
    $('[data-cn]').textContent = v || 'Nombre';
    $$('button', vs).forEach(function (b) { var n = +b.dataset.n; b.classList.toggle('on', n <= stars); b.setAttribute('aria-checked', n === stars); b.tabIndex = n === stars ? 0 : -1; });
    $$('button', vk).forEach(function (b) { b.setAttribute('aria-pressed', picked.indexOf(b.dataset.k) > -1); });
    $('[data-cs]').innerHTML = new Array(stars + 1).join(U.ico('star'));
    $('[data-cs]').setAttribute('aria-label', stars + ' estrellas');
    $('[data-ck]').innerHTML = picked.map(function (k) { return sticker(E.STICKERS.find(function (s) { return s.k === k; })); }).join('');
    var dt = vd.value ? new Date(vd.value + 'T12:00:00') : null;
    $('[data-cd]').textContent = dt ? dt.toLocaleDateString('es-DO', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    $('[data-cb]').textContent = bsel.text() ? 'Escudea ' + bsel.text() : '';
    $('[data-ce]').textContent = en.value.trim();
  }
  vs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { stars = +b.dataset.n; draw(); } });
  vs.addEventListener('keydown', function (e) {
    var k = e.key; if (k !== 'ArrowRight' && k !== 'ArrowLeft' && k !== 'ArrowUp' && k !== 'ArrowDown') return;
    e.preventDefault(); stars = Math.max(1, Math.min(5, stars + (k === 'ArrowRight' || k === 'ArrowUp' ? 1 : -1))); draw(); $('[data-n="' + stars + '"]', vs).focus();
  });
  vk.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]'); if (!b) return;
    var i = picked.indexOf(b.dataset.k);
    if (i > -1) picked.splice(i, 1); else if (picked.length < 3) picked.push(b.dataset.k); else U.toast('Puedes elegir hasta 3 stickers.');
    draw();
  });
  nm.addEventListener('input', function () { $('[data-ve]').textContent = ''; nm.removeAttribute('aria-invalid'); draw(); });
  en.addEventListener('input', draw); vd.addEventListener('change', draw);
  function ok() { if (!nm.value.trim()) { $('[data-ve]').textContent = 'Escribe un nombre para el certificado.'; nm.setAttribute('aria-invalid', 'true'); nm.focus(); return false; } return true; }
  $('[data-vf]').addEventListener('submit', function (e) { e.preventDefault(); if (ok()) window.print(); });
  $('[data-pdf]').addEventListener('click', function () { if (!ok()) return; U.toast('En la ventana de impresión elige «Guardar como PDF».'); setTimeout(function () { window.print(); }, 700); });
  draw();
})();
