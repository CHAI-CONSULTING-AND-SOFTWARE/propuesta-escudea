(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var list = $('[data-vx-list]'), det = $('[data-vx-detail]'), q = $('[data-vx-q]'), fbox = $('[data-vx-f]'), cnt = $('[data-vx-count]');
  var f = U.qp.get('etapa') || 'todas', cur = null, mq = matchMedia('(max-width: 900px)');
  $('[data-vx-note]').textContent = E.VAX_NOTE;
  var F = [{ k: 'todas', n: 'Todas', ico: 'heart' }].concat(E.ETAPAS);
  fbox.innerHTML = F.map(function (s) { return '<button type="button" class="chip" aria-pressed="' + (s.k === f) + '" data-k="' + s.k + '">' + U.ico(s.ico) + s.n + '</button>'; }).join('');
  if (U.qp.get('q')) q.value = U.qp.get('q');
  var who = function (v) { return v.e.map(function (k) { return E.ETAPAS.find(function (s) { return s.k === k; }).n; }).join(' · '); };
  function body(v) {
    return '<p class="vxe-p">' + esc(v.p) + '</p><p class="vxe-k">Marcas que aplicamos</p><div class="brands">' + v.b.map(function (b) { return '<span>' + esc(b) + '</span>'; }).join('') + '</div>' +
      '<p class="vxe-k">Para</p><p class="vxe-for">' + esc(who(v)) + '</p>' +
      '<div class="ac"><a class="btn btn-lime btn-sm" href="' + U.D + 'agendar/?vacuna=' + encodeURIComponent(v.n) + '">' + U.ico('calendar') + 'Agendar</a><a class="btn btn-line btn-sm" target="_blank" rel="noopener" href="' + E.wa('Hola, ¿cuál es el precio de la vacuna ' + v.n + '?') + '">' + U.ico('whatsapp') + 'Consultar precio</a></div>' +
      '<p class="note">' + U.ico('info') + 'El personal médico confirma si esta vacuna te corresponde.</p>';
  }
  function filtered() {
    var t = U.norm(q.value);
    return E.VAX.filter(function (v) { return (f === 'todas' || v.e.indexOf(f) > -1) && (!t || U.norm(v.n + ' ' + v.b.join(' ') + ' ' + v.p).indexOf(t) > -1); });
  }
  function render() {
    var l = filtered();
    cnt.textContent = l.length === 1 ? '1 vacuna encontrada' : l.length + ' vacunas encontradas';
    if (!l.length) {
      list.innerHTML = ''; det.hidden = false;
      det.innerHTML = '<div class="empty"><img src="' + U.D + 'img/estela/corazon.webp" alt="" width="309" height="479" style="width:90px"><h2 style="font-size:22px">No encontramos esa vacuna</h2><p style="margin:8px 0 16px;color:var(--ink-2)">Revisa cómo la escribiste o pregúntale al equipo de Escudea.</p><button type="button" class="btn btn-line btn-sm" data-clear>Ver todas</button></div>';
      return;
    }
    var acc = mq.matches;
    if (!acc && (!cur || l.indexOf(cur) < 0)) cur = l[0];
    list.innerHTML = l.map(function (v, i) {
      var on = v === cur;
      return '<li><button type="button" class="vxe-i" ' + (acc ? 'aria-expanded="' + on + '" aria-controls="vxd' + i + '"' : 'aria-pressed="' + on + '"') + ' data-i="' + E.VAX.indexOf(v) + '"><span><b>' + esc(v.n) + '</b><small>' + esc(v.b.join(', ')) + '</small></span>' + U.ico(acc ? 'chev-down' : 'chev-right') + '</button>' +
        (acc ? '<div class="vxe-dd" id="vxd' + i + '"' + (on ? '' : ' hidden') + '>' + body(v) + '</div>' : '') + '</li>';
    }).join('');
    det.hidden = acc;
    if (!acc) det.innerHTML = '<h2>' + U.ico('syringe') + esc(cur.n) + '</h2>' + body(cur);
  }
  list.addEventListener('click', function (e) {
    var b = e.target.closest('[data-i]'); if (!b) return;
    var v = E.VAX[+b.dataset.i], idx = b.dataset.i;
    if (mq.matches) cur = (cur === v && b.getAttribute('aria-expanded') === 'true') ? null : v; else cur = v;
    render();
    var nb = $('[data-i="' + idx + '"]', list); if (nb) nb.focus();
    if (!mq.matches) { det.classList.remove('pop'); void det.offsetWidth; det.classList.add('pop'); }
  });
  fbox.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    f = b.dataset.k; $$('.chip', fbox).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); cur = null; render();
  });
  det.addEventListener('click', function (e) { if (e.target.closest('[data-clear]')) { q.value = ''; f = 'todas'; $$('.chip', fbox).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.k === 'todas'); }); render(); q.focus(); } });
  q.addEventListener('input', function () { cur = null; render(); });
  if (mq.addEventListener) mq.addEventListener('change', render); else mq.addListener(render);
  render();
})();
