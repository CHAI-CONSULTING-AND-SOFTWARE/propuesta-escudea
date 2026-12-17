(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var st = { name: (U.qp.get('n') || '').slice(0, 20), stk: ['estrella'], stars: 5, flip: {} }, cur = 0, voice = false, breath = null;
  var who = function () { return st.name.trim() ? esc(st.name.trim()) : ''; };
  var hi = function (p) { return who() ? p + ', ' + who() : p; };
  var ROOMS = [['v2/img/svc-sucursal.webp', 'La sala de espera', 'Tiene dibujos, colores y un lugar para sentarte con tu familia.'], ['assets/img/t-escudea6.webp', 'El cuarto de vacunas', 'Hay una camita, peluches y una tele con dibujitos.'], ['digital/img/fotos/sala-sarasota.webp', 'Nuestras sucursales', 'Todas están pensadas para que te sientas cómodo.']];
  var CREW = [['L', 'Luz Manitos de Seda', 'Le encanta contar chistes.', '#D7F0EE'], ['M', 'Marisol Manitos de Seda', 'Siempre tiene una curita de colores.', '#FFE3EA'], ['D', 'Daniela Manitos de Seda', 'Te explica todo con calma.', '#E4F4C4']];
  var CARDS = [['syringe', 'Puede que sientas un pinchacito', 'Dura poquito. Si te duele, puedes decirlo.'], ['heart', 'Llorar está bien', 'Nadie se enoja. Te abrazamos y esperamos contigo.'], ['users', 'No estás solo', 'Quien te acompaña puede tomarte la mano.'], ['bandage', 'Una curita de colores', 'Al final te ponemos tu curita y ¡a celebrar!']];
  var POSE = ['saluda', 'tarjeta', 'saluda', 'corazon', 'corazon', 'estrella'];
  var S = [
    { t: '¡Hola! Soy Estela', say: function () { return hi('Bienvenido a tu aventura') + '. Soy Estela Manitos de Seda y hoy te voy a contar cómo será tu visita a Escudea.'; },
      act: function () { return '<div class="fld sc-name"><label for="kn">¿Cómo te llamas? <small>(opcional)</small></label><input class="inp" id="kn" maxlength="20" autocomplete="off" placeholder="Un nombre de juego" value="' + esc(st.name) + '"></div>'; } },
    { t: 'Conoce el centro', say: function () { return 'Mira, este es Escudea. Toca cada foto para conocer un lugar.'; },
      act: function () { return '<div class="rooms">' + ROOMS.map(function (r, i) { return '<button type="button" class="room' + (st.flip['r' + i] ? ' on' : '') + '" data-flip="r' + i + '" aria-pressed="' + !!st.flip['r' + i] + '"><img src="' + U.img(r[0]) + '" alt="" loading="lazy"><b>' + r[1] + '</b><span>' + r[2] + '</span></button>'; }).join('') + '</div>'; } },
    { t: 'Las enfermeras Manitos de Seda', say: function () { return 'Ellas son mis compañeras. Te cuidan con manos suaves y mucho cariño. Saluda a cada una.'; },
      act: function () { return '<div class="crew2">' + CREW.map(function (c, i) { return '<button type="button" class="nurse2' + (st.flip['c' + i] ? ' on' : '') + '" data-flip="c' + i + '" aria-pressed="' + !!st.flip['c' + i] + '"><span class="av xl" style="background:' + c[3] + '">' + c[0] + '</span><b>' + c[1] + '</b><span>' + (st.flip['c' + i] ? '¡Hola! ' + c[2] : 'Toca para saludar') + '</span></button>'; }).join('') + '</div><p class="note">' + U.ico('info') + 'Nombres de ejemplo. En producción se mostrarían las enfermeras autorizadas por Escudea.</p>'; } },
    { t: 'Respiremos juntos', say: function () { return 'Cuando sientas nervios, respira conmigo: huele una flor por la nariz… y sopla una vela despacito.'; },
      act: function () { return '<div class="breath"><div class="b-circ" data-bc><span data-bl>Toca «Empezar»</span></div><button type="button" class="btn btn-lime btn-sm" data-breath>' + U.ico('play') + 'Empezar</button></div>'; } },
    { t: 'Lo que puede pasar', say: function () { return 'Te cuento la verdad, sin sorpresas. Toca cada tarjeta.'; },
      act: function () { return '<div class="cards">' + CARDS.map(function (c, i) { var on = st.flip['k' + i]; return '<button type="button" class="fcard' + (on ? ' on' : '') + '" data-flip="k' + i + '" aria-pressed="' + !!on + '">' + U.ico(c[0]) + '<b>' + c[1] + '</b><span>' + (on ? c[2] : 'Toca para saber más') + '</span></button>'; }).join('') + '</div>'; } },
    { t: '¡A celebrar!', say: function () { return (who() ? '¡' + who() + ', ' : '¡') + 'viniste y eso ya es ser valiente! No importa si tuviste miedo o si lloraste: todos merecen celebrarse.'; },
      act: function () {
        return '<p class="sc-k">Elige hasta 3 stickers</p><div class="stk-pick big" role="group" aria-label="Stickers">' + E.STICKERS.map(function (s) { return '<button type="button" class="stk" aria-pressed="' + (st.stk.indexOf(s.k) > -1) + '" data-k="' + s.k + '" style="--c:' + s.c + '" aria-label="' + esc(s.n) + '">' + U.ico(s.ico) + '</button>'; }).join('') + '</div>' +
          '<p class="sc-k">Tus estrellas</p><div class="stars-pick" role="radiogroup" aria-label="Estrellas">' + [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" role="radio" class="' + (i <= st.stars ? 'on' : '') + '" aria-checked="' + (i === st.stars) + '" aria-label="' + i + ' estrellas" data-s="' + i + '">' + U.ico('star') + '</button>'; }).join('') + '</div>' +
          '<a class="btn btn-lime" style="margin-top:18px" href="' + U.D + 'valentia/?n=' + encodeURIComponent(st.name.trim()) + '&st=' + st.stk.join(',') + '&e=' + st.stars + '">' + U.ico('award') + 'Crear mi reconocimiento</a>';
      } }
  ];
  var sc = $('[data-scene]'), dots = $('[data-dots]');
  function speak(t) {
    if (!voice || !('speechSynthesis' in window)) return;
    speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g, '')); u.lang = 'es-DO'; u.rate = .95;
    var v = speechSynthesis.getVoices().find(function (x) { return /^es/i.test(x.lang); }); if (v) u.voice = v; speechSynthesis.speak(u);
  }
  function confetti() {
    if (U.reduce) return;
    var box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    var col = ['#C2E76B', '#5D9FCB', '#F2B705', '#F2789A', '#8ECFCB'];
    for (var i = 0; i < 40; i++) { var p = document.createElement('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = col[i % 5]; p.style.animationDelay = (Math.random() * .4) + 's'; p.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)'; box.appendChild(p); }
    sc.appendChild(box); setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 2200);
  }
  function stopBreath() { if (breath) { clearInterval(breath); breath = null; } }
  function render(focus, dir) {
    stopBreath();
    var s = S[cur];
    dots.innerHTML = S.map(function (x, i) { return '<li><button type="button" data-go="' + i + '" aria-label="Escena ' + (i + 1) + ': ' + x.t + '"' + (i === cur ? ' aria-current="step"' : '') + ' class="' + (i < cur ? 'done' : '') + '"></button></li>'; }).join('');
    $('[data-sc-n]').textContent = 'Escena ' + (cur + 1) + ' de ' + S.length;
    $('[data-sc-t]').textContent = s.t; $('[data-sc-say]').innerHTML = s.say(); $('[data-sc-act]').innerHTML = s.act();
    sc.dataset.i = cur;
    var im = $('[data-sc-img]'), src = U.D + 'img/estela/' + POSE[cur] + '.webp';
    if (im.getAttribute('src') !== src) { im.classList.add('sw'); setTimeout(function () { im.setAttribute('src', src); im.classList.remove('sw'); }, U.reduce ? 0 : 180); }
    $('[data-prev]').style.visibility = cur ? 'visible' : 'hidden';
    $('[data-next]').style.visibility = cur < S.length - 1 ? 'visible' : 'hidden';
    $('[data-next-t]').textContent = cur === 0 ? '¡Vamos!' : 'Siguiente';
    sc.classList.remove('in-l', 'in-r'); void sc.offsetWidth; sc.classList.add(dir < 0 ? 'in-l' : 'in-r');
    var n = $('#kn'); if (n) n.addEventListener('input', function () { st.name = n.value; $('[data-sc-say]').innerHTML = S[0].say(); });
    if (cur === S.length - 1) confetti();
    speak(s.say());
    if (focus) $('[data-sc-t]').focus();
  }
  function go(i) { var d = i - cur; cur = Math.max(0, Math.min(S.length - 1, i)); render(true, d); }
  sc.addEventListener('click', function (e) {
    var f = e.target.closest('[data-flip]'), k = e.target.closest('[data-k]'), s = e.target.closest('[data-s]'), b = e.target.closest('[data-breath]'), g = e.target.closest('[data-go]');
    if (g) return go(+g.dataset.go);
    if (f) { st.flip[f.dataset.flip] = !st.flip[f.dataset.flip]; var id = f.dataset.flip; $('[data-sc-act]').innerHTML = S[cur].act(); $('[data-flip="' + id + '"]').focus(); }
    if (k) { var i = st.stk.indexOf(k.dataset.k); if (i > -1) st.stk.splice(i, 1); else if (st.stk.length < 3) st.stk.push(k.dataset.k); else U.toast('Puedes elegir hasta 3 stickers.'); $('[data-sc-act]').innerHTML = S[cur].act(); $('[data-k="' + k.dataset.k + '"]').focus(); }
    if (s) { st.stars = +s.dataset.s; $('[data-sc-act]').innerHTML = S[cur].act(); $('[data-s="' + st.stars + '"]').focus(); }
    if (b) {
      stopBreath(); var c = $('[data-bc]'), l = $('[data-bl]'), n = 0, ph = ['Huele la flor… 1, 2, 3', 'Sopla la vela… 1, 2, 3'];
      var tick = function () { if (n >= 6) { stopBreath(); c.classList.remove('in', 'out'); l.textContent = '¡Muy bien! Lo hiciste genial.'; speak(l.textContent); return; } var inh = n % 2 === 0; c.classList.toggle('in', inh); c.classList.toggle('out', !inh); l.textContent = ph[n % 2]; n++; };
      tick(); breath = setInterval(tick, 3200);
    }
  });
  sc.addEventListener('keydown', function (e) {
    var r = e.target.closest('[role="radio"]'); if (!r || ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].indexOf(e.key) < 0) return;
    var g = $$('[role="radio"]', r.parentNode), i = g.indexOf(r); e.preventDefault(); g[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + g.length) % g.length].click();
  });
  $('[data-next]').addEventListener('click', function () { go(cur + 1); });
  $('[data-prev]').addEventListener('click', function () { go(cur - 1); });
  var vb = $('[data-voice]');
  if (!('speechSynthesis' in window)) vb.hidden = true;
  vb.addEventListener('click', function () { voice = !voice; vb.setAttribute('aria-pressed', voice); vb.querySelector('span').textContent = voice ? 'Narración activada' : 'Escuchar a Estela'; if (voice) speak(S[cur].say()); else speechSynthesis.cancel(); });
  ['tarjeta', 'corazon', 'estrella'].forEach(function (p) { var i = new Image(); i.src = U.D + 'img/estela/' + p + '.webp'; });
  render(false, 1);
})();
