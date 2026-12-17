(function () {
  var WA = 'https://wa.me/18097923061?text=';
  var IMG = 'assets/img/';
  var WHO = {
    bebe: { img: 't-vacunas-bebes-asesoria-escudea.webp', alt: 'Bebé sonriendo', t: 'Lo que suele tocarle a tu bebé', msg: 'mi bebé', v: [
      ['Hexavalente', 'Infanrix Hexa, Hexaxim'], ['Neumococo', 'Prevenar 20, Prevenar 13'], ['Rotavirus', 'Rotarix, RotaTeq'], ['Influenza', 'Desde los 6 meses']] },
    nino: { img: 't-vacunas-ninos-asesoria-escudea.webp', alt: 'Niños celebrando', t: 'Lo que suele tocarle a tu niño', msg: 'mi niño', v: [
      ['Triple viral (SRP)', 'Priorix'], ['Varicela', 'Varilrix, Varivax'], ['DPT y polio', 'Tetraxim'], ['Influenza', 'Influvac Tri, Vaxigrip']] },
    adolescente: { img: 't-vacunas-adolescentes-asesoria-escudea.webp', alt: 'Adolescente sonriendo', t: 'Lo que suele tocarle a un adolescente', msg: 'mi hijo adolescente', v: [
      ['Virus del papiloma (VPH)', 'Gardasil 9'], ['TDAP', 'Boostrix, Adacel'], ['Influenza', 'Influvac Tri, Vaxigrip'], ['Varicela', 'Si no la tiene']] },
    adulto: { img: 't-vacunas-adulto-joven-asesoria-escudea.webp', alt: 'Adulto joven sonriendo', t: 'Lo que suele tocarle a un adulto', msg: 'mí', v: [
      ['Influenza', 'Cada temporada'], ['TDAP', 'Boostrix, Adacel'], ['Hepatitis B', 'Por dosis'], ['VPH', 'Gardasil 9']] },
    mayor: { img: 't-vacunas-adultos-mayores-asesoria-escudea.webp', alt: 'Pareja de adultos mayores', t: 'Lo que suele tocarle a un adulto mayor', msg: 'un adulto mayor', v: [
      ['Herpes zóster', 'Shingrix'], ['Neumococo', 'Prevenar 20'], ['Influenza', 'Influvac Tri, Vaxigrip'], ['Virus sincicial respiratorio', 'Desde los 60 · Abrysvo']] },
    embarazada: { img: '1.jpg', alt: 'Mujer embarazada', t: 'Lo que suele tocarle en el embarazo', msg: 'mi embarazo', v: [
      ['TDAP', 'Boostrix, Adacel'], ['Influenza', 'Influvac Tri, Vaxigrip'], ['Virus sincicial respiratorio', 'Abrysvo, protege al bebé']] }
  };
  var VAX = [
    { n: 'Influenza', f: 'todas', tag: ['ninos', 'Toda la familia'], p: 'Desde los 6 meses, cada temporada.', b: 'Influvac Tri, Vaxigrip' },
    { n: 'Hexavalente', f: 'bebes', tag: ['bebes', 'Bebés'], p: 'Seis protecciones en una vacuna.', b: 'Infanrix Hexa, Hexaxim' },
    { n: 'Pentavalente', f: 'bebes', tag: ['bebes', 'Bebés'], p: 'Cinco protecciones en una aplicación.', b: 'Pentaxim' },
    { n: 'Neumococo', f: 'bebes adultos', tag: ['bebes', 'Bebés y +50'], p: 'Contra neumonía y meningitis.', b: 'Prevenar 20, Prevenar 13' },
    { n: 'Rotavirus', f: 'bebes', tag: ['bebes', 'Bebés'], p: 'Gotas por la boca contra la diarrea grave.', b: 'Rotarix, RotaTeq' },
    { n: 'Varicela', f: 'ninos', tag: ['ninos', 'Niños'], p: 'Desde el primer año de vida.', b: 'Varilrix, Varivax' },
    { n: 'Triple viral (SRP)', f: 'ninos', tag: ['ninos', 'Niños'], p: 'Sarampión, rubéola y paperas.', b: 'Priorix' },
    { n: 'DPT y polio', f: 'ninos', tag: ['ninos', 'Niños'], p: 'Refuerzo de difteria, tos ferina, tétanos y polio.', b: 'Tetraxim' },
    { n: 'TDAP', f: 'adolescentes adultos embarazo', tag: ['adolescentes', 'Adolescentes y adultos'], p: 'Tétanos, difteria y tos ferina.', b: 'Boostrix, Adacel' },
    { n: 'Virus del papiloma (VPH)', f: 'adolescentes adultos', tag: ['adolescentes', 'Adolescentes'], p: 'Previene el VPH. Dos o tres dosis.', b: 'Gardasil 9' },
    { n: 'Virus sincicial respiratorio', f: 'embarazo adultos', tag: ['embarazo', 'Embarazo y +60'], p: 'En el embarazo protege al bebé desde que nace.', b: 'Abrysvo' },
    { n: 'Herpes zóster', f: 'adultos', tag: ['adultos', 'Desde los 50'], p: 'Contra la culebrilla.', b: 'Shingrix' }
  ];

  // quién se vacuna
  var hImg = document.querySelector('[data-hero-img]'), carnet = document.querySelector('.carnet');
  var title = document.querySelector('[data-carnet-title]'), list = document.querySelector('[data-carnet-list]'), wa = document.querySelector('[data-carnet-wa]');
  document.querySelectorAll('.who-b').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = WHO[b.dataset.who];
      document.querySelectorAll('.who-b').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      hImg.style.opacity = '0';
      setTimeout(function () { hImg.src = IMG + d.img; hImg.alt = d.alt; hImg.style.opacity = '1'; }, 150);
      title.textContent = d.t;
      list.innerHTML = '';
      d.v.forEach(function (v) {
        var li = document.createElement('li'), n = document.createElement('b'), s = document.createElement('span');
        n.textContent = v[0]; s.textContent = v[1]; li.appendChild(n); li.appendChild(s); list.appendChild(li);
      });
      wa.href = WA + encodeURIComponent('Hola, quiero agendar vacunas para ' + d.msg);
      carnet.classList.remove('swap'); void carnet.offsetWidth; carnet.classList.add('swap');
      var q = document.querySelector('#reserva [name="quien"]'), order = ['bebe', 'nino', 'adolescente', 'adulto', 'mayor', 'embarazada'];
      if (q) { q.selectedIndex = order.indexOf(b.dataset.who); q.dispatchEvent(new Event('change')); }
    });
  });

  // vacunas con filtro
  var box = document.querySelector('[data-cards]');
  function render(f) {
    box.innerHTML = '';
    VAX.filter(function (v) { return f === 'todas' || v.f === 'todas' || v.f.split(' ').indexOf(f) > -1; }).forEach(function (v) {
      var a = document.createElement('article'); a.className = 'card';
      var tg = document.createElement('span'); tg.className = 'tag t-' + v.tag[0]; tg.textContent = v.tag[1];
      var h = document.createElement('h3'); h.textContent = v.n;
      var p = document.createElement('p'); p.textContent = v.p;
      var br = document.createElement('p'); br.className = 'brands'; br.innerHTML = '<b>Marcas:</b> '; br.appendChild(document.createTextNode(v.b));
      var btn = document.createElement('a'); btn.className = 'btn'; btn.textContent = 'Agendar';
      btn.href = WA + encodeURIComponent('Hola, quiero agendar la vacuna ' + v.n);
      [tg, h, p, br, btn].forEach(function (e) { a.appendChild(e); });
      box.appendChild(a);
    });
  }
  render('todas');
  document.querySelectorAll('[data-f]').forEach(function (c) {
    c.addEventListener('click', function () {
      document.querySelectorAll('[data-f]').forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      render(c.dataset.f);
    });
  });

  // sucursales
  var bImg = document.querySelector('[data-br-img]'), bCap = document.querySelector('[data-br-cap]'), bMap = document.querySelector('[data-br-map]');
  document.querySelectorAll('[data-br]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('[data-br]').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      var name = b.textContent.trim();
      bImg.style.opacity = '0';
      setTimeout(function () {
        bImg.src = IMG + b.dataset.br + (b.dataset.br === 'bellavista1002' ? '.png' : '.webp');
        bImg.alt = 'Fachada de la sucursal Escudea ' + name; bImg.style.opacity = '1';
      }, 150);
      bCap.textContent = 'Escudea ' + name;
      bMap.textContent = 'Cómo llegar a ' + name;
      bMap.href = 'https://www.google.com/maps/search/' + encodeURIComponent('Escudea ' + name + ' Santo Domingo');
    });
  });


  // ARS: buscar, elegir y agendar con el seguro
  var arsSel = '';
  (function () {
    var list = document.querySelector('.ars-l'), q = document.querySelector('[data-ars-q]'), out = document.querySelector('[data-ars-r]');
    if (!list) return;
    var btns = [].slice.call(list.querySelectorAll('.ars-b')), total = btns.length;
    var norm = function (t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\bars\b|seguros?|salud/g, '').replace(/\s+/g, ' ').trim(); };
    var tick = '<span class="tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>';
    var esc = function (t) { return t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    btns.forEach(function (b, i) { b.parentNode.style.setProperty('--i', i); });
    var pop = function () { out.classList.remove('pop'); void out.offsetWidth; out.classList.add('pop'); };
    var show = function (b) {
      var n = b.dataset.ars;
      arsSel = n;
      btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      list.classList.add('has-sel');
      out.innerHTML = '<div class="ok">' + tick + '<b>Sí, recibimos ' + esc(n) + '</b></div>' +
        '<p>Lleva tu carnet del seguro. Antes de vacunar te decimos qué cubre y cuánto te toca pagar.</p>' +
        '<div class="row"><a class="btn btn-lime" href="#reserva" data-ars-go>Agendar con ' + esc(n) + '</a>' +
        '<a class="btn btn-ghost-dark" target="_blank" rel="noopener" href="' + WA + encodeURIComponent('Hola, tengo ' + n + '. ¿Qué vacunas me cubre y cuánto me toca pagar?') + '">Ver cobertura</a></div>';
      pop();
    };
    var reset = function () {
      arsSel = '';
      btns.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      list.classList.remove('has-sel');
      out.innerHTML = '<p class="ars-r0">Recibimos ' + total + ' seguros. Elige el tuyo para ver cómo agendar.</p>';
    };
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('aria-pressed') === 'true') return reset();
        show(b);
        var r = out.getBoundingClientRect();
        if (r.top < 70 || r.bottom > innerHeight) out.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      });
    });
    out.addEventListener('click', function (e) {
      var go = e.target.closest('[data-ars-go]');
      if (!go) return;
      e.preventDefault();
      document.getElementById('reserva').scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(function () { var f = document.querySelector('#reserva .dd-btn, #reserva select'); f && f.focus({ preventScroll: true }); }, 500);
    });
    var none = document.createElement('li');
    none.className = 'ars-none'; none.hidden = true;
    list.appendChild(none);
    q.addEventListener('input', function () {
      var v = norm(q.value), shown = [];
      btns.forEach(function (b) { var ok = !v || norm(b.dataset.ars).indexOf(v) > -1; b.parentNode.hidden = !ok; if (ok) shown.push(b); });
      none.hidden = shown.length > 0;
      if (!shown.length) none.innerHTML = '<b>No la vemos en la lista.</b> <a target="_blank" rel="noopener" href="' + WA + encodeURIComponent('Hola, tengo ' + q.value.trim() + '. ¿La aceptan?') + '">Pregúntanos por WhatsApp</a> y te confirmamos al momento.';
      if (shown.length === 1 && v.length > 1) show(shown[0]);
    });
    q.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      var first = btns.filter(function (b) { return !b.parentNode.hidden; })[0];
      if (first) { show(first); first.focus(); }
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { list.classList.add('in'); io.disconnect(); } }, { threshold: .2 });
      io.observe(list);
    }
  })();

  // reserva rápida
  var rs = document.getElementById('reserva');
  rs.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = new FormData(rs);
    var donde = d.get('donde') === 'A domicilio' ? 'a domicilio' : 'en la sucursal ' + d.get('donde');
    window.open(WA + encodeURIComponent('Hola, quiero agendar una vacuna.\nPara: ' + d.get('quien') + '\nVacuna: ' + d.get('vacuna') + '\nDónde: ' + donde + (arsSel ? '\nARS: ' + arsSel : '')), '_blank', 'noopener');
  });

  // cotización de empresas por WhatsApp
  var f = document.getElementById('cotizar');
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = new FormData(f);
    window.open(WA + encodeURIComponent('Hola, quiero cotizar una jornada de vacunación.\nEmpresa: ' + d.get('empresa') +
      '\nContacto: ' + d.get('contacto') + '\nEmpleados: ' + d.get('empleados') + '\nVacunas: ' + d.get('vacunas')), '_blank', 'noopener');
  });
})();
