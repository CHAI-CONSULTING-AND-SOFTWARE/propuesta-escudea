(function () {
  var WA = 'https://wa.me/18097923061?text=';
  var WHO = {
    bebe: { cap: 'Para bebés de 0 a 12 meses', t: 'Lo que suele tocarle a tu bebé', msg: 'mi bebé', v: [
      ['Hexavalente', 'Infanrix Hexa, Hexaxim'], ['Neumococo', 'Prevenar 20, Prevenar 13'],
      ['Rotavirus', 'Rotarix, RotaTeq'], ['Influenza', 'Desde los 6 meses · Influvac Tri, Vaxigrip']] },
    nino: { cap: 'Para niños de 1 a 9 años', t: 'Lo que suele tocarle a tu niño', msg: 'mi niño', v: [
      ['Triple viral (SRP)', 'Priorix'], ['Varicela', 'Varilrix, Varivax'],
      ['DPT y polio', 'Tetraxim'], ['Influenza', 'Influvac Tri, Vaxigrip']] },
    adolescente: { cap: 'Para adolescentes de 10 a 18 años', t: 'Lo que suele tocarle a un adolescente', msg: 'mi hijo adolescente', v: [
      ['Virus del papiloma (VPH)', 'Gardasil 9'], ['TDAP', 'Boostrix, Adacel'],
      ['Influenza', 'Influvac Tri, Vaxigrip'], ['Varicela', 'Si no la tiene · Varilrix, Varivax']] },
    adulto: { cap: 'Para adultos de 19 a 49 años', t: 'Lo que suele tocarle a un adulto', msg: 'mí', v: [
      ['Influenza', 'Cada temporada · Influvac Tri, Vaxigrip'], ['TDAP', 'Boostrix, Adacel'],
      ['Hepatitis B', 'Por dosis'], ['Virus del papiloma (VPH)', 'Gardasil 9']] },
    mayor: { cap: 'Para adultos de 50 años o más', t: 'Lo que suele tocarle a un adulto mayor', msg: 'un adulto mayor', v: [
      ['Herpes zóster', 'Shingrix'], ['Neumococo', 'Prevenar 20'],
      ['Influenza', 'Influvac Tri, Vaxigrip'], ['Virus sincicial respiratorio', 'Desde los 60 · Abrysvo']] },
    embarazada: { cap: 'Para mamá y bebé en camino', t: 'Lo que suele tocarle en el embarazo', msg: 'mi embarazo', v: [
      ['TDAP', 'Boostrix, Adacel'], ['Influenza', 'Influvac Tri, Vaxigrip'],
      ['Virus sincicial respiratorio', 'Abrysvo, protege al bebé']] }
  };
  var CAPS = { vacunas: 'Salas pintadas para distraerlos', visita: 'Después de la vacuna', domicilio: 'También en tu casa' };

  var imgs = document.querySelectorAll('.stage-img');
  var cap = document.querySelector('[data-caption]');
  var current = 'bebe';
  function show(key, caption) {
    imgs.forEach(function (i) { i.classList.toggle('is-on', i.dataset.key === key); });
    if (cap && caption) cap.textContent = caption;
  }

  var carnet = document.querySelector('.carnet');
  var title = document.querySelector('[data-carnet-title]');
  var list = document.querySelector('[data-carnet-list]');
  var wa = document.querySelector('[data-carnet-wa]');
  document.querySelectorAll('.who-b').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.who, d = WHO[k];
      document.querySelectorAll('.who-b').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      current = k;
      title.textContent = d.t;
      list.innerHTML = '';
      d.v.forEach(function (v) {
        var li = document.createElement('li'), n = document.createElement('b'), s = document.createElement('span');
        n.textContent = v[0]; s.textContent = v[1]; li.appendChild(n); li.appendChild(s); list.appendChild(li);
      });
      wa.href = WA + encodeURIComponent('Hola, quiero agendar vacunas para ' + d.msg);
      carnet.classList.remove('swap'); void carnet.offsetWidth; carnet.classList.add('swap');
      show(k, d.cap);
    });
  });

  // la foto fija acompaña cada sección
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var k = e.target.dataset.stage;
        if (k === 'hero') show(current, WHO[current].cap); else show(k, CAPS[k]);
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('[data-stage]').forEach(function (s) { io.observe(s); });

    var rv = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.querySelectorAll(':scope > .rv'), el) : 0;
        el.style.transitionDelay = Math.max(0, sib) * 75 + 'ms';
        el.classList.add('in'); rv.unobserve(el);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(function (el) { rv.observe(el); });
  } else {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
  }

  // sucursales
  var bImg = document.querySelector('[data-br-img]'), bCap = document.querySelector('[data-br-cap]'), bMap = document.querySelector('[data-br-map]');
  document.querySelectorAll('.br-b').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.br-b').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      var name = b.textContent.trim();
      bImg.style.opacity = '0';
      setTimeout(function () {
        bImg.src = 'assets/img/' + b.dataset.br + (b.dataset.br === 'bellavista1002' ? '.png' : '.webp');
        bImg.alt = 'Fachada de la sucursal Escudea ' + name;
        bImg.style.opacity = '1';
      }, 180);
      bCap.textContent = 'Escudea ' + name;
      bMap.textContent = 'Cómo llegar a ' + name;
      bMap.href = 'https://www.google.com/maps/search/' + encodeURIComponent('Escudea ' + name + ' Santo Domingo');
    });
  });

  // cotización de empresas: sale por WhatsApp con los datos
  var f = document.getElementById('cotizar');
  if (f) f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var d = new FormData(f);
    var t = 'Hola, quiero cotizar una jornada de vacunación.\nEmpresa: ' + d.get('empresa') + '\nContacto: ' + d.get('contacto') +
      '\nEmpleados: ' + d.get('empleados') + '\nVacunas: ' + d.get('vacunas');
    window.open(WA + encodeURIComponent(t), '_blank', 'noopener');
  });
})();
