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
    { n: 'Influenza', img: 't-escudea4.webp', f: 'todas', tag: ['ninos', 'Toda la familia'], p: 'Desde los 6 meses, cada temporada.', b: 'Influvac Tri, Vaxigrip' },
    { n: 'Hexavalente', img: 't-vacunas-bebes-asesoria-escudea.webp', f: 'bebes', tag: ['bebes', 'Bebés'], p: 'Seis protecciones en una vacuna.', b: 'Infanrix Hexa, Hexaxim' },
    { n: 'Pentavalente', img: 't-vacunas-bebes-asesoria-escudea.webp', f: 'bebes', tag: ['bebes', 'Bebés'], p: 'Cinco protecciones en una aplicación.', b: 'Pentaxim' },
    { n: 'Neumococo', img: 't-vacunas-adultos-mayores-asesoria-escudea.webp', f: 'bebes adultos', tag: ['bebes', 'Bebés y +50'], p: 'Contra neumonía y meningitis.', b: 'Prevenar 20, Prevenar 13' },
    { n: 'Rotavirus', img: 't-vacunas-bebes-asesoria-escudea.webp', f: 'bebes', tag: ['bebes', 'Bebés'], p: 'Gotas por la boca contra la diarrea grave.', b: 'Rotarix, RotaTeq' },
    { n: 'Varicela', img: 't-vacunas-ninos-asesoria-escudea.webp', f: 'ninos', tag: ['ninos', 'Niños'], p: 'Desde el primer año de vida.', b: 'Varilrix, Varivax' },
    { n: 'Triple viral (SRP)', img: 't-vacunas-ninos-asesoria-escudea.webp', f: 'ninos', tag: ['ninos', 'Niños'], p: 'Sarampión, rubéola y paperas.', b: 'Priorix' },
    { n: 'DPT y polio', img: 't-vacunas-ninos-asesoria-escudea.webp', f: 'ninos', tag: ['ninos', 'Niños'], p: 'Refuerzo de difteria, tos ferina, tétanos y polio.', b: 'Tetraxim' },
    { n: 'TDAP', img: 't-vacunas-adolescentes-asesoria-escudea.webp', f: 'adolescentes adultos embarazo', tag: ['adolescentes', 'Adolescentes y adultos'], p: 'Tétanos, difteria y tos ferina.', b: 'Boostrix, Adacel' },
    { n: 'Virus del papiloma (VPH)', img: 't-vacunas-adolescentes-asesoria-escudea.webp', f: 'adolescentes adultos', tag: ['adolescentes', 'Adolescentes'], p: 'Previene el VPH. Dos o tres dosis.', b: 'Gardasil 9' },
    { n: 'Virus sincicial respiratorio', img: '1.jpg', f: 'embarazo adultos', tag: ['embarazo', 'Embarazo y +60'], p: 'En el embarazo protege al bebé desde que nace.', b: 'Abrysvo' },
    { n: 'Herpes zóster', img: 't-vacunas-adultos-mayores-asesoria-escudea.webp', f: 'adultos', tag: ['adultos', 'Desde los 50'], p: 'Contra la culebrilla.', b: 'Shingrix' }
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

  // vacunas: lista + detalle
  var vxL = document.querySelector('[data-vx-l]'), vxD = document.querySelector('[data-vx-d]'), vxCur = null;
  function vxShow(v, li) {
    vxCur = v;
    [].forEach.call(vxL.querySelectorAll('.vx-i'), function (x) { x.setAttribute('aria-pressed', x === li ? 'true' : 'false'); });
    var brands = v.b.split(', ').map(function (m) { return '<li>' + m + '</li>'; }).join('');
    vxD.innerHTML =
      '<div class="vx-ph"><img src="assets/img/' + v.img + '" alt="" width="600" height="400"></div>' +
      '<div class="vx-tx"><span class="tag t-' + v.tag[0] + '">' + v.tag[1] + '</span>' +
      '<h3>' + v.n + '</h3><p>' + v.p + '</p>' +
      '<p class="vx-mk">Marcas que aplicamos</p><ul class="vx-br">' + brands + '</ul>' +
      '<ul class="vx-wh"><li>En nuestras 8 sucursales o en tu casa</li><li>Aplicada por enfermeras de pediatría</li><li>Te recordamos la próxima dosis por WhatsApp</li></ul>' +
      '<div class="vx-ac"><a class="btn btn-lime" href="#reserva" data-vx-go>Agendar ' + (v.n.length > 14 ? 'esta vacuna' : v.n) + '</a>' +
      '<a class="btn btn-ghost-dark" target="_blank" rel="noopener" href="' + WA + encodeURIComponent('Hola, ¿cuál es el precio de la vacuna ' + v.n + ' y si mi ARS la cubre?') + '">Precio y ARS</a></div></div>';
    vxD.classList.remove('pop'); void vxD.offsetWidth; vxD.classList.add('pop');
  }
  function render(f) {
    vxL.innerHTML = '';
    var list = VAX.filter(function (v) { return f === 'todas' || v.f === 'todas' || v.f.split(' ').indexOf(f) > -1; });
    list.forEach(function (v) {
      var li = document.createElement('li');
      var b = document.createElement('button'); b.type = 'button'; b.className = 'vx-i'; b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="vx-n"></span><span class="vx-b"></span>';
      b.querySelector('.vx-n').textContent = v.n; b.querySelector('.vx-b').textContent = v.b;
      b.addEventListener('click', function () {
        vxShow(v, b);
        if (matchMedia('(max-width:820px)').matches) { var r = vxD.getBoundingClientRect(); if (r.top < 70 || r.top > innerHeight * .6) vxD.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
      li.appendChild(b); vxL.appendChild(li);
    });
    var keep = vxCur && list.indexOf(vxCur) > -1 ? list.indexOf(vxCur) : 0;
    vxShow(list[keep], vxL.querySelectorAll('.vx-i')[keep]);
  }
  render('todas');
  vxD.addEventListener('click', function (e) {
    if (!e.target.closest('[data-vx-go]')) return;
    e.preventDefault();
    var sel = document.querySelector('#reserva [name="vacuna"]');
    [].forEach.call(sel.options, function (o, i) { if (o.text === vxCur.n) sel.selectedIndex = i; });
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    document.getElementById('reserva').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.querySelectorAll('[data-f]').forEach(function (c) {
    c.addEventListener('click', function () {
      document.querySelectorAll('[data-f]').forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      render(c.dataset.f);
      c.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  });

  // sucursales: lista + detalle
  var BR = [
    { n: 'Piantini', z: 'Distrito Nacional', img: 'piantini.webp', a: 'Max Henríquez Ureña 83, Plaza Morichal, local 10-A', m: 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunacion+Piantini/@18.4714286,-69.9395894,17z' },
    { n: 'Bella Vista 307', z: 'Distrito Nacional', img: 'bellavista.webp', a: 'Av. Rómulo Betancourt 316, Plaza Nicole, local 308. Entre la Pedro A. Bobea y la Higuemota', m: 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunacion+Infantil+-+Bella+Vista/@18.457517,-69.9401215,17z' },
    { n: 'Sarasota 100', z: 'Distrito Nacional', img: 'bellavista1002.png', a: 'Av. Sarasota esq. calle Recodo, Plaza Sarasota 100 Business Center, local 302, Bella Vista', m: 'https://maps.app.goo.gl/9pXvLUEUrQ14Whf86' },
    { n: 'Arroyo Hondo', z: 'Distrito Nacional', img: 'arroyohondo.webp', a: 'C/ Wilfredo García esq. Juan Mejía Cotes, Plaza Patio Chiquito, local 4. Al lado del Supermercado Nacional', m: 'https://maps.app.goo.gl/xqLYHndfo18BbUv8A' },
    { n: 'Patio Colombia', z: 'Distrito Nacional', img: 'patiocolombia.webp', a: 'Av. República de Colombia esq. Av. de la Realeza, Patio Colombia, local 20', m: 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunaci%C3%B3n+Infantil+-+Patio+Colombia/@18.5066721,-69.9841462,17z' },
    { n: 'Alameda', z: 'Santo Domingo Oeste', img: 'alameda.webp', a: 'Cuadra Alameda, local 3. Prol. Av. 27 de Febrero, cerca del km 13 de la Duarte', m: 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunaci%C3%B3n+-+Alameda/@18.4989078,-69.9995046,17z' },
    { n: 'Luperón', z: 'Santo Domingo Oeste', img: 'luperon.webp', a: 'Av. Luperón casi esq. Gustavo Mejía Ricart, Multiplaza Sirena Luperón, local 23', m: 'https://maps.app.goo.gl/ZSGYhSXQqVDFreYE9' },
    { n: 'San Isidro', z: 'Santo Domingo Este', img: 'sanisidro.webp', a: 'Autopista Rafael Tomás Fernández Domínguez, Plaza La Cuadra, 2do nivel', m: 'https://maps.app.goo.gl/rVPrSJczXYUC6s8z8' }
  ];
  (function () {
    var L = document.querySelector('[data-br-l]'), D = document.querySelector('[data-br-d]'), cur = null;
    if (!L) return;
    function show(v, btn) {
      cur = v;
      [].forEach.call(L.querySelectorAll('.vx-i'), function (x) { x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'); });
      D.innerHTML = '<div class="vx-ph"><img src="' + IMG + v.img + '" alt="Fachada de la sucursal Escudea ' + v.n + '" width="401" height="386"></div>' +
        '<div class="vx-tx"><span class="tag t-bebes">' + v.z + '</span><h3>Escudea ' + v.n + '</h3><p>' + v.a + '</p>' +
        '<ul class="br-h"><li><b>Lun. a vie.</b><span>8 a. m. – 5 p. m.</span></li><li><b>Sábados</b><span>8:30 a. m. – 4 p. m.</span></li><li><b>Domingos</b><span>Cerrado</span></li></ul>' +
        '<div class="vx-ac"><a class="btn btn-lime" href="#reserva" data-br-go>Agendar aquí</a>' +
        '<a class="btn btn-ghost-dark" target="_blank" rel="noopener" href="' + v.m + '">Cómo llegar</a></div></div>';
      D.classList.remove('pop'); void D.offsetWidth; D.classList.add('pop');
    }
    BR.forEach(function (v, i) {
      var li = document.createElement('li');
      var b = document.createElement('button'); b.type = 'button'; b.className = 'vx-i'; b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="vx-n"></span><span class="vx-b"></span>';
      b.querySelector('.vx-n').textContent = v.n; b.querySelector('.vx-b').textContent = v.z;
      b.addEventListener('click', function () {
        show(v, b);
        if (matchMedia('(max-width:820px)').matches) { var r = D.getBoundingClientRect(); if (r.top < 70 || r.top > innerHeight * .6) D.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
      li.appendChild(b); L.appendChild(li);
      if (!i) show(v, b);
    });
    D.addEventListener('click', function (e) {
      if (!e.target.closest('[data-br-go]')) return;
      e.preventDefault();
      var sel = document.querySelector('#reserva [name="donde"]');
      [].forEach.call(sel.options, function (o, i) { if (o.text === cur.n) sel.selectedIndex = i; });
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      document.getElementById('reserva').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  })();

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
