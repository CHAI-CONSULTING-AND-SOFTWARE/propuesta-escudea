(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var nm = $('#vn'), en = $('#ve'), stars = Math.max(1, Math.min(5, +U.qp.get('e') || 5)), vs = $('[data-vs]'), vk = $('[data-vk]'), vd = $('[data-vd]');
  var picked = (U.qp.get('st') || 'estrella,corazon').split(',').filter(function (k) { return E.STICKERS.some(function (s) { return s.k === k; }); }).slice(0, 3);
  if (U.qp.has('n')) nm.value = U.qp.get('n').slice(0, 28);
  var bsel = U.Sel($('[data-vb]'), E.BR.map(function (b) { return { v: b.k, t: b.n, s: b.z }; }), { label: 'vb-l', onChange: draw });
  bsel.set(E.BR.some(function (b) { return b.k === U.qp.get('s'); }) ? U.qp.get('s') : 'piantini', true);
  var d = new Date(); vd.value = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  vs.innerHTML = [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" role="radio" aria-checked="' + (i === stars) + '" aria-label="' + i + (i > 1 ? ' estrellas' : ' estrella') + '" data-n="' + i + '">' + U.ico('star') + '</button>'; }).join('');
  vk.innerHTML = E.STICKERS.map(function (s) { return '<button type="button" class="stk" aria-pressed="false" data-k="' + s.k + '" style="--c:' + s.c + '" aria-label="' + esc(s.n) + '">' + U.ico(s.ico) + '</button>'; }).join('');
  function sticker(s) { return '<span class="stk on" style="--c:' + s.c + '" title="' + esc(s.n) + '">' + U.ico(s.ico) + '</span>'; }
  function vals() {
    var dt = vd.value ? new Date(vd.value + 'T12:00:00') : null;
    return { n: nm.value.trim() || 'Nombre', d: dt ? dt.toLocaleDateString('es-DO', { day: 'numeric', month: 'long', year: 'numeric' }) : '', b: bsel.text() ? 'Escudea ' + bsel.text() : '', e: en.value.trim() };
  }
  function draw() {
    var v = vals();
    $('[data-cn]').textContent = v.n;
    $$('button', vs).forEach(function (b) { var n = +b.dataset.n; b.classList.toggle('on', n <= stars); b.setAttribute('aria-checked', n === stars); b.tabIndex = n === stars ? 0 : -1; });
    $$('button', vk).forEach(function (b) { b.setAttribute('aria-pressed', picked.indexOf(b.dataset.k) > -1); });
    $('[data-cs]').innerHTML = new Array(stars + 1).join(U.ico('star'));
    $('[data-ck]').innerHTML = picked.map(function (k) { return sticker(E.STICKERS.find(function (s) { return s.k === k; })); }).join('');
    $('[data-cd]').textContent = v.d; $('[data-cb]').textContent = v.b; $('[data-ce]').textContent = v.e;
    $('[data-cert]').setAttribute('aria-label', 'Certificado de valentía para ' + v.n + ', ' + stars + ' estrellas, ' + v.b + ', ' + v.d + '. Reconocimiento simbólico, no es un certificado médico.');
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
  function celebrate() {
    if (U.reduce) return;
    var w = $('.cert-w'), box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    var col = ['#C2E76B', '#5D9FCB', '#F2B705', '#F2789A', '#8ECFCB'];
    for (var i = 0; i < 36; i++) { var p = document.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = col[i % 5]; p.style.animationDelay = (Math.random() * .4) + 's'; box.appendChild(p); }
    w.appendChild(box); setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 2200);
  }
  /* imagen descargable dibujada en canvas */
  function load(src) { return new Promise(function (res, rej) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = rej; i.src = src; }); }
  function star(x, c, cx, cy, r) { x.beginPath(); for (var i = 0; i < 10; i++) { var a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; x.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); } x.closePath(); x.fillStyle = c; x.fill(); }
  function wrap(x, t, cx, y, max, lh) { var w = t.split(' '), line = ''; w.forEach(function (word) { var tst = line ? line + ' ' + word : word; if (x.measureText(tst).width > max && line) { x.fillText(line, cx, y); line = word; y += lh; } else line = tst; }); x.fillText(line, cx, y); return y; }
  function png() {
    var v = vals(), W = 1200, H = 1560, c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
    return Promise.all([load(U.D + 'img/escudea-logo.webp'), load(U.D + 'img/estela/estrella.webp'), load(U.D + 'img/deco/insignia.webp')]).then(function (im) {
      x.fillStyle = '#FCF6EE'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#DDF2A8'; x.beginPath(); x.moveTo(0, H - 150); x.bezierCurveTo(300, H - 230, 700, H - 110, W, H - 190); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      x.fillStyle = '#BFE070'; x.beginPath(); x.moveTo(0, H - 90); x.bezierCurveTo(400, H - 150, 800, H - 60, W, H - 120); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      x.drawImage(im[0], W / 2 - 230, 70, 460, 103);
      x.drawImage(im[2], W - 270, 170, 190, 223);
      x.fillStyle = '#E3F2FF'; x.beginPath(); x.roundRect ? x.roundRect(170, 230, 860, 230, 115) : x.rect(170, 230, 860, 230); x.fill();
      x.textAlign = 'center'; x.fillStyle = '#1E63A6'; x.font = '900 70px Nunito, sans-serif'; x.fillText('Certificado de', W / 2, 330); x.font = '900 104px Nunito, sans-serif'; x.fillText('valentía', W / 2, 432);
      x.fillStyle = '#14344B'; x.font = '800 32px Nunito, sans-serif'; x.fillText('Estela Manitos de Seda y el equipo de Escudea reconocen a:', W / 2, 540);
      x.fillStyle = '#C2E76B'; x.beginPath(); x.roundRect ? x.roundRect(140, 580, 920, 140, 40) : x.rect(140, 580, 920, 140); x.fill();
      x.fillStyle = '#14344B'; x.font = '900 76px Nunito, sans-serif'; x.fillText(v.n, W / 2, 675, 860);
      x.drawImage(im[1], 150, 760, 240, 372);
      x.textAlign = 'left'; x.fillStyle = '#1E63A6'; x.font = '800 40px Nunito, sans-serif'; var y = wrap(x, 'Por su valentía durante su visita de vacunación.', 520, 850, 580, 52);
      x.fillStyle = '#4FA9A5'; x.font = '800 32px Nunito, sans-serif'; x.fillText('Cada pequeño paso merece celebrarse.', 520, y + 60);
      for (var i = 0; i < stars; i++) star(x, '#F2B705', 545 + i * 66, y + 135, 28);
      picked.forEach(function (k, j) { var s = E.STICKERS.find(function (z) { return z.k === k; }); x.fillStyle = s.c; x.beginPath(); x.arc(550 + j * 86, y + 225, 34, 0, Math.PI * 2); x.fill(); star(x, '#fff', 550 + j * 86, y + 225, 16); });
      [['Fecha', v.d], ['Sucursal', v.b], ['Enfermera', v.e]].forEach(function (f, j) {
        var cx = 220 + j * 380; x.strokeStyle = '#B8D7EF'; x.lineWidth = 3; x.fillStyle = '#fff'; x.beginPath(); x.roundRect ? x.roundRect(cx - 170, 1215, 340, 76, 38) : x.rect(cx - 170, 1215, 340, 76); x.fill(); x.stroke();
        x.textAlign = 'center'; x.fillStyle = '#14344B'; x.font = '700 26px Lato, sans-serif'; x.fillText(f[1], cx, 1262, 320); x.fillStyle = '#1E63A6'; x.font = '400 24px Lato, sans-serif'; x.fillText(f[0], cx, 1325);
      });
      x.fillStyle = '#3E5568'; x.font = '400 22px Lato, sans-serif'; x.fillText('Reconocimiento simbólico · no es un certificado médico oficial · Demostración', W / 2, H - 30);
      return new Promise(function (res) { c.toBlob(res, 'image/png'); });
    });
  }
  $('[data-vf]').addEventListener('submit', function (e) { e.preventDefault(); if (ok()) { celebrate(); setTimeout(function () { window.print(); }, U.reduce ? 0 : 500); } });
  $('[data-png]').addEventListener('click', function () {
    if (!ok()) return;
    png().then(function (blob) {
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'certificado-valentia-' + (U.norm(nm.value).replace(/[^a-z0-9]+/g, '-') || 'escudea') + '.png';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 500);
      celebrate(); U.toast('Imagen de muestra descargada.');
    }).catch(function () { U.toast('No pudimos crear la imagen. Usa «Imprimir» y guarda como PDF.'); });
  });
  draw();
})();
