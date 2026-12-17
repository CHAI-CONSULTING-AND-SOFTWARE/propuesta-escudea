(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var L = $('[data-bl]'), D = $('[data-bd]'), Z = $('[data-bz]'), zona = 'todas';
  var cur = E.BR.find(function (b) { return b.k === U.qp.get('s'); }) || E.BR[0];
  var zonas = ['todas', 'Distrito Nacional', 'Santo Domingo Oeste', 'Santo Domingo Este'];
  Z.innerHTML = zonas.map(function (z) { return '<button type="button" class="chip" aria-pressed="' + (z === zona) + '" data-z="' + z + '">' + U.ico('pin') + (z === 'todas' ? 'Todas las zonas' : z) + '</button>'; }).join('');
  function list() {
    var bs = E.BR.filter(function (b) { return zona === 'todas' || b.z === zona; });
    L.innerHTML = bs.map(function (b) {
      return '<li><button type="button" aria-pressed="' + (b === cur) + '" data-k="' + b.k + '"><img src="' + U.img(b.img) + '" alt="" width="56" height="56" loading="lazy"><span><b>' + esc(b.n) + '</b><small>' + esc(b.z) + '</small></span>' + U.ico('chev-right') + '</button></li>';
    }).join('');
    if (bs.indexOf(cur) < 0) { cur = bs[0]; show(); list(); }
  }
  function show() {
    var b = cur;
    D.innerHTML = '<div class="ph"><img src="' + U.img(b.img) + '" alt="Fachada de la sucursal Escudea ' + esc(b.n) + '" width="401" height="386"><span class="pill">' + U.ico('pin') + esc(b.z) + '</span></div>' +
      '<div class="bd"><div><h2>Escudea ' + esc(b.n) + '</h2><p class="addr">' + U.ico('pin') + '<span>' + esc(b.a) + '</span></p>' +
      '<div class="ac"><a class="btn btn-lime" href="' + U.D + 'agendar/?sucursal=' + b.k + '">' + U.ico('calendar') + 'Agendar aquí</a><a class="btn btn-line" target="_blank" rel="noopener" href="' + esc(b.m) + '">' + U.ico('external') + 'Cómo llegar</a></div>' +
      (b.check ? '<p class="note" style="margin-top:16px">' + U.ico('alert') + esc(b.check) + '</p>' : '') + '</div>' +
      '<div><ul class="hrs" aria-label="Horario">' + E.HOURS.map(function (h) { return '<li><b>' + h[0] + '</b><span>' + h[1] + '</span></li>'; }).join('') + '</ul><p class="note" style="margin-top:10px">' + U.ico('info') + esc(E.HOURS_NOTE) + '</p>' +
      '<a class="btn btn-ghost btn-sm" style="margin-top:8px;padding-left:0" target="_blank" rel="noopener" href="' + E.wa('Hola, quiero información de la sucursal ' + b.n + '.') + '">' + U.ico('whatsapp') + 'Escribir a esta sucursal</a></div></div>';
    D.classList.remove('pop'); void D.offsetWidth; D.classList.add('pop');
  }
  L.addEventListener('click', function (e) {
    var bt = e.target.closest('[data-k]'); if (!bt) return;
    cur = E.BR.find(function (b) { return b.k === bt.dataset.k; });
    $$('[data-k]', L).forEach(function (x) { x.setAttribute('aria-pressed', x === bt); }); show();
    if (matchMedia('(max-width:760px)').matches) D.scrollIntoView({ behavior: U.reduce ? 'auto' : 'smooth', block: 'start' });
  });
  Z.addEventListener('click', function (e) {
    var c = e.target.closest('[data-z]'); if (!c) return;
    zona = c.dataset.z; $$('[data-z]', Z).forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); list();
  });
  list(); show();
})();
