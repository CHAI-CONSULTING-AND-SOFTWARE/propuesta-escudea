(function () {
  'use strict';
  var WA = 'https://wa.me/18097923061?text=';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* titular: palabra por palabra */
  var h = document.querySelector('[data-split]');
  if (h) {
    var i = 0;
    var wrap = function (node) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
            var o = document.createElement('span'); o.className = 'w';
            var inner = document.createElement('span'); inner.textContent = t; inner.style.setProperty('--i', i++);
            o.appendChild(inner); frag.appendChild(o);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) { wrap(n); }
      });
    };
    h.setAttribute('aria-label', h.textContent);
    wrap(h);
    [].forEach.call(h.querySelectorAll('.w'), function (w) { w.setAttribute('aria-hidden', 'true'); });
  }
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.querySelector('.hero').classList.add('is-in'); }); });

  /* header y menú */
  var hd = document.querySelector('[data-hd]'), burger = document.querySelector('[data-burger]'), nav = document.getElementById('menu');
  root.style.setProperty('--hdh', hd.getBoundingClientRect().bottom + 'px');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); nav.classList.toggle('is-open', open);
    burger.querySelector('.sr').textContent = open ? 'Cerrar menú' : 'Abrir menú';
    root.style.setProperty('--hdh', hd.getBoundingClientRect().bottom + 'px');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { burger.click(); burger.focus(); } });

  /* scroll: parallax del hero y la tarjeta de etapas que se abre */
  var art = document.querySelector('[data-par]'), st = document.querySelector('[data-st]'), ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY;
    hd.classList.toggle('is-solid', y > 24);
    if (reduce) return;
    if (y < innerHeight * 1.4) art.style.setProperty('--py', (y * -0.08).toFixed(1) + 'px');
    var r = st.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.7)));
    st.style.setProperty('--sp', (1 - p).toFixed(3));
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* etapas */
  var S = {
    bebe: { n: 'Bebés', a: '0 a 12 meses', img: 'img/etapa-bebe.webp', w: 683, h: 1024, alt: 'Un recién nacido dormido en brazos de su mamá', tint: '#DCEBFA', msg: 'mi bebé',
      l: 'Sus primeras defensas, en manos que saben de bebés.',
      v: [['Hexavalente', 'Infanrix Hexa, Hexaxim'], ['Neumococo', 'Prevenar 20, Prevenar 13'], ['Rotavirus', 'Rotarix, RotaTeq'], ['Influenza', 'Desde los 6 meses']] },
    nino: { n: 'Niños', a: '1 a 9 años', img: '../assets/img/t-escudea4.webp', w: 401, h: 386, alt: 'Una niña recibe su vacuna en una sala de Escudea', tint: '#E4F4C4', msg: 'mi niño',
      l: 'Para que crezca jugando, y la vacuna sea solo un recuerdo bonito.',
      v: [['Triple viral (SRP)', 'Priorix'], ['Varicela', 'Varilrix, Varivax'], ['DPT y polio', 'Tetraxim'], ['Influenza', 'Influvac Tri, Vaxigrip']] },
    adolescente: { n: 'Adolescentes', a: '10 a 18 años', img: '../assets/img/t-vacunas-adolescentes-asesoria-escudea.webp', w: 275, h: 314, alt: 'Una adolescente sonriendo', tint: '#E6DDF5', msg: 'mi hijo adolescente',
      l: 'Protección para la etapa en que empiezan a volar solos.',
      v: [['Virus del papiloma (VPH)', 'Gardasil 9'], ['TDAP', 'Boostrix, Adacel'], ['Influenza', 'Influvac Tri, Vaxigrip'], ['Varicela', 'Si no la tiene']] },
    adulto: { n: 'Adultos', a: '19 a 49 años', img: '../assets/img/t-vacunas-adulto-joven-asesoria-escudea.webp', w: 275, h: 314, alt: 'Un adulto joven sonriendo', tint: '#FBE3C8', msg: 'mí',
      l: 'Cuidarte también es cuidar a los tuyos.',
      v: [['Influenza', 'Cada temporada'], ['TDAP', 'Boostrix, Adacel'], ['Hepatitis B', 'Por dosis'], ['Virus del papiloma (VPH)', 'Gardasil 9']] },
    mayor: { n: 'Adultos mayores', a: '50 años o más', img: '../assets/img/t-vacunas-adultos-mayores-asesoria-escudea.webp', w: 275, h: 314, alt: 'Una pareja de adultos mayores sonriendo', tint: '#F3E6CF', msg: 'un adulto mayor',
      l: 'Más años sanos para disfrutar a los nietos.',
      v: [['Herpes zóster', 'Shingrix'], ['Neumococo', 'Prevenar 20'], ['Influenza', 'Influvac Tri, Vaxigrip'], ['Virus sincicial respiratorio', 'Desde los 60 · Abrysvo']] },
    embarazada: { n: 'Embarazadas', a: 'Mamá y bebé', img: 'img/etapa-embarazo.webp', w: 700, h: 857, alt: 'Una mujer embarazada sonríe junto a la ventana', tint: '#F8DCE3', msg: 'mi embarazo',
      l: 'Lo que te proteges hoy, lo recibe tu bebé al nacer.',
      v: [['TDAP', 'Boostrix, Adacel'], ['Influenza', 'Influvac Tri, Vaxigrip'], ['Virus sincicial respiratorio', 'Abrysvo, protege al bebé']] }
  };
  var order = Object.keys(S);
  var tabs = [].slice.call(document.querySelectorAll('[data-tabs] [role="tab"]'));
  var panel = document.querySelector('[data-panel]'), tx = panel.querySelector('[data-tx]'), ph = panel.querySelector('.st-ph'), img = panel.querySelector('[data-img]');
  var blob = panel.querySelector('.st-blob'), run = document.querySelector('[data-run]');
  var go = panel.querySelector('[data-go]'), where = [].slice.call(panel.querySelectorAll('[data-where] [role="radio"]'));
  var cur = 'bebe', place = 'en una sucursal';

  function link() {
    go.href = WA + encodeURIComponent('Hola, quiero agendar vacunas para ' + S[cur].msg + ' ' + place + '.');
  }
  function show(k, focus) {
    var d = S[k], idx = order.indexOf(k);
    cur = k;
    tabs.forEach(function (t, i) {
      var on = t.dataset.k === k;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      t.classList.toggle('is-past', i < idx);
      if (on && focus) t.focus();
      if (on) t.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    });
    panel.setAttribute('aria-labelledby', 'tab-' + k);
    var on = tabs[idx];
    run.style.setProperty('--run', (on.offsetLeft + 8) + 'px');
    blob.style.background = d.tint;
    img.src = d.img; img.width = d.w; img.height = d.h; img.alt = d.alt;
    panel.querySelector('[data-age]').textContent = d.a;
    panel.querySelector('[data-name]').textContent = d.n;
    panel.querySelector('[data-lead]').textContent = d.l;
    var ul = panel.querySelector('[data-vax]'); ul.innerHTML = '';
    d.v.forEach(function (v) {
      var li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span');
      b.textContent = v[0]; s.textContent = v[1]; li.appendChild(b); li.appendChild(s); ul.appendChild(li);
    });
    var nk = order[(idx + 1) % order.length];
    panel.querySelector('[data-next-n]').textContent = idx === order.length - 1 ? 'Bebés' : S[nk].n;
    link();
    if (!reduce) {
      [tx, ph].forEach(function (el) { el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); });
    }
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(t.dataset.k); });
    t.addEventListener('keydown', function (e) {
      var n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      show(tabs[(n + tabs.length) % tabs.length].dataset.k, true);
    });
  });
  panel.querySelector('[data-next]').addEventListener('click', function () {
    show(order[(order.indexOf(cur) + 1) % order.length]);
  });
  where.forEach(function (w, i) {
    var pick = function (el, focus) {
      where.forEach(function (o) { var on = o === el; o.setAttribute('aria-checked', on); o.tabIndex = on ? 0 : -1; });
      if (focus) el.focus();
      place = el.dataset.w; link();
    };
    w.addEventListener('click', function () { pick(w); });
    w.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault(); pick(where[(i + 1) % where.length], true);
    });
  });
  // precargar las fotos de las etapas
  setTimeout(function () { order.forEach(function (k) { var im = new Image(); im.src = S[k].img; }); }, 1500);
  show('bebe');
  [tx, ph].forEach(function (el) { el.classList.remove('swap'); });
  window.addEventListener('resize', function () { var on = tabs[order.indexOf(cur)]; run.style.setProperty('--run', (on.offsetLeft + 8) + 'px'); });
})();
