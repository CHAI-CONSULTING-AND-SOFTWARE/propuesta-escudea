/* Estela anfitriona: saludo de 5 s, una vez por sesión, con voz opcional */
(function () {
  var U = UI, $ = U.$;
  var host = $('[data-host]'); if (!host) return;
  var msg = $('[data-host-msg]', host), vb = $('[data-host-voice]', host), rb = $('[data-host-replay]', host);
  var L1 = '¡Hola, qué bueno verte por aquí! Soy Estela Manitos de Seda.';
  var L2 = 'Bienvenido a Escudea. ¿En qué te puedo ayudar hoy?';
  var timers = [], voice = sessionStorage.getItem('esc_voz') === '1';
  var canSpeak = 'speechSynthesis' in window;
  if (!canSpeak) vb.hidden = true;
  vb.setAttribute('aria-pressed', voice);
  function pickVoice() {
    var vs = speechSynthesis.getVoices().filter(function (v) { return /^es/i.test(v.lang); });
    var pref = ['es-DO', 'es-US', 'es-419', 'es-MX', 'es-PR', 'es-CO', 'es-ES'];
    var fem = /(dalia|paulina|sabina|helena|laura|luc[ií]a|elvira|paloma|m[oó]nica|camila|valentina|female|mujer|google español de estados unidos)/i;
    for (var i = 0; i < pref.length; i++) {
      var c = vs.filter(function (v) { return v.lang.replace('_', '-').toLowerCase() === pref[i].toLowerCase(); });
      var f = c.find(function (v) { return fem.test(v.name); }) || c[0];
      if (f) return f;
    }
    return vs.find(function (v) { return fem.test(v.name); }) || vs[0] || null;
  }
  function speak() {
    if (!voice || !canSpeak) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(L1 + ' ' + L2), v = pickVoice();
    u.lang = v ? v.lang : 'es-DO'; if (v) u.voice = v; u.rate = .96; u.pitch = 1.08;
    speechSynthesis.speak(u);
  }
  function clear() { timers.forEach(clearTimeout); timers = []; }
  function play() {
    clear();
    host.classList.remove('play', 'done', 'l1', 'l2');
    if (U.reduce) { host.classList.add('done', 'l1', 'l2'); msg.textContent = L1 + ' ' + L2; speak(); return; }
    void host.offsetWidth;
    msg.textContent = '';
    host.classList.add('play');
    timers.push(setTimeout(function () { host.classList.add('l1'); msg.textContent = L1; }, 800));
    timers.push(setTimeout(function () { host.classList.add('l2'); msg.textContent = L1 + ' ' + L2; }, 2600));
    timers.push(setTimeout(function () { host.classList.remove('play'); host.classList.add('done'); }, 5000));
    speak();
  }
  rb.addEventListener('click', play);
  vb.addEventListener('click', function () {
    voice = !voice; vb.setAttribute('aria-pressed', voice); sessionStorage.setItem('esc_voz', voice ? '1' : '0');
    $('span', vb).textContent = voice ? 'Voz activada' : 'Escuchar';
    if (voice) speak(); else if (canSpeak) speechSynthesis.cancel();
  });
  if (voice) $('span', vb).textContent = 'Voz activada';
  if (canSpeak && speechSynthesis.onvoiceschanged !== undefined) speechSynthesis.onvoiceschanged = function () {};
  /* una vez por sesión (en la vista previa de la presentación no cuenta) */
  var embedded = window.self !== window.top;
  if (embedded || sessionStorage.getItem('esc_hola')) { host.classList.add('done', 'l1', 'l2'); msg.textContent = L1 + ' ' + L2; }
  else {
    /* el saludo empieza cuando Estela está a la vista (en móvil queda debajo del texto) */
    var go = function () { sessionStorage.setItem('esc_hola', '1'); setTimeout(play, 250); };
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); go(); } }, { threshold: .5 }); io.observe($('.host-fig', host)); } else go();
  }
  /* una sola Estela en la primera pantalla: el acceso flotante aparece al salir del héroe */
  var fab = $('.fab-estela');
  if (fab && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var vis = en[0].isIntersecting;
      document.body.classList.toggle('host-on', vis);
      fab.tabIndex = vis ? -1 : 0; fab.setAttribute('aria-hidden', vis ? 'true' : 'false');
    }, { threshold: .15 }).observe(host);
  }
})();
