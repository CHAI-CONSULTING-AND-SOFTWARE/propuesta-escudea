(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$;

  /* etapas */
  var tl = $('[data-st-tabs]'), panel = $('[data-st-panel]');
  $('[data-etapa-note]').textContent = E.ETAPA_NOTE;
  tl.innerHTML = E.ETAPAS.map(function (s, i) {
    return '<button type="button" class="st-tab" role="tab" id="st-' + s.k + '" aria-controls="st-panel" aria-selected="' + (!i) + '" tabindex="' + (i ? -1 : 0) + '">' + U.ico(s.ico) + s.n + '</button>';
  }).join('');
  var tabs = $$('[role="tab"]', tl), imgEl = $('[data-st-img]');
  function show(i, focus) {
    var s = E.ETAPAS[i];
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 'st-' + s.k);
    if (focus) tabs[i].focus();
    var ph = imgEl.parentNode, nu = new Image();
    nu.alt = s.alt; nu.width = 683; nu.height = 1024; nu.className = 'st-in';
    nu.onload = function () {
      ph.appendChild(nu);
      requestAnimationFrame(function () { nu.classList.add('on'); });
      setTimeout(function () { var old = imgEl; imgEl = nu; nu.classList.remove('st-in', 'on'); if (old !== nu) ph.removeChild(old); }, U.reduce ? 0 : 560);
    };
    nu.src = U.img(s.img);
    $('[data-st-n]').textContent = s.n;
    $('[data-st-a]').textContent = s.a;
    $('[data-st-lead]').textContent = s.lead;
    $('[data-st-v]').innerHTML = s.v.map(function (v) { return '<span class="pill lime">' + U.esc(v) + '</span>'; }).join('');
    $('[data-st-pts]').innerHTML = s.pts.map(function (p) { return '<li>' + U.ico('check') + U.esc(p) + '</li>'; }).join('');
    $('[data-st-go]').href = U.D + 'agendar/?para=' + s.k;
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
    if (para) { para.set(s.k, true); vac.items(vacItems(s.k)); }
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(i); });
    t.addEventListener('keydown', function (e) {
      var j = -1, n = tabs.length;
      if (e.key === 'ArrowRight') j = (i + 1) % n; if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
      if (e.key === 'Home') j = 0; if (e.key === 'End') j = n - 1;
      if (j > -1) { e.preventDefault(); show(j, true); }
    });
  });

  /* agenda en un minuto */
  var vacItems = function (k) {
    var list = E.VAX.filter(function (v) { return !k || v.e.indexOf(k) > -1; }).map(function (v) { return { v: v.n, t: v.n, s: v.b.join(', ') }; });
    list.push({ v: 'asesoria', t: 'No sé, quiero asesoría', s: 'El personal de salud te orienta' });
    return list;
  };
  var vac = U.Sel($('[data-q-vac]'), vacItems(null), { label: 'q-l2' });
  var para = U.Sel($('[data-q-para]'), E.ETAPAS.map(function (s) { return { v: s.k, t: s.n, s: s.a }; }), { label: 'q-l1', onChange: function (it) { vac.items(vacItems(it.v)); } });
  var donde = U.Sel($('[data-q-donde]'), [{ v: 'domicilio', t: 'A domicilio', s: 'Vamos a tu casa' }].concat(E.BR.map(function (b) { return { v: b.k, t: b.n, s: b.z }; })), { label: 'q-l3' });
  $('[data-quick]').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!para.get()) return para.invalid();
    var s = E.ETAPAS.find(function (x) { return x.k === para.get(); });
    var v = vac.get(), d = donde.get();
    var msg = 'Hola, quiero agendar una cita de vacunación para ' + s.msg + '.' +
      (v ? (v === 'asesoria' ? '\nQuisiera asesoría sobre qué vacuna corresponde.' : '\nVacuna: ' + v) : '') +
      (d ? '\nDónde: ' + (d === 'domicilio' ? 'a domicilio' : 'sucursal ' + donde.text()) : '');
    window.open(E.wa(msg), '_blank', 'noopener');
  });
  show(0);

  if ($('[data-ars-l]')) (function () {
  /* aseguradoras */
  var al = $('[data-ars-l]'), msg = $('[data-ars-msg]'), q = $('[data-ars-q]');
  function renderArs() {
    var t = U.norm(q.value), list = E.ARS.filter(function (a) { return !t || U.norm(a.n).indexOf(t) > -1; });
    var max = t ? 13 : 6, more = t ? 0 : E.ARS.length - max;
    al.innerHTML = list.slice(0, max).map(function (a) {
      return '<button type="button" class="ars-b" aria-pressed="false" data-n="' + U.esc(a.n) + '"><img src="' + U.img('assets/ars/' + a.img) + '" alt="' + U.esc(a.n) + '" width="150" height="110" loading="lazy"></button>';
    }).join('') + (more > 0 ? '<a class="ars-more" href="' + U.D + 'aseguradoras/">Ver las ' + E.ARS.length + ' aseguradoras</a>' : '');
    if (!list.length) al.innerHTML = '<a class="ars-more" style="grid-column:span 3" href="' + E.wa('Hola, ¿trabajan con mi ARS?') + '" target="_blank" rel="noopener">¿No está tu ARS? Pregúntanos</a>';
  }
  al.addEventListener('click', function (e) {
    var b = e.target.closest('.ars-b'); if (!b) return;
    $$('.ars-b', al).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    var n = b.dataset.n;
    msg.innerHTML = '<div class="pending">' + U.ico('clock') + '<div><b>' + U.esc(n) + ': cobertura pendiente de validación</b><span>' + U.esc(E.ARS_NOTE) + '</span><div style="margin-top:10px"><a class="btn btn-lime btn-xs" href="' + U.D + 'agendar/?ars=' + encodeURIComponent(n) + '">' + U.ico('calendar') + 'Agendar con ' + U.esc(n) + '</a></div></div></div>';
  });
  q.addEventListener('input', renderArs);
  renderArs();

  })();

  /* testimonios */
  var tr = $('[data-tst-track]'), dots = $('[data-tst-dots]');
  tr.innerHTML = E.TESTI.map(function (t) {
    return '<figure><img src="' + U.img(t.img) + '" alt="" width="180" height="180" loading="lazy"><div><blockquote>“' + U.esc(t.q) + '”</blockquote><figcaption><b>' + U.esc(t.n) + '</b><span>' + U.esc(t.s) + '</span></figcaption><div class="stars" role="img" aria-label="5 estrellas">' + new Array(6).join(U.ico('star')) + '</div></div></figure>';
  }).join('');
  var figs = $$('figure', tr);
  dots.innerHTML = figs.map(function (f, i) { return '<button type="button" aria-label="Ir al testimonio ' + (i + 1) + '"' + (i ? '' : ' aria-current="true"') + '></button>'; }).join('');
  var go = function (i) { i = Math.max(0, Math.min(figs.length - 1, i)); tr.scrollTo({ left: figs[i].offsetLeft - tr.offsetLeft, behavior: U.reduce ? 'auto' : 'smooth' }); };
  var cur = function () { var x = tr.scrollLeft, best = 0; figs.forEach(function (f, i) { if (Math.abs(f.offsetLeft - tr.offsetLeft - x) < Math.abs(figs[best].offsetLeft - tr.offsetLeft - x)) best = i; }); return best; };
  $$('button', dots).forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); });
  $('[data-tst-p]').addEventListener('click', function () { go(cur() - 1); });
  $('[data-tst-n]').addEventListener('click', function () { go(cur() + 1); });
  tr.addEventListener('scroll', function () { var c = cur(); $$('button', dots).forEach(function (b, i) { if (i === c) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }, { passive: true });

  if ($('[data-br-row]')) (function () {
  /* sucursales */
  $('[data-br-row]').innerHTML = E.BR.slice(0, 4).map(function (b, i) {
    return '<a class="br-c" href="' + U.D + 'sucursales/?s=' + b.k + '" data-rv="' + i + '"><img src="' + U.img(b.img) + '" alt="Fachada de Escudea ' + U.esc(b.n) + '" width="401" height="386" loading="lazy"><div class="tx">' + U.ico('pin') + '<span><b>' + U.esc(b.n) + '</b><small>' + U.esc(b.a.split(',')[0]) + '</small></span><span class="go">' + U.ico('chev-right') + '</span></div></a>';
  }).join('') + '<div class="br-more">' + U.ico('pin') + '<b>¿Buscas otra sucursal?</b><a class="btn btn-lime btn-sm" href="' + U.D + 'sucursales/">Explora las 8 sucursales' + U.ico('arrow-right') + '</a></div>';
  $$('[data-br-row] [data-rv]').forEach(function (el) { el.classList.add('is-in'); });
  })();
})();
