// Desplegable propio: reemplaza a la vista el <select> del navegador,
// que sigue en el formulario (oculto) para que FormData lo lea.
(function () {
  var n = 0, open = null;
  var CHEV = '<svg class="dd-chev" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function closeAll() { if (open) open.close(false); }
  document.addEventListener('click', function (e) { if (open && !open.el.contains(e.target)) closeAll(); });

  function enhance(sel) {
    var id = 'dd' + (++n);
    var label = sel.closest('label');
    var txt = label && [].find.call(label.childNodes, function (c) { return c.nodeType === 3 && c.textContent.trim(); });
    var lab = document.createElement('span'); lab.id = id + '-l';
    if (txt) { lab.textContent = txt.textContent.trim(); txt.replaceWith(lab); }

    var el = document.createElement('div'); el.className = 'dd';
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'dd-btn'; btn.id = id + '-b';
    btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-labelledby', lab.id + ' ' + btn.id);
    var val = document.createElement('span'); val.className = 'dd-val';
    btn.appendChild(val); btn.insertAdjacentHTML('beforeend', CHEV);
    var list = document.createElement('ul'); list.className = 'dd-list'; list.id = id + '-o';
    list.setAttribute('role', 'listbox'); list.setAttribute('aria-labelledby', lab.id); list.tabIndex = -1; list.hidden = true;
    btn.setAttribute('aria-controls', list.id);

    var items = [].map.call(sel.options, function (o, i) {
      var li = document.createElement('li'); li.setAttribute('role', 'option'); li.id = id + '-' + i;
      li.textContent = o.textContent;
      li.addEventListener('mousemove', function () { focus(i); });
      li.addEventListener('click', function () { choose(i); });
      list.appendChild(li); return li;
    });
    var cur = sel.selectedIndex;

    function sync() {
      val.textContent = sel.options[sel.selectedIndex].textContent;
      items.forEach(function (li, i) { li.setAttribute('aria-selected', i === sel.selectedIndex ? 'true' : 'false'); });
    }
    function focus(i) {
      cur = Math.max(0, Math.min(items.length - 1, i));
      items.forEach(function (li, k) { li.classList.toggle('on', k === cur); });
      list.setAttribute('aria-activedescendant', items[cur].id);
      var li = items[cur];
      if (li.offsetTop < list.scrollTop) list.scrollTop = li.offsetTop - 6;
      else if (li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = li.offsetTop + li.offsetHeight - list.clientHeight + 6;
    }
    function show() {
      closeAll(); open = api;
      list.hidden = false; btn.setAttribute('aria-expanded', 'true'); el.classList.add('is-open');
      // abre hacia arriba si no cabe abajo
      var r = btn.getBoundingClientRect();
      el.classList.toggle('up', window.innerHeight - r.bottom < 300 && r.top > 300);
      focus(sel.selectedIndex); list.focus();
    }
    function close(back) {
      list.hidden = true; btn.setAttribute('aria-expanded', 'false'); el.classList.remove('is-open');
      if (open === api) open = null;
      if (back) btn.focus();
    }
    function choose(i) {
      sel.selectedIndex = i; sync();
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      close(true);
    }

    btn.addEventListener('click', function (e) { e.preventDefault(); list.hidden ? show() : close(true); });
    btn.addEventListener('keydown', function (e) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].indexOf(e.key) > -1) { e.preventDefault(); show(); }
    });
    list.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowDown') { e.preventDefault(); focus(cur + 1); }
      else if (k === 'ArrowUp') { e.preventDefault(); focus(cur - 1); }
      else if (k === 'Home') { e.preventDefault(); focus(0); }
      else if (k === 'End') { e.preventDefault(); focus(items.length - 1); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); choose(cur); }
      else if (k === 'Escape') { e.preventDefault(); close(true); }
      else if (k === 'Tab') { close(false); }
      else if (k.length === 1) {
        var start = cur + 1, q = k.toLowerCase();
        for (var j = 0; j < items.length; j++) {
          var t = (start + j) % items.length;
          if (items[t].textContent.trim().toLowerCase().indexOf(q) === 0) { focus(t); break; }
        }
      }
    });
    sel.addEventListener('change', sync);

    sel.classList.add('dd-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    sel.parentNode.insertBefore(el, sel);
    el.appendChild(btn); el.appendChild(list); el.appendChild(sel);
    sync();
    var api = { el: el, close: close };
  }

  document.querySelectorAll('select[data-dd]').forEach(enhance);
})();
