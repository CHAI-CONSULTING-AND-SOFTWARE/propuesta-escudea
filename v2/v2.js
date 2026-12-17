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

  /* aparición de bloques */
  var rv = [].slice.call(document.querySelectorAll('[data-rv]'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.18 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('is-in'); }); }

  /* Escu: demostración del asistente */
  (function () {
    var box = document.querySelector('[data-chat]');
    if (!box) return;
    var log = box.querySelector('[data-log]'), sug = box.querySelector('[data-sug]'), form = box.querySelector('[data-form]'), input = form.querySelector('input');
    var BR = [
      ['Piantini', 'Distrito Nacional', 'Max Henríquez Ureña 83, Plaza Morichal, local 10-A', 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunacion+Piantini/@18.4714286,-69.9395894,17z'],
      ['Bella Vista 307', 'Distrito Nacional', 'Av. Rómulo Betancourt 316, Plaza Nicole, local 308', 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunacion+Infantil+-+Bella+Vista/@18.457517,-69.9401215,17z'],
      ['Sarasota 100', 'Distrito Nacional', 'Av. Sarasota esq. calle Recodo, Plaza Sarasota 100, local 302', 'https://maps.app.goo.gl/9pXvLUEUrQ14Whf86'],
      ['Arroyo Hondo', 'Distrito Nacional', 'Plaza Patio Chiquito, local 4, al lado del Supermercado Nacional', 'https://maps.app.goo.gl/xqLYHndfo18BbUv8A'],
      ['Patio Colombia', 'Distrito Nacional', 'Av. República de Colombia esq. Av. de la Realeza, local 20', 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunaci%C3%B3n+Infantil+-+Patio+Colombia/@18.5066721,-69.9841462,17z'],
      ['Alameda', 'Santo Domingo Oeste', 'Cuadra Alameda, local 3, Prol. Av. 27 de Febrero', 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunaci%C3%B3n+-+Alameda/@18.4989078,-69.9995046,17z'],
      ['Luperón', 'Santo Domingo Oeste', 'Multiplaza Sirena Luperón, local 23', 'https://maps.app.goo.gl/ZSGYhSXQqVDFreYE9'],
      ['San Isidro', 'Santo Domingo Este', 'Plaza La Cuadra, 2do nivel, Autopista San Isidro', 'https://maps.app.goo.gl/rVPrSJczXYUC6s8z8']
    ];
    var ARS = ['Humano', 'ARS Universal', 'SeNaSa', 'ARS Reservas', 'SURA', 'Mapfre', 'ARS Monumental', 'ARS Futuro', 'ARS CMD', 'Primera ARS', 'Bupa', 'ARS Renacer', 'WorldWide Seguros'];
    var n = function (t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
    var esc = function (t) { return t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var wa = function (t) { return WA + encodeURIComponent(t); };
    var act = function (list) { return '<span class="act">' + list.map(function (a) { return '<a target="_blank" rel="noopener" href="' + esc(a[1]) + '">' + esc(a[0]) + '</a>'; }).join('') + '</span>'; };
    var HOURS = 'Lunes a viernes de 8:00 a. m. a 5:00 p. m. y sábados de 8:30 a. m. a 4:00 p. m. Los domingos cerramos.';
    var START = ['¿Dónde quedan?', '¿Aceptan mi seguro?', '¿Van a domicilio?', 'Horario', 'Quiero agendar', '¿Qué vacuna le toca a mi hijo?'];

    function answer(q) {
      var t = n(q);
      if (/fiebre|alerg|reacci|efecto|sintom|dolor|enferm|medicament|esquema|que vacunas?|cual(es)? vacunas?|le toca|me toca|atrasad|puede vacunar|puedo vacunar|es segur|contraindic|diagnos/.test(t)) {
        return { h: 'Esa pregunta la debe responder nuestro personal de salud. Yo no doy diagnósticos ni indico vacunas para cada persona. Te paso con una enfermera de Escudea.' +
          act([['Hablar con una enfermera', wa('Hola, tengo una consulta de salud: ' + q)]]) + '<span class="warn">Si es una urgencia, ve a la emergencia más cercana.</span>', s: ['¿Dónde quedan?', 'Quiero agendar'] };
      }
      var ars = ARS.filter(function (a) { var k = n(a).replace(/\bars\b|seguros/g, '').trim(); return k && t.indexOf(k) > -1; });
      if (ars.length) {
        return { h: 'Sí, recibimos <b>' + esc(ars[0]) + '</b>. Lo que cubre depende de tu plan: te lo confirmamos antes de vacunar, con tu carnet del seguro.' +
          act([['Confirmar mi cobertura', wa('Hola, tengo ' + ars[0] + '. ¿Qué vacunas me cubre?')]]), s: ['¿Dónde quedan?', 'Quiero agendar'] };
      }
      var br = BR.filter(function (b) { return t.indexOf(n(b[0]).replace(/ \d+$/, '')) > -1 || t.indexOf(n(b[0])) > -1; });
      if (!br.length && /domingo oeste|\bsdo\b/.test(t)) br = BR.filter(function (b) { return b[1] === 'Santo Domingo Oeste'; });
      if (!br.length && /domingo este|\bsde\b/.test(t)) br = BR.filter(function (b) { return b[1] === 'Santo Domingo Este'; });
      if (br.length) {
        return { h: br.map(function (b) { return '<b>Escudea ' + esc(b[0]) + '</b><br>' + esc(b[2]) + '.' + act([['Cómo llegar', b[3]], ['Agendar aquí', wa('Hola, quiero agendar en la sucursal ' + b[0])]]); }).join('<br>'), s: ['Horario', '¿Aceptan mi seguro?'] };
      }
      if (/sucursal|donde|queda|cerca|ubicac|direcci|local|sector/.test(t)) {
        return { h: 'Tenemos 8 sucursales: Piantini, Bella Vista 307, Sarasota 100, Arroyo Hondo y Patio Colombia en el Distrito Nacional; Alameda y Luperón en Santo Domingo Oeste, y San Isidro en Santo Domingo Este. ¿Cuál te queda mejor?', s: BR.map(function (b) { return b[0]; }) };
      }
      if (/seguro|\bars\b|asegura|cubre|cobertura/.test(t)) {
        return { h: 'Recibimos ' + ARS.length + ' seguros, entre ellos Humano, ARS Universal, SeNaSa, ARS Reservas, SURA y Mapfre. ¿Cuál tienes?', s: ['Humano', 'SeNaSa', 'Universal', 'Mapfre', 'SURA'] };
      }
      if (/casa|domicilio|visita|hogar/.test(t)) {
        return { h: 'Sí, vamos a tu casa. Nos escribes con tu sector y quién se vacuna, te confirmamos día y hora, y llegamos con la vacuna en su nevera.' + act([['Pedir visita a domicilio', wa('Hola, quiero vacunación a domicilio')]]), s: ['Horario', '¿Aceptan mi seguro?'] };
      }
      if (/empresa|oficina|jornada|emplead|colaborador|corporativ/.test(t)) {
        return { h: 'Llevamos la jornada a tu empresa. Facturamos a la empresa o a la ARS de cada empleado y entregamos constancia individual.' + act([['Cotizar una jornada', wa('Hola, quiero cotizar una jornada de vacunación para mi empresa')]]), s: ['¿Aceptan mi seguro?', 'Horario'] };
      }
      if (/horario|\bhoras?\b|\babre|\bcierra|sabado|domingos?\b|feriado/.test(t)) {
        return { h: HOURS + ' Te recomiendo confirmar por WhatsApp los días feriados.', s: ['¿Dónde quedan?', 'Quiero agendar'] };
      }
      if (/precio|cuesta|cuanto|costo|valor|pagar/.test(t)) {
        return { h: 'El precio depende de la vacuna, la marca y tu seguro. Te lo decimos exacto por WhatsApp antes de que vengas.' + act([['Preguntar el precio', wa('Hola, quiero saber el precio de una vacuna')]]), s: ['¿Aceptan mi seguro?', 'Quiero agendar'] };
      }
      if (/agend|\bcitas?\b|reserv|turno/.test(t)) {
        return { h: '¡Claro! ¿Dónde prefieres vacunar?' + act([['En una sucursal', wa('Hola, quiero agendar una cita en una sucursal')], ['En mi casa', wa('Hola, quiero agendar vacunación a domicilio')]]), s: ['¿Dónde quedan?', 'Horario'] };
      }
      if (/^(hola|buen|saludo|hey|klk|que tal)/.test(t)) {
        return { h: '¡Hola! ¿En qué te ayudo?', s: START };
      }
      if (/gracias/.test(t)) return { h: '¡Con gusto! Aquí estoy para lo que necesites.', s: START };
      return { h: 'Todavía no tengo esa respuesta. Te paso con el equipo de Escudea, que te responde al momento.' + act([['Escribir por WhatsApp', wa('Hola, tengo una pregunta: ' + q)]]), s: START };
    }

    function add(cls, html, text) {
      var m = document.createElement('div'); m.className = 'msg ' + cls;
      if (text !== undefined) m.textContent = text; else m.innerHTML = html;
      log.appendChild(m); log.scrollTop = log.scrollHeight;
    }
    function chips(list) {
      sug.innerHTML = '';
      list.forEach(function (c) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = c;
        b.addEventListener('click', function () { ask(c); });
        sug.appendChild(b);
      });
    }
    var busy = false;
    function ask(q) {
      q = q.trim().slice(0, 200);
      if (!q || busy) return;
      busy = true;
      add('msg-u', null, q);
      var ty = document.createElement('div'); ty.className = 'typing'; ty.innerHTML = '<i></i><i></i><i></i>'; ty.setAttribute('aria-label', 'Escu está escribiendo');
      log.appendChild(ty); log.scrollTop = log.scrollHeight;
      setTimeout(function () {
        ty.remove();
        var r = answer(q); add('msg-e', r.h); chips(r.s); busy = false;
      }, reduce ? 0 : 650);
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); input.value = ''; });
    add('msg-e', 'Hola, soy <b>Escu</b>. Te ayudo con sucursales, horarios, seguros, visitas a domicilio y citas. ¿Qué necesitas?');
    chips(START);
  })();
})();
