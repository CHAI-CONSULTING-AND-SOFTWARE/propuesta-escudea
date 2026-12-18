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

  /* Estela Manitos de Seda: asistente por reglas (demostración) */
  function estela(box) {
    var log = $('[data-log]', box), sug = $('[data-sug]', box), form = $('[data-form]', box), input = $('input', form);
    var BR = E.BR, ARS = E.ARS.map(function (a) { return a.n; });
    var wa = E.wa;
    var act = function (list) { return '<span class="act">' + list.map(function (a) { return '<a ' + (a[2] ? '' : 'target="_blank" rel="noopener" ') + 'href="' + esc(a[1]) + '">' + esc(a[0]) + '</a>'; }).join('') + '</span>'; };
    var HOURS = 'Con gusto te cuento: abrimos de lunes a viernes de 8:00 a. m. a 5:00 p. m. y los sábados de 8:30 a. m. a 4:00 p. m. Los domingos descansamos. El horario puede variar por sucursal, así que te recomiendo confirmarlo antes de tu visita.';
    var START = ['¿Dónde están las sucursales?', '¿Cuáles son los horarios?', '¿Qué aseguradoras aceptan?', 'Información sobre vacunas', 'Vacunación a domicilio', 'Quiero agendar una cita'];
    var HUMAN = act([['Hablar con el equipo de Escudea', wa('Hola, Estela me indicó que les escribiera. Quisiera hablar con alguien del equipo.')]]);
    function answer(q) {
      var t = norm(q);
      if (/urgen|emergen|no respira|convuls|desmay|sangr|hinchaz|anafila/.test(t)) {
        return { h: 'Si es una urgencia, por favor ve de inmediato a la emergencia más cercana o llama al <b>9-1-1</b>. Yo no puedo atender urgencias, pero aquí estaré cuando lo necesites.', s: START };
      }
      if (/fiebre|alerg|reacci|efecto|sintom|dolor|enferm|medicament|dosis|esquema|le toca|me toca|atrasad|puede vacunar|puedo vacunar|es segur|contraindic|diagnos|recomiend|cual(es)? (vacuna|me|le) (toca|pongo|pone)/.test(t)) {
        return { h: 'Gracias por contarme. Esa pregunta la debe responder nuestro personal de salud, porque cada persona es diferente. Yo no hago diagnósticos ni recomendaciones médicas, pero te paso ahora mismo con una de nuestras enfermeras Manitos de Seda.' +
          act([['Hablar con el personal de salud', wa('Hola, quiero hablar con una enfermera de Escudea.')]]) + '<span class="warn">Por favor, no compartas datos personales ni de salud en esta demostración.</span>', s: ['¿Dónde están las sucursales?', 'Quiero agendar una cita'] };
      }
      if (/persona|alguien|agente|asesor|representante|llamar|telefono|hablar con/.test(t)) {
        return { h: '¡Claro que sí! Te paso con el equipo de atención de Escudea. Te responden por WhatsApp en horario de trabajo.' + HUMAN, s: START };
      }
      var ars = ARS.filter(function (a) { var k = norm(a).replace(/\bars\b|seguros|salud/g, '').trim(); return k && t.indexOf(k) > -1; });
      if (ars.length) {
        return { h: '¡Buenas noticias! <b>' + esc(ars[0]) + '</b> está en nuestra lista de aseguradoras. Lo que cubre depende de tu plan, así que la cobertura queda <b>pendiente de validación</b>: el equipo la confirma antes de vacunarte.' +
          act([['Ver aseguradoras', D + 'aseguradoras/?ars=' + encodeURIComponent(ars[0]), 1], ['Agendar con mi ARS', D + 'agendar/?ars=' + encodeURIComponent(ars[0]), 1]]), s: ['¿Dónde están las sucursales?', 'Quiero agendar una cita'] };
      }
      if (/precio|cuesta|cuanto|costo|valor|pagar/.test(t)) {
        return { h: 'El precio depende de la vacuna, la marca y tu seguro. El equipo te lo confirma por WhatsApp antes de tu visita, para que no haya sorpresas.' + act([['Preguntar por WhatsApp', wa('Hola, quiero saber el precio de una vacuna.')]]), s: ['¿Qué aseguradoras aceptan?', 'Quiero agendar una cita'] };
      }
      var alias = function (v) { var m = v.n.match(/\(([^)]+)\)/); return [norm(v.n.split(' (')[0])].concat(m ? [norm(m[1])] : [], v.n === 'Influenza' ? ['gripe'] : [], v.n === 'Herpes zóster' ? ['culebrilla'] : []); };
      var vx = E.VAX.filter(function (v) { return alias(v).some(function (k) { return new RegExp('\\b' + k + '\\b').test(t); }) || v.b.some(function (b) { return t.indexOf(norm(b)) > -1; }); });
      if (vx.length) {
        var v = vx[0];
        return { h: 'Te cuento sobre <b>' + esc(v.n) + '</b>: ' + esc(v.p) + ' Marcas que aplicamos: ' + esc(v.b.join(', ')) + '. Si es para ti o para alguien de tu familia, el personal de salud te confirma si corresponde.' +
          act([['Ver vacunas', D + 'vacunas/?q=' + encodeURIComponent(v.n.split(' (')[0]), 1], ['Agendar ' + v.n.split(' (')[0], D + 'agendar/?vacuna=' + encodeURIComponent(v.n), 1]]), s: ['¿Qué aseguradoras aceptan?', 'Quiero agendar una cita'] };
      }
      var br = BR.filter(function (b) { var k = norm(b.n).replace(/ \d+$/, ''); return t.indexOf(k) > -1; });
      if (!br.length && /domingo oeste|\bsdo\b/.test(t)) br = BR.filter(function (b) { return b.z === 'Santo Domingo Oeste'; });
      if (!br.length && /domingo este|\bsde\b/.test(t)) br = BR.filter(function (b) { return b.z === 'Santo Domingo Este'; });
      if (br.length) {
        return { h: br.map(function (b) { return 'Aquí te espero: <b>Escudea ' + esc(b.n) + '</b><br>' + esc(b.a) + '.' + act([['Cómo llegar', b.m], ['Agendar aquí', D + 'agendar/?sucursal=' + b.k, 1]]); }).join('<br><br>'), s: ['¿Cuáles son los horarios?', '¿Qué aseguradoras aceptan?'] };
      }
      if (/sucursal|donde|queda|cerca|ubicac|direcci|local|sector/.test(t)) {
        return { h: 'Tenemos 8 sucursales para estar cerquita de ti:<br><b>Distrito Nacional:</b> Piantini, Bella Vista 307, Sarasota 100, Arroyo Hondo y Patio Colombia.<br><b>Santo Domingo Oeste:</b> Alameda y Luperón.<br><b>Santo Domingo Este:</b> San Isidro.<br>¿Cuál te queda mejor?' + act([['Ver sucursales y mapas', D + 'sucursales/', 1]]), s: BR.map(function (b) { return b.n; }) };
      }
      if (/seguro|\bars\b|asegura|cubre|cobertura/.test(t)) {
        return { h: 'Trabajamos con ' + ARS.length + ' aseguradoras, entre ellas Humano, ARS Universal, SeNaSa, ARS Reservas, SURA y Mapfre Salud. ¿Cuál tienes tú?', s: ['Humano', 'SeNaSa', 'Universal', 'Mapfre', 'SURA'] };
      }
      if (/casa|domicilio|visita|hogar/.test(t)) {
        return { h: '¡Claro! Vamos a tu casa con una enfermera Manitos de Seda y la vacuna en su cadena de frío. Elige "A domicilio" al agendar y el equipo te confirma el día y la hora.' + act([['Solicitar vacunación a domicilio', D + 'agendar/?donde=domicilio', 1]]), s: ['¿Cuáles son los horarios?', '¿Qué aseguradoras aceptan?'] };
      }
      if (/empresa|oficina|jornada|emplead|colaborador|corporativ/.test(t)) {
        return { h: 'Para empresas tenemos Escudea Business: jornadas de vacunación en tu empresa, factura a la empresa o a la ARS y constancia por colaborador.' + act([['Conocer Escudea Business', D + 'business/', 1]]), s: ['¿Qué aseguradoras aceptan?', 'Quiero hablar con una persona'] };
      }
      if (/horario|\bhoras?\b|\babre|\bcierra|sabado|domingos?\b|feriado/.test(t)) return { h: HOURS, s: ['¿Dónde están las sucursales?', 'Quiero agendar una cita'] };
      if (/agend|\bcitas?\b|reserv|turno/.test(t)) {
        return { h: '¡Qué bueno! Te acompaño en 5 pasitos: para quién es, la vacuna, sucursal o domicilio, tu ARS y el resumen.' + act([['Empezar a agendar', D + 'agendar/', 1]]), s: ['¿Dónde están las sucursales?', '¿Cuáles son los horarios?'] };
      }
      if (/vacuna|inyecc|influenza|gripe/.test(t)) {
        return { h: 'Con mucho gusto. Aplicamos vacunas para bebés, niños, adolescentes, adultos, adultos mayores y embarazadas. Puedes buscarlas por su nombre común y debajo verás las marcas. ¿Sobre cuál quieres saber?' + act([['Ver el catálogo de vacunas', D + 'vacunas/', 1]]), s: ['Influenza', 'Neumococo', 'Rotavirus', 'Herpes zóster', 'VPH'] };
      }
      if (/^(hola|buen|saludo|hey|klk|que tal|saludos)/.test(t)) return { h: '¡Hola! Qué alegría saludarte. ¿En qué te puedo ayudar hoy?', s: START };
      if (/gracias/.test(t)) return { h: '¡Con mucho gusto! Para eso estamos. Cuídate mucho.', s: START };
      return { h: 'Disculpa, todavía no tengo esa respuesta. Para no dejarte esperando, te paso con el equipo de Escudea.' + HUMAN, s: START };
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
      var ty = document.createElement('div'); ty.className = 'typing'; ty.innerHTML = '<i></i><i></i><i></i>'; ty.setAttribute('aria-label', 'Estela está escribiendo');
      log.appendChild(ty); log.scrollTop = log.scrollHeight;
      setTimeout(function () { ty.remove(); var r = answer(q); add('msg-e', r.h); chips(r.s); busy = false; }, reduce ? 0 : 650);
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); input.value = ''; });
    add('msg-e', '¡Hola! Soy <b>Estela Manitos de Seda</b>, tu asistente virtual de Escudea. Estoy aquí para acompañarte y ayudarte a cuidar de quienes más amas. ¿En qué puedo ayudarte hoy?');
    chips(START);
    return { ask: ask };
  }

  /* acceso flotante a Estela (páginas públicas) */
  function fab() {
    if (!hd || document.body.classList.contains('no-fab') || document.querySelector('[data-chat]')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'fab-estela'; b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<img src="' + D + 'img/estela/avatar.webp" alt="" width="256" height="256"><span>¿Te ayudo?</span>';
    b.setAttribute('aria-label', 'Abrir el chat con Estela Manitos de Seda');
    var p = document.createElement('div');
    p.className = 'fab-panel'; p.hidden = true; p.setAttribute('role', 'dialog'); p.setAttribute('aria-modal', 'false'); p.setAttribute('aria-label', 'Chat con Estela Manitos de Seda');
    p.innerHTML = '<div class="chat-h"><img src="' + D + 'img/estela/avatar.webp" alt="" width="256" height="256"><div><b>Estela Manitos de Seda</b><small>Demostración · respuestas por reglas</small></div><button type="button" class="fab-x" aria-label="Cerrar el chat">' + ico('x') + '</button></div>' +
      '<div class="log" data-log role="log" aria-live="polite"></div><div class="sug" data-sug aria-label="Sugerencias"></div>' +
      '<form class="chat-f" data-form><label class="sr" for="fab-q">Escribe tu consulta</label><input class="inp" id="fab-q" maxlength="200" autocomplete="off" placeholder="Escribe tu consulta…"><button type="submit" aria-label="Enviar">' + ico('send') + '</button></form>' +
      '<a class="fab-more" href="' + D + 'estela/">Abrir la página de Estela' + ico('arrow-right') + '</a>';
    document.body.appendChild(p); document.body.appendChild(b);
    var bot = null;
    function open(o) {
      p.hidden = !o; b.setAttribute('aria-expanded', o); b.classList.toggle('on', o);
      if (o) { if (!bot) bot = estela(p); setTimeout(function () { $('#fab-q').focus(); }, 30); } else b.focus();
    }
    b.addEventListener('click', function () { open(p.hidden); });
    $('.fab-x', p).addEventListener('click', function () { open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) open(false); });
  }

  /* recorridos comerciales (modo presentación, solo en esta pestaña) */
  var TOURS = {
    familia: { n: 'Recorrido familiar', steps: [
      ['Web de Escudea', ''], ['Estela te orienta', 'estela/?q=agendar'],
      ['Solicitud de cita', 'agendar/?para=nino&vacuna=Influenza&sucursal=piantini&tour=1'],
      ['Confirmación simulada por WhatsApp', 'mensajes/?m=confirma'], ['Aventura infantil', 'aventuras/?n=Mateo'],
      ['Certificado de valentía', 'valentia/?n=Mateo%20Rivera&s=piantini&st=estrella,corazon,curita'], ['Portal Mi Familia', 'familia/?m=mateo'], ['Pasaporte digital', 'familia/?m=mateo&vista=pasaporte']] },
    empresa: { n: 'Recorrido empresarial', steps: [
      ['Escudea Business', 'business/'], ['Solicitud de jornada', 'business/?sim=1#simulador'],
      ['Campaña simulada', 'business/portal/?nueva=1'], ['Portal empresarial', 'business/portal/?vista=calendario'], ['Panel Escudea', 'admin/?sol=nueva']] }
  };
  function tour() {
    var t; try { t = JSON.parse(sessionStorage.getItem('esc_tour') || 'null'); } catch (e) { t = null; }
    if (!t || !TOURS[t.k]) return;
    var T = TOURS[t.k], i = t.i, bar = document.createElement('nav');
    bar.className = 'tour-bar'; bar.setAttribute('aria-label', 'Recorrido de presentación');
    bar.innerHTML = '<span class="tb-k">' + ico('play') + T.n + '</span><span class="tb-s">Paso ' + (i + 1) + ' de ' + T.steps.length + ': <b>' + esc(T.steps[i][0]) + '</b></span>' +
      '<span class="tb-a">' + (i ? '<button type="button" data-tb="-1">' + ico('arrow-left') + 'Anterior</button>' : '') +
      (i < T.steps.length - 1 ? '<button type="button" class="nx" data-tb="1">Siguiente' + ico('arrow-right') + '</button>' : '<a class="nx" href="' + D + 'presentacion/#portales">Terminar' + ico('check') + '</a>') +
      '<button type="button" data-tb="x" aria-label="Salir del recorrido">' + ico('x') + '<span class="sr">Salir</span></button></span><span class="tb-p" aria-hidden="true"><i style="width:' + ((i + 1) / T.steps.length * 100) + '%"></i></span>';
    document.body.appendChild(bar); document.body.classList.add('has-tour');
    document.addEventListener('keydown', function (e) {
      if (e.altKey && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { var b = $('[data-tb="' + (e.key === 'ArrowRight' ? '1' : '-1') + '"]', bar); if (b) { e.preventDefault(); b.click(); } }
    });
    bar.addEventListener('click', function (e) {
      var x = e.target.closest('[data-tb]'); if (!x) return;
      if (x.dataset.tb === 'x') { sessionStorage.removeItem('esc_tour'); bar.parentNode.removeChild(bar); document.body.classList.remove('has-tour'); return; }
      var j = i + (+x.dataset.tb); sessionStorage.setItem('esc_tour', JSON.stringify({ k: t.k, i: j })); location.href = D + T.steps[j][1];
    });
  }
  function startTour(k) { sessionStorage.setItem('esc_tour', JSON.stringify({ k: k, i: 0 })); location.href = D + TOURS[k].steps[0][1]; }

  window.UI = { $: $, $$: $$, esc: esc, ico: ico, norm: norm, img: img, qp: qp, toast: toast, tabs: tabs, Sel: Sel, estela: estela, startTour: startTour, TOURS: TOURS, reduce: reduce, D: D, R: R };
  document.documentElement.classList.remove('no-js');
  fab(); tour();
})();
