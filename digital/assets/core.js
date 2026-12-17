/* Escudea Digital · comportamiento compartido */
(function () {
  var E = window.ESC, R = window.ESC_R || '', D = window.ESC_D || '';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ico = function (n, c) { return '<svg class="ic ' + (c || '') + '" aria-hidden="true" focusable="false"><use href="#i-' + n + '"/></svg>'; };
  var norm = function (t) { return String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); };
  var img = function (p) { return R + p; };
  var qp = new URLSearchParams(location.search);

  /* aviso breve */
  var tt;
  function toast(msg) {
    var t = $('[data-toast]'); if (!t) return;
    t.innerHTML = ico('info') + '<span></span>'; t.lastChild.textContent = msg;
    t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 3400);
  }
  document.addEventListener('click', function (e) {
    var d = e.target.closest('[data-demo]');
    if (!d) return;
    e.preventDefault();
    toast(d.getAttribute('data-demo') || 'Demostración: esta acción no está conectada a un sistema real.');
  });

  /* encabezado, menú y desplegables */
  var hd = $('[data-hd]');
  if (hd) {
    var onS = function () { hd.classList.toggle('is-s', scrollY > 10); var m = $('[data-mcta]'); if (m) m.classList.toggle('on', scrollY > 380); };
    addEventListener('scroll', onS, { passive: true }); onS();
    var nav = $('[data-nav]'), bg = $('[data-burger]');
    bg.addEventListener('click', function () {
      var o = !nav.classList.contains('open');
      nav.classList.toggle('open', o); hd.classList.toggle('menu', o);
      bg.setAttribute('aria-expanded', o); bg.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú');
      bg.innerHTML = ico(o ? 'x' : 'menu'); document.body.style.overflow = o ? 'hidden' : '';
    });
    $$('.dd > .nav-a', hd).forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var o = b.getAttribute('aria-expanded') !== 'true';
        $$('.dd > .nav-a', hd).forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
        b.setAttribute('aria-expanded', o);
      });
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.dd')) $$('.dd > .nav-a', hd).forEach(function (x) { x.setAttribute('aria-expanded', 'false'); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      $$('.dd > .nav-a[aria-expanded="true"]', hd).forEach(function (x) { x.setAttribute('aria-expanded', 'false'); x.focus(); });
      if (nav.classList.contains('open')) bg.click();
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { if (nav.classList.contains('open')) bg.click(); }); });
  }

  /* barra lateral de las apps */
  var side = $('[data-side]'), sb = $('[data-side-btn]');
  if (side && sb) {
    sb.addEventListener('click', function () { var o = !side.classList.contains('open'); side.classList.toggle('open', o); sb.setAttribute('aria-expanded', o); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && side.classList.contains('open')) { side.classList.remove('open'); sb.setAttribute('aria-expanded', 'false'); sb.focus(); } });
  }

  /* pestañas genéricas: [data-tabs] > [role=tab][aria-controls] */
  function tabs(root, onChange) {
    var list = $$('[role="tab"]', root);
    function sel(t, focus) {
      list.forEach(function (x) {
        var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on;
      });
      if (focus) t.focus();
      if (onChange) onChange(t);
      if (side && side.classList.contains('open')) { side.classList.remove('open'); if (sb) sb.setAttribute('aria-expanded', 'false'); }
    }
    list.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(t); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, v = root.getAttribute('aria-orientation') === 'vertical', j = -1;
        if (k === (v ? 'ArrowDown' : 'ArrowRight')) j = (i + 1) % list.length;
        if (k === (v ? 'ArrowUp' : 'ArrowLeft')) j = (i - 1 + list.length) % list.length;
        if (k === 'Home') j = 0; if (k === 'End') j = list.length - 1;
        if (j > -1) { e.preventDefault(); sel(list[j], true); }
      });
    });
    return sel;
  }

  /* select accesible propio (listbox) */
  function Sel(root, items, opts) {
    opts = opts || {};
    var id = 'sel' + Math.random().toString(36).slice(2, 8);
    root.classList.add('sel');
    root.innerHTML = '<button type="button" class="sel-b" aria-haspopup="listbox" aria-expanded="false" id="' + id + 'b"' + (opts.label ? ' aria-labelledby="' + opts.label + ' ' + id + 'b"' : '') + '><span class="ph">' + esc(opts.ph || 'Selecciona') + '</span>' + ico('chev-down') + '</button><ul class="sel-l" role="listbox" tabindex="-1" id="' + id + 'l" hidden></ul>';
    var b = root.firstChild, l = root.lastChild, val = null, act = -1;
    function render() {
      l.innerHTML = items.map(function (it, i) { return '<li role="option" id="' + id + 'o' + i + '" aria-selected="' + (val === it.v) + '">' + esc(it.t) + (it.s ? '<small>' + esc(it.s) + '</small>' : '') + '</li>'; }).join('');
      $$('li', l).forEach(function (li, i) { li.addEventListener('click', function () { pick(i); close(true); }); });
    }
    function open() { render(); l.hidden = false; b.setAttribute('aria-expanded', 'true'); act = Math.max(0, items.findIndex(function (x) { return x.v === val; })); hi(); l.focus(); }
    function close(f) { l.hidden = true; b.setAttribute('aria-expanded', 'false'); if (f) b.focus(); }
    function hi() { $$('li', l).forEach(function (li, i) { li.classList.toggle('act', i === act); }); var a = $('#' + id + 'o' + act); if (a) { l.setAttribute('aria-activedescendant', a.id); a.scrollIntoView({ block: 'nearest' }); } }
    function pick(i, silent) {
      var it = items[i]; if (!it) return; val = it.v;
      b.firstChild.className = ''; b.firstChild.textContent = it.t; b.removeAttribute('aria-invalid');
      if (!silent && opts.onChange) opts.onChange(it);
    }
    b.addEventListener('click', function () { l.hidden ? open() : close(); });
    b.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
    l.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); act = Math.min(items.length - 1, act + 1); hi(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); act = Math.max(0, act - 1); hi(); }
      else if (e.key === 'Home') { e.preventDefault(); act = 0; hi(); }
      else if (e.key === 'End') { e.preventDefault(); act = items.length - 1; hi(); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(act); close(true); }
      else if (e.key === 'Escape' || e.key === 'Tab') { close(e.key === 'Escape'); }
    });
    document.addEventListener('click', function (e) { if (!root.contains(e.target)) close(); });
    return {
      get: function () { return val; },
      text: function () { var it = items.find(function (x) { return x.v === val; }); return it ? it.t : ''; },
      set: function (v, silent) { var i = items.findIndex(function (x) { return x.v === v; }); if (i > -1) pick(i, silent); },
      items: function (n) { items = n; if (!items.some(function (x) { return x.v === val; })) { val = null; b.firstChild.className = 'ph'; b.firstChild.textContent = opts.ph || 'Selecciona'; } },
      invalid: function () { b.setAttribute('aria-invalid', 'true'); b.focus(); },
      btn: b
    };
  }

  /* aparición */
  var rv = $$('[data-rv]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(function (el, i) { if (!el.style.transitionDelay && el.dataset.rv) el.style.transitionDelay = (+el.dataset.rv * 80) + 'ms'; io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('is-in'); });

  /* Escu: asistente por reglas (demostración) */
  function escu(box) {
    var log = $('[data-log]', box), sug = $('[data-sug]', box), form = $('[data-form]', box), input = $('input', form);
    var BR = E.BR, ARS = E.ARS.map(function (a) { return a.n; });
    var wa = E.wa;
    var act = function (list) { return '<span class="act">' + list.map(function (a) { return '<a ' + (a[2] ? '' : 'target="_blank" rel="noopener" ') + 'href="' + esc(a[1]) + '">' + esc(a[0]) + '</a>'; }).join('') + '</span>'; };
    var HOURS = 'Nuestro horario general es de lunes a viernes de 8:00 a. m. a 5:00 p. m. y sábados de 8:30 a. m. a 4:00 p. m. Los domingos cerramos. Puede variar por sucursal: confírmalo antes de tu visita.';
    var START = ['¿Dónde están las sucursales?', '¿Cuáles son los horarios?', '¿Puedo vacunarme en casa?', '¿Trabajan con mi ARS?', '¿Cómo puedo agendar una cita?'];
    function answer(q) {
      var t = norm(q);
      if (/urgen|emergen|no respira|convuls|desmay|sangr|hinchaz|anafila/.test(t)) {
        return { h: 'Si es una urgencia, ve de inmediato a la emergencia más cercana o llama al <b>9-1-1</b>. Yo no puedo atender urgencias.', s: START };
      }
      if (/fiebre|alerg|reacci|efecto|sintom|dolor|enferm|medicament|dosis|esquema|que vacunas?|cual(es)? vacunas?|le toca|me toca|atrasad|puede vacunar|puedo vacunar|es segur|contraindic|diagnos|embarazad.*puedo/.test(t)) {
        return { h: 'Esa pregunta la debe responder nuestro personal de salud. Yo no doy diagnósticos, no indico vacunas ni calculo dosis. Te paso con una enfermera de Escudea.' +
          act([['Hablar con el personal de salud', wa('Hola, quiero hablar con una enfermera de Escudea.')]]) + '<span class="warn">No compartas datos personales ni de salud en este chat de demostración.</span>', s: ['¿Dónde están las sucursales?', '¿Cómo puedo agendar una cita?'] };
      }
      var ars = ARS.filter(function (a) { var k = norm(a).replace(/\bars\b|seguros|salud/g, '').trim(); return k && t.indexOf(k) > -1; });
      if (ars.length) {
        return { h: 'Sí, <b>' + esc(ars[0]) + '</b> está en nuestra lista de aseguradoras. La cobertura depende de tu plan y queda <b>pendiente de validación</b>: Escudea la confirma antes de vacunar.' +
          act([['Ver aseguradoras', D + 'aseguradoras/?ars=' + encodeURIComponent(ars[0]), 1], ['Agendar con mi ARS', D + 'agendar/?ars=' + encodeURIComponent(ars[0]), 1]]), s: ['¿Dónde están las sucursales?', '¿Cómo puedo agendar una cita?'] };
      }
      var br = BR.filter(function (b) { var k = norm(b.n).replace(/ \d+$/, ''); return t.indexOf(k) > -1; });
      if (!br.length && /domingo oeste|\bsdo\b/.test(t)) br = BR.filter(function (b) { return b.z === 'Santo Domingo Oeste'; });
      if (!br.length && /domingo este|\bsde\b/.test(t)) br = BR.filter(function (b) { return b.z === 'Santo Domingo Este'; });
      if (br.length) {
        return { h: br.map(function (b) { return '<b>Escudea ' + esc(b.n) + '</b><br>' + esc(b.a) + '.' + act([['Cómo llegar', b.m], ['Agendar aquí', D + 'agendar/?sucursal=' + b.k, 1]]); }).join('<br><br>'), s: ['¿Cuáles son los horarios?', '¿Trabajan con mi ARS?'] };
      }
      if (/sucursal|donde|queda|cerca|ubicac|direcci|local|sector/.test(t)) {
        return { h: 'Tenemos 8 sucursales:<br><b>Distrito Nacional:</b> Piantini, Bella Vista 307, Sarasota 100, Arroyo Hondo y Patio Colombia.<br><b>Santo Domingo Oeste:</b> Alameda y Luperón.<br><b>Santo Domingo Este:</b> San Isidro.' + act([['Ver sucursales y mapas', D + 'sucursales/', 1]]), s: BR.map(function (b) { return b.n; }) };
      }
      if (/seguro|\bars\b|asegura|cubre|cobertura/.test(t)) {
        return { h: 'Trabajamos con ' + ARS.length + ' aseguradoras, entre ellas Humano, ARS Universal, SeNaSa, ARS Reservas, SURA y Mapfre Salud. ¿Cuál tienes?', s: ['Humano', 'SeNaSa', 'Universal', 'Mapfre', 'SURA'] };
      }
      if (/casa|domicilio|visita|hogar/.test(t)) {
        return { h: 'Sí, vamos a tu casa con personal calificado y la vacuna en su cadena de frío. Elige "A domicilio" al agendar y te confirmamos día y hora.' + act([['Agendar a domicilio', D + 'agendar/?donde=domicilio', 1]]), s: ['¿Cuáles son los horarios?', '¿Trabajan con mi ARS?'] };
      }
      if (/empresa|oficina|jornada|emplead|colaborador|corporativ/.test(t)) {
        return { h: 'Llevamos jornadas de vacunación a tu empresa, con factura a la empresa o a la ARS y constancia por colaborador.' + act([['Conocer Escudea Business', D + 'business/', 1]]), s: ['¿Trabajan con mi ARS?', '¿Cuáles son los horarios?'] };
      }
      if (/horario|\bhoras?\b|\babre|\bcierra|sabado|domingos?\b|feriado/.test(t)) return { h: HOURS, s: ['¿Dónde están las sucursales?', '¿Cómo puedo agendar una cita?'] };
      if (/precio|cuesta|cuanto|costo|valor|pagar/.test(t)) {
        return { h: 'El precio depende de la vacuna, la marca y tu seguro. Te lo confirmamos por WhatsApp antes de tu visita.' + act([['Preguntar por WhatsApp', wa('Hola, quiero saber el precio de una vacuna.')]]), s: ['¿Trabajan con mi ARS?', '¿Cómo puedo agendar una cita?'] };
      }
      if (/agend|\bcitas?\b|reserv|turno/.test(t)) {
        return { h: '¡Claro! Agenda en 5 pasos: para quién, vacuna, sucursal o domicilio, ARS y resumen.' + act([['Agendar ahora', D + 'agendar/', 1]]), s: ['¿Dónde están las sucursales?', '¿Cuáles son los horarios?'] };
      }
      if (/^(hola|buen|saludo|hey|klk|que tal)/.test(t)) return { h: '¡Hola! Soy Escu. ¿En qué te ayudo?', s: START };
      if (/gracias/.test(t)) return { h: '¡Con gusto! Aquí estoy para lo que necesites.', s: START };
      return { h: 'Todavía no tengo esa respuesta. El equipo de Escudea te puede ayudar por WhatsApp.' + act([['Escribir a Escudea', wa('Hola, tengo una pregunta.')]]), s: START };
    }
    function add(cls, html, text) {
      var m = document.createElement('div'); m.className = 'msg ' + cls;
      if (text !== undefined) m.textContent = text; else m.innerHTML = html;
      log.appendChild(m); log.scrollTop = log.scrollHeight;
    }
    function chips(list) {
      if (!sug) return; sug.innerHTML = '';
      list.forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.addEventListener('click', function () { ask(c); }); sug.appendChild(b); });
    }
    var busy = false;
    function ask(q) {
      q = String(q).trim().slice(0, 200);
      if (!q || busy) return; busy = true;
      add('msg-u', null, q);
      var ty = document.createElement('div'); ty.className = 'typing'; ty.innerHTML = '<i></i><i></i><i></i>'; ty.setAttribute('aria-label', 'Escu está escribiendo');
      log.appendChild(ty); log.scrollTop = log.scrollHeight;
      setTimeout(function () { ty.remove(); var r = answer(q); add('msg-e', r.h); chips(r.s); busy = false; }, reduce ? 0 : 650);
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); input.value = ''; });
    add('msg-e', '¡Hola! Soy <b>Escu</b>, el asistente de Escudea. Te ayudo con sucursales, horarios, aseguradoras, vacunación a domicilio y citas. ¿Qué necesitas?');
    chips(START);
    return { ask: ask };
  }

  window.UI = { $: $, $$: $$, esc: esc, ico: ico, norm: norm, img: img, qp: qp, toast: toast, tabs: tabs, Sel: Sel, escu: escu, reduce: reduce, D: D, R: R };
  document.documentElement.classList.remove('no-js');
})();
