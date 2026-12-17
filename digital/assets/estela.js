(function () {
  var U = UI, $ = U.$;
  var bot = U.estela($('[data-chat]'));
  $('[data-qs]').addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (b) bot.ask(b.dataset.q); });
  var map = { sucursales: '¿Dónde están las sucursales?', horario: '¿Cuáles son los horarios?', ars: '¿Qué aseguradoras aceptan?', agendar: 'Quiero agendar una cita', vacunas: 'Quiero información sobre vacunas', domicilio: '¿Pueden vacunarme en mi casa?' };
  var q = U.qp.get('q'); if (map[q]) setTimeout(function () { bot.ask(map[q]); }, 400);
})();
