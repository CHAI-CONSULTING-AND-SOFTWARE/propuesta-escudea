(function () {
  var U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  $$('[data-ts]').forEach(function (ol) { ol.innerHTML = U.TOURS[ol.dataset.ts].steps.map(function (s) { return '<li>' + esc(s[0]) + '</li>'; }).join(''); });
  $$('[data-start]').forEach(function (b) { b.addEventListener('click', function () { U.startTour(b.dataset.start); }); });
})();
