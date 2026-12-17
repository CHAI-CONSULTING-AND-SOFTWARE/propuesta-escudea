(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var g = $('[data-ag]'), q = $('[data-aq]'), out = $('[data-aout]'), sel = U.qp.get('ars');
  function render() {
    var t = U.norm(q.value).replace(/\bars\b|seguros?|salud/g, '').trim();
    var list = E.ARS.filter(function (a) { return !t || U.norm(a.n).indexOf(t) > -1; });
    g.innerHTML = list.map(function (a) {
      return '<button type="button" class="ars-b" aria-pressed="' + (sel === a.n) + '" data-n="' + esc(a.n) + '"><img src="' + U.img('assets/ars/' + a.img) + '" alt="' + esc(a.n) + '" width="150" height="110"></button>';
    }).join('') || '<div class="empty" style="grid-column:1/-1"><img src="' + U.D + 'img/estela/corazon.webp" alt="" width="309" height="479" style="width:90px"><h2 style="font-size:22px">No encontramos esa aseguradora</h2><p style="margin:8px 0 14px;color:var(--ink-2)">Puede que la conozcamos con otro nombre. Pregúntale al equipo de Escudea.</p><a class="btn btn-lime btn-sm" target="_blank" rel="noopener" href="' + E.wa('Hola, ¿trabajan con mi ARS?') + '">' + U.ico('whatsapp') + 'Preguntar por WhatsApp</a></div>';
  }
  function show() {
    var a = E.ARS.find(function (x) { return x.n === sel; });
    if (!a) { out.innerHTML = '<p class="note">' + U.ico('info') + esc(E.ARS_NOTE) + '</p>'; return; }
    out.innerHTML = '<div class="card ars-sel" style="box-shadow:none;background:var(--bg-blue)"><img src="' + U.img('assets/ars/' + a.img) + '" alt="" width="150" height="110">' +
      '<div class="pending" style="background:#fff">' + U.ico('clock') + '<div><b>' + esc(a.n) + ': cobertura pendiente de validación</b><span>' + esc(E.ARS_NOTE) + '</span></div></div>' +
      '<a class="btn btn-lime" href="' + U.D + 'agendar/?ars=' + encodeURIComponent(a.n) + '">' + U.ico('calendar') + 'Agendar con ' + esc(a.n) + '</a></div>';
  }
  g.addEventListener('click', function (e) {
    var b = e.target.closest('.ars-b'); if (!b) return;
    sel = sel === b.dataset.n ? null : b.dataset.n;
    $$('.ars-b', g).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.n === sel); }); show();
  });
  q.addEventListener('input', function () {
    render();
    var bs = $$('.ars-b', g);
    if (bs.length === 1 && q.value.trim().length > 2) { sel = bs[0].dataset.n; bs[0].setAttribute('aria-pressed', 'true'); show(); }
  });
  render(); show();
})();
