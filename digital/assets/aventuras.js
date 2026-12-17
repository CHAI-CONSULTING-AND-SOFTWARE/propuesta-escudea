(function () {
  var E = ESC, U = UI, $ = U.$, $$ = U.$$, esc = U.esc;
  var st = { name: '', feel: null, stk: ['estrella'], stars: 5 }, cur = 0;
  var who = function () { return st.name.trim() ? esc(st.name.trim()) : 'amiguito'; };
  var FEEL = [
    { k: 'feliz', n: 'Contento', ico: 'smile', say: '¡Qué bueno! Me encanta verte con esa sonrisa.' },
    { k: 'nervios', n: 'Con nervios', ico: 'meh', say: 'Es normal sentir nervios. Vamos a respirar juntos, despacito, como si soplaras una vela.' },
    { k: 'miedo', n: 'Con miedo', ico: 'frown', say: 'Gracias por contármelo. Sentir miedo está bien. Mamá, papá o quien te acompañe estará contigo todo el tiempo.' },
    { k: 'llorar', n: 'Con ganas de llorar', ico: 'heart', say: 'Si tienes ganas de llorar, puedes llorar. Llorar también está bien, y aquí te cuidamos con mucho cariño.' }
  ];
  var VISIT = [['home', 'Llegas con tu familia', 'Te recibimos en una sala llena de colores.'], ['users', 'Te sientas con quien te acompaña', 'Puedes estar en sus brazos o tomarle la mano.'], ['shield', 'La enfermera limpia tu bracito', 'Se siente fresquito.'], ['syringe', 'Un pinchacito rápido', 'Puede que lo sientas. Dura poquito, y si duele o lloras, está bien.'], ['bandage', 'Tu curita de colores', 'Y listo: ¡a celebrar!']];
  var STEPS = [
    { t: '¡Hola! Bienvenido a tu aventura', say: function () { return '¡Hola! Soy Estela Manitos de Seda. Hoy te voy a contar cómo será tu visita a Escudea.'; },
      body: function () { return '<div class="fld" style="max-width:380px"><label for="kn">¿Cómo te llamas?</label><input class="inp" id="kn" maxlength="20" autocomplete="off" placeholder="Escribe tu nombre" value="' + esc(st.name) + '" aria-describedby="kn-h"><small id="kn-h" class="note">En esta demostración, usa un nombre de juego.</small></div>'; } },
    { t: 'Así será tu visita', say: function () { return 'Mira, ' + who() + ', te cuento paso a paso lo que va a pasar. Así no hay sorpresas.'; },
      body: function () { return '<ol class="visit">' + VISIT.map(function (v) { return '<li>' + U.ico(v[0]) + '<b>' + v[1] + '</b><span>' + v[2] + '</span></li>'; }).join('') + '</ol>'; } },
    { t: 'Conoce a las Manitos de Seda', say: function () { return 'Ellas son mis compañeras, las enfermeras Manitos de Seda. Te van a cuidar con mucho cariño.'; },
      body: function () {
        return '<div class="crew"><figure class="ex"><span class="av xl" style="background:#D7F0EE">K</span><figcaption><b>Karina Manitos de Seda</b><small>Ejemplo conceptual de perfil · «Te esperamos con calma y cariño.»</small></figcaption></figure>' +
          '<figure><img src="' + U.img('assets/img/t-escudea4.webp') + '" alt="Enfermera de Escudea vacunando a una niña" width="401" height="386"><figcaption><b>Equipo Manitos de Seda</b><small>Nombre y sucursal: pendientes de autorización</small></figcaption></figure>' +
          '<figure><img src="' + U.img('assets/img/t-escudea51.webp') + '" alt="Enfermera de Escudea vacuna a una adulta" width="426" height="545"><figcaption><b>Equipo Manitos de Seda</b><small>Nombre y sucursal: pendientes de autorización</small></figcaption></figure>' +
          '</div>';
      } },
    { t: '¿Cómo te sientes hoy?', say: function () { var f = FEEL.find(function (x) { return x.k === st.feel; }); return f ? f.say : 'Cuéntame cómo te sientes. Cualquier respuesta está bien.'; },
      body: function () { return '<div class="feel" role="radiogroup" aria-label="¿Cómo te sientes?">' + FEEL.map(function (f) { return '<button type="button" role="radio" aria-checked="' + (st.feel === f.k) + '" data-f="' + f.k + '">' + U.ico(f.ico) + '<span>' + f.n + '</span></button>'; }).join('') + '</div>'; } },
    { t: 'Elige tus stickers y estrellas', say: function () { return '¡Ahora lo más divertido! Elige hasta 3 stickers y tus estrellas.'; },
      body: function () {
        return '<div class="stk-pick big" role="group" aria-label="Stickers">' + E.STICKERS.map(function (s) { return '<button type="button" class="stk" aria-pressed="' + (st.stk.indexOf(s.k) > -1) + '" data-k="' + s.k + '" style="--c:' + s.c + '" aria-label="' + esc(s.n) + '">' + U.ico(s.ico) + '</button>'; }).join('') + '</div>' +
          '<div class="stars-pick" role="radiogroup" aria-label="Estrellas" style="margin-top:18px">' + [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" role="radio" class="' + (i <= st.stars ? 'on' : '') + '" aria-checked="' + (i === st.stars) + '" aria-label="' + i + ' estrellas" data-s="' + i + '">' + U.ico('star') + '</button>'; }).join('') + '</div>';
      } },
    { t: '¡Eres muy valiente!', say: function () { return who() === 'amiguito' ? '¡Lo lograste! Viniste, y eso ya es ser valiente.' : '¡' + who() + ', lo lograste! Viniste, y eso ya es ser valiente.'; },
      body: function () {
        return '<div class="award"><div class="stk-row">' + st.stk.map(function (k) { var s = E.STICKERS.find(function (x) { return x.k === k; }); return '<span class="stk on" style="--c:' + s.c + '">' + U.ico(s.ico) + '</span>'; }).join('') + '</div>' +
          '<div class="stars" style="justify-content:center;margin:10px 0">' + new Array(st.stars + 1).join(U.ico('star')) + '</div>' +
          '<p>No importa si tuviste miedo o si lloraste: todos los niños que nos visitan merecen celebrarse.</p>' +
          '<a class="btn btn-lime" href="' + U.D + 'valentia/?n=' + encodeURIComponent(st.name.trim() || '') + '&st=' + st.stk.join(',') + '">' + U.ico('award') + 'Crear mi certificado de valentía</a></div>';
      } }
  ];
  var dots = $('[data-ad]'), body = $('[data-ab]');
  function render(focus) {
    var s = STEPS[cur];
    dots.innerHTML = STEPS.map(function (x, i) { return '<li><button type="button" data-go="' + i + '" aria-label="Paso ' + (i + 1) + ': ' + x.t + '"' + (i === cur ? ' aria-current="step"' : '') + ' class="' + (i < cur ? 'done' : '') + '">' + (i + 1) + '</button></li>'; }).join('');
    $('[data-at]').textContent = s.t; body.innerHTML = s.body(); $('[data-say]').innerHTML = s.say();
    $('[data-aback]').style.visibility = cur ? 'visible' : 'hidden';
    $('[data-anext]').style.visibility = cur < STEPS.length - 1 ? 'visible' : 'hidden';
    $('[data-anext-t]').textContent = cur === 0 ? '¡Empezar!' : 'Siguiente';
    var n = $('#kn'); if (n) n.addEventListener('input', function () { st.name = n.value; });
    if (focus) $('[data-at]').focus();
  }
  body.addEventListener('click', function (e) {
    var f = e.target.closest('[data-f]'), k = e.target.closest('[data-k]'), s = e.target.closest('[data-s]');
    if (f) { st.feel = f.dataset.f; render(); $('[data-f="' + st.feel + '"]').focus(); }
    if (k) { var i = st.stk.indexOf(k.dataset.k); if (i > -1) st.stk.splice(i, 1); else if (st.stk.length < 3) st.stk.push(k.dataset.k); else U.toast('Puedes elegir hasta 3 stickers.'); render(); $('[data-k="' + k.dataset.k + '"]').focus(); }
    if (s) { st.stars = +s.dataset.s; render(); $('[data-s="' + st.stars + '"]').focus(); }
  });
  body.addEventListener('keydown', function (e) {
    var r = e.target.closest('[role="radio"]'); if (!r || ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].indexOf(e.key) < 0) return;
    var g = $$('[role="radio"]', r.parentNode), i = g.indexOf(r); e.preventDefault();
    var j = (i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + g.length) % g.length; g[j].click();
  });
  dots.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (b) { cur = +b.dataset.go; render(true); } });
  $('[data-anext]').addEventListener('click', function () { if (cur < STEPS.length - 1) { cur++; render(true); } });
  $('[data-aback]').addEventListener('click', function () { if (cur) { cur--; render(true); } });
  render();
})();
