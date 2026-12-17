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

  // reserva rápida
  var rs = document.getElementById('reserva');
  rs.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = new FormData(rs);
    var donde = d.get('donde') === 'A domicilio' ? 'a domicilio' : 'en la sucursal ' + d.get('donde');
    window.open(WA + encodeURIComponent('Hola, quiero agendar una vacuna.\nPara: ' + d.get('quien') + '\nVacuna: ' + d.get('vacuna') + '\nDónde: ' + donde), '_blank', 'noopener');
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
