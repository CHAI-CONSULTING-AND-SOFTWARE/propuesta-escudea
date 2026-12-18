/* Presentación: navegación por secciones con teclado y pantalla completa */
(function () {
  var U = UI, $ = U.$, $$ = U.$$;
  var secs = $$('.dk-s'), links = $$('[data-dk-nav] a'), prog = $('[data-dk-prog]'), cur = 0;
  function mark(i) {
    cur = i;
    links.forEach(function (a, j) { if (j === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    prog.style.width = ((i + 1) / secs.length * 100) + '%';
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) mark(secs.indexOf(e.target)); }); }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  }
  function go(i) { i = Math.max(0, Math.min(secs.length - 1, i)); secs[i].scrollIntoView({ behavior: U.reduce ? 'auto' : 'smooth', block: 'start' }); var h = secs[i].querySelector('h1, h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  document.addEventListener('keydown', function (e) {
    var t = e.target; if (t.closest && t.closest('input, textarea, select, [contenteditable]')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(cur + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(cur - 1); }
  });
  var fb = $('[data-dk-full]');
  fb.addEventListener('click', function () {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {});
    else if (document.exitFullscreen) document.exitFullscreen();
    go(0); U.toast('Usa las flechas ← → para pasar de sección.');
  });
  document.addEventListener('fullscreenchange', function () { $('span', fb).textContent = document.fullscreenElement ? 'Salir' : 'Presentar'; });
  mark(0);
})();
