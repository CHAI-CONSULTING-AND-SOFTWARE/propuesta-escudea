(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$;
  var grid = $('[data-vx-grid]'), q = $('[data-vx-q]'), fbox = $('[data-vx-f]'), cnt = $('[data-vx-count]'), f = U.qp.get('etapa') || 'todas';
  $('[data-vx-note]').textContent = E.VAX_NOTE;
  var F = [{ k: 'todas', n: 'Todas', ico: 'heart' }].concat(E.ETAPAS);
  fbox.innerHTML = F.map(function (s) { return '<button type="button" class="chip" aria-pressed="' + (s.k === f) + '" data-k="' + s.k + '">' + U.ico(s.ico) + s.n + '</button>'; }).join('');
  if (U.qp.get('q')) q.value = U.qp.get('q');
  function render() {
    var t = U.norm(q.value);
    var list = E.VAX.filter(function (v) {
      var okF = f === 'todas' || v.e.indexOf(f) > -1;
      var okT = !t || U.norm(v.n + ' ' + v.b.join(' ') + ' ' + v.p).indexOf(t) > -1;
      return okF && okT;
    });
    cnt.textContent = list.length === 1 ? '1 vacuna' : list.length + ' vacunas';
    if (!list.length) {
      grid.innerHTML = '<div class="card empty" style="grid-column:1/-1"><img src="' + U.D + 'img/estela/estela.svg" alt="" width="840" height="906" style="width:120px"><h2 style="font-size:24px">No encontramos esa vacuna</h2><p style="margin:8px 0 16px;color:var(--ink-2)">Revisa cómo la escribiste o pregúntale al equipo de Escudea.</p><a class="btn btn-lime btn-sm" target="_blank" rel="noopener" href="' + E.wa('Hola, quiero saber si tienen una vacuna.') + '">' + U.ico('whatsapp') + 'Preguntar por WhatsApp</a> <button type="button" class="btn btn-line btn-sm" data-clear>Ver todas</button></div>';
      return;
    }
    grid.innerHTML = list.map(function (v) {
      var who = v.e.map(function (k) { return E.ETAPAS.find(function (s) { return s.k === k; }).n; }).join(' · ');
      return '<article class="card vx-c"><h3>' + U.ico('syringe') + U.esc(v.n) + '</h3><div class="brands" aria-label="Marcas">' + v.b.map(function (b) { return '<span>' + U.esc(b) + '</span>'; }).join('') + '</div>' +
        '<p>' + U.esc(v.p) + '</p><p class="for">' + U.ico('users') + ' ' + U.esc(who) + '</p>' +
        '<div class="ac"><a class="btn btn-lime btn-sm" href="' + U.D + 'agendar/?vacuna=' + encodeURIComponent(v.n) + '">' + U.ico('calendar') + 'Agendar</a>' +
        '<a class="btn btn-line btn-sm" target="_blank" rel="noopener" href="' + E.wa('Hola, ¿cuál es el precio de la vacuna ' + v.n + '?') + '">Consultar precio</a></div></article>';
    }).join('');
  }
  fbox.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    f = b.dataset.k; $$('.chip', fbox).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render();
  });
  grid.addEventListener('click', function (e) { if (e.target.closest('[data-clear]')) { q.value = ''; f = 'todas'; $$('.chip', fbox).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.k === 'todas'); }); render(); q.focus(); } });
  q.addEventListener('input', render);
  render();
})();
