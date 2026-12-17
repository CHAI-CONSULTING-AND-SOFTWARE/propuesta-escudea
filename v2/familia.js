(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var MESL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var f = function (d) { var p = d.split('-'); return +p[2] + ' ' + MES[+p[1] - 1] + ' ' + p[0]; };
  var fl = function (d) { var p = d.split('-'); return +p[2] + ' de ' + MESL[+p[1] - 1] + ' de ' + p[0]; };

  // Familia ficticia para la demostración
  var FAM = [
    { id: 'mateo', n: 'Mateo Rivera', c: 'Mateo', sub: '8 meses', born: '2026-04-10', tint: '#DCEBFA', kid: true, code: 'ESC-7Q2M-4810',
      h: [['2026-11-12', 'Influenza', '2ª dosis', 'Vaxigrip', 'Piantini'], ['2026-10-14', 'Hexavalente', '3ª dosis', 'Hexaxim', 'Piantini'], ['2026-10-14', 'Neumococo', '3ª dosis', 'Prevenar 20', 'Piantini'], ['2026-10-14', 'Influenza', '1ª dosis', 'Vaxigrip', 'Piantini'],
        ['2026-08-12', 'Hexavalente', '2ª dosis', 'Hexaxim', 'A domicilio'], ['2026-08-12', 'Neumococo', '2ª dosis', 'Prevenar 20', 'A domicilio'], ['2026-08-12', 'Rotavirus', '2ª dosis', 'Rotarix', 'A domicilio'],
        ['2026-06-10', 'Hexavalente', '1ª dosis', 'Hexaxim', 'A domicilio'], ['2026-06-10', 'Neumococo', '1ª dosis', 'Prevenar 20', 'A domicilio'], ['2026-06-10', 'Rotavirus', '1ª dosis', 'Rotarix', 'A domicilio']],
      citas: [['2027-04-09', '10:30 a. m.', 'Cita del primer año', 'Piantini · según la indicación de su pediatra']] },
    { id: 'sofia', n: 'Sofía Rivera', c: 'Sofía', sub: '4 años', born: '2022-03-12', tint: '#E4F4C4', kid: true, code: 'ESC-3H8K-1203',
      h: [['2026-10-03', 'Influenza', 'Temporada 2026', 'Influvac Tri', 'Bella Vista 307'], ['2026-05-20', 'DPT y polio', 'Refuerzo', 'Tetraxim', 'Bella Vista 307'],
        ['2023-03-15', 'Triple viral (SRP)', '1ª dosis', 'Priorix', 'Piantini'], ['2023-03-15', 'Varicela', '1ª dosis', 'Varilrix', 'Piantini']],
      citas: [['2027-01-14', '3:00 p. m.', 'Revisión del carnet escolar', 'Bella Vista 307']] },
    { id: 'carolina', n: 'Carolina Rivera', c: 'Carolina', sub: 'Mamá', born: '1992-07-21', tint: '#F8DCE3', kid: false, code: 'ESC-9P1C-0721',
      h: [['2026-10-03', 'Influenza', 'Temporada 2026', 'Influvac Tri', 'Bella Vista 307'], ['2026-02-18', 'Virus sincicial respiratorio', 'En el embarazo', 'Abrysvo', 'Piantini'], ['2026-01-22', 'TDAP', 'En el embarazo', 'Boostrix', 'Piantini']],
      citas: [] },
    { id: 'luis', n: 'Luis Rivera', c: 'Luis', sub: 'Papá', born: '1989-11-02', tint: '#FBE3C8', kid: false, code: 'ESC-5L6R-1102',
      h: [['2026-10-03', 'Influenza', 'Temporada 2026', 'Influvac Tri', 'Bella Vista 307'], ['2026-10-01', 'Hepatitis B', '2ª dosis', 'Vacuna de adulto', 'Sarasota 100'], ['2026-09-01', 'Hepatitis B', '1ª dosis', 'Vacuna de adulto', 'Sarasota 100']],
      citas: [['2027-03-01', '8:30 a. m.', 'Hepatitis B, 3ª dosis', 'Sarasota 100']] }
  ];
  var AV = { wa7: true, wa1: true, mail: false, temp: true };
  var STARS = {};
  var cur = FAM[0], view = 'carnet';
  var $ = function (s) { return document.querySelector(s); };
  var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
  var people = $('[data-people]'), tabs = [].slice.call(document.querySelectorAll('[data-tabs] [role="tab"]')), out = $('[data-view]'), toast = $('[data-toast]');
  var tt;
  function say(t) { toast.textContent = t; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('on'); }, 2600); }
  function demoBtn(label, cls) { var b = el('button', cls || 'b b-line', label); b.type = 'button'; b.addEventListener('click', function () { say('En la demostración este botón no hace nada real.'); }); return b; }

  FAM.forEach(function (p, i) {
    var b = el('button', 'pf-p'); b.type = 'button'; b.setAttribute('role', 'tab'); b.dataset.id = p.id;
    var av = el('span', 'pf-av', p.c[0]); av.style.background = p.tint; av.setAttribute('aria-hidden', 'true');
    var t = el('span'); t.appendChild(el('b', '', p.c)); t.appendChild(el('span', '', p.sub));
    b.appendChild(av); b.appendChild(t);
    b.addEventListener('click', function () { cur = p; render(); });
    b.addEventListener('keydown', function (e) {
      var k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!k) return;
      e.preventDefault(); cur = FAM[(FAM.indexOf(cur) + k + FAM.length) % FAM.length]; render(); people.querySelector('[data-id="' + cur.id + '"]').focus();
    });
    people.appendChild(b);
  });
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { view = t.dataset.v; render(); });
    t.addEventListener('keydown', function (e) {
      var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
      e.preventDefault(); var nt = tabs[(i + k + tabs.length) % tabs.length]; view = nt.dataset.v; render(); nt.focus();
    });
  });

  var V = {
    carnet: function () {
      var w = el('div', 'card-c'), c = el('article', 'carnet');
      var h = el('div', 'carnet-h'), lg = el('img'); lg.src = 'img/escu-escudo.png'; lg.alt = ''; lg.width = 96; lg.height = 102;
      h.appendChild(lg); h.appendChild(el('span', '', 'Carnet de vacunación digital')); c.appendChild(h);
      c.appendChild(el('h2', '', cur.n));
      var dl = el('dl');
      [['Nacimiento', fl(cur.born)], ['Vacunas aplicadas', String(cur.h.length)], ['Última', f(cur.h[0][0])]].forEach(function (r) { dl.appendChild(el('dt', '', r[0])); dl.appendChild(el('dd', '', r[1])); });
      c.appendChild(dl);
      var code = el('p', 'carnet-code', 'Código de verificación '); code.appendChild(el('b', '', cur.code)); c.appendChild(code);
      w.appendChild(c);
      var r = el('div'); r.appendChild(el('p', 'pf-k', 'Vacunas al día'));
      var seen = {}, ul = el('ul', 'vx-sum');
      cur.h.forEach(function (x) { if (seen[x[1]]) return; seen[x[1]] = 1; var li = el('li'); li.appendChild(el('b', '', x[1])); li.appendChild(el('span', '', x[2] + ' · ' + f(x[0]))); ul.appendChild(li); });
      r.appendChild(ul);
      var row = el('div', 'pf-row'); row.appendChild(demoBtn('Descargar PDF', 'b b-solid')); row.appendChild(demoBtn('Compartir con la escuela')); r.appendChild(row);
      w.appendChild(r);
      return w;
    },
    historial: function () {
      var ul = el('ul', 'hist');
      cur.h.forEach(function (x) {
        var li = el('li'), t = el('time', '', f(x[0])); t.dateTime = x[0];
        var d = el('div'); d.appendChild(el('b', '', x[1])); d.appendChild(el('small', '', x[2] + ' · ' + x[3] + ' · ' + x[4]));
        li.appendChild(t); li.appendChild(d); li.appendChild(el('em', '', 'Aplicada')); ul.appendChild(li);
      });
      return ul;
    },
    citas: function () {
      var w = el('div');
      if (!cur.citas.length) { w.appendChild(el('p', 'pf-empty', cur.c + ' no tiene citas pendientes. Te avisaremos cuando le toque la próxima vacuna de temporada.')); w.appendChild(demoBtn('Agendar una cita', 'b b-solid')); return w; }
      cur.citas.forEach(function (c) {
        var a = el('article', 'cita'), p = c[0].split('-'), d = el('div', 'cita-d');
        d.appendChild(el('b', '', String(+p[2]))); d.appendChild(el('span', '', MES[+p[1] - 1] + ' ' + p[0]));
        var t = el('div'); t.appendChild(el('h3', '', c[2])); t.appendChild(el('p', '', c[3] + ' · ' + c[1]));
        var row = el('div', 'pf-row'); row.appendChild(demoBtn('Confirmar', 'b b-solid')); row.appendChild(demoBtn('Cambiar fecha')); t.appendChild(row);
        a.appendChild(d); a.appendChild(t); w.appendChild(a);
      });
      return w;
    },
    avisos: function () {
      var w = el('div');
      [['wa7', 'WhatsApp 7 días antes', 'Para que organices el día'], ['wa1', 'WhatsApp el día antes', 'Con la hora y la sucursal'], ['mail', 'Correo electrónico', 'Una copia de cada aviso'], ['temp', 'Vacunas de temporada', 'Influenza y campañas, cuando abran']].forEach(function (r) {
        var row = el('div', 'sw'), t = el('div'); t.appendChild(el('b', '', r[1])); t.appendChild(el('span', '', r[2]));
        var b = el('button'); b.type = 'button'; b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', AV[r[0]]); b.setAttribute('aria-label', r[1]);
        b.addEventListener('click', function () { AV[r[0]] = !AV[r[0]]; b.setAttribute('aria-checked', AV[r[0]]); });
        row.appendChild(t); row.appendChild(b); w.appendChild(row);
      });
      var nx = cur.citas[0], p = el('p', 'av-next');
      if (nx) { p.appendChild(document.createTextNode('Próximo aviso: ')); p.appendChild(el('b', '', fl(nx[0]))); p.appendChild(document.createTextNode(' · ' + nx[2] + ', ' + nx[3] + '.')); }
      else p.textContent = 'No hay avisos programados para ' + cur.c + '.';
      w.appendChild(p);
      return w;
    },
    docs: function () {
      var ul = el('ul', 'docs');
      var list = [['Carnet de vacunación', 'PDF · actualizado ' + f(cur.h[0][0])], ['Historial completo', 'PDF · ' + cur.h.length + ' vacunas']];
      if (cur.kid) list.push(['Constancia para la escuela', 'PDF · firmada por Escudea']);
      list.push(['Comprobante para la ARS', 'PDF · última visita']);
      list.forEach(function (d) { var li = el('li'), t = el('div'); t.appendChild(el('b', '', d[0])); t.appendChild(el('span', '', d[1])); li.appendChild(t); li.appendChild(demoBtn('Descargar', '')); ul.appendChild(li); });
      return ul;
    },
    valentia: function () {
      var w = el('div', 'cert-wrap');
      if (!cur.kid) { w.appendChild(el('p', 'pf-empty', 'El certificado de valentía es para los más pequeños. Elige a Mateo o a Sofía.')); return w; }
      var c = el('article', 'cert'), d = el('div'), lg = el('img'); lg.src = 'img/escu-escudo.png'; lg.alt = ''; lg.width = 96; lg.height = 102;
      d.appendChild(lg); d.appendChild(el('p', 't', 'Certificado de valentía'));
      d.appendChild(el('p', 'n', cur.c));
      d.appendChild(el('p', '', 'fue muy valiente en su vacuna de ' + cur.h[0][1].toLowerCase() + ' del ' + fl(cur.h[0][0]) + '.'));
      var st = el('div', 'stars'); st.setAttribute('role', 'group'); st.setAttribute('aria-label', '¿Qué tan valiente fue?');
      var n = STARS[cur.id] || 0;
      for (var i = 1; i <= 5; i++) (function (i) {
        var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', i + (i === 1 ? ' estrella' : ' estrellas')); b.setAttribute('aria-pressed', i <= n);
        b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>';
        b.addEventListener('click', function () { STARS[cur.id] = i; [].forEach.call(st.children, function (x, j) { x.setAttribute('aria-pressed', j < i); }); if (i === 5) say('¡Cinco estrellas para ' + cur.c + '!'); });
        st.appendChild(b);
      })(i);
      d.appendChild(st);
      d.appendChild(el('p', 'f', 'Escudea · Creamos memorias positivas'));
      c.appendChild(d); w.appendChild(c);
      var pb = el('button', 'b b-solid', 'Imprimir certificado'); pb.type = 'button'; pb.addEventListener('click', function () { window.print(); });
      w.appendChild(pb);
      w.appendChild(el('p', 'cert-note', 'Los niños eligen sus estrellas al salir de la vacuna.'));
      return w;
    }
  };

  function render() {
    [].forEach.call(people.children, function (b) { var on = b.dataset.id === cur.id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    tabs.forEach(function (t) { var on = t.dataset.v === view; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    $('[data-who-name]').textContent = cur.c;
    $('[data-who-sub]').textContent = cur.sub + ' · ' + cur.h.length + ' vacunas registradas';
    out.innerHTML = ''; out.appendChild(V[view]());
    if (!reduce) { out.classList.remove('swap'); void out.offsetWidth; out.classList.add('swap'); }
  }
  render();
})();
