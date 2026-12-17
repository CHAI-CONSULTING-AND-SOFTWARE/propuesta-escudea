(function () {
  var U = UI, $ = U.$;
  var bot = U.estela($('[data-chat]'));
  var map = { sucursales: '¿Dónde están las sucursales?', horario: '¿Cuáles son los horarios?', ars: '¿Qué aseguradoras aceptan?', agendar: 'Quiero agendar una cita', vacunas: 'Quiero información sobre vacunas', domicilio: '¿Pueden vacunarme en mi casa?', empresa: 'Vacunación para mi empresa' };
  var q = U.qp.get('q'); if (map[q]) setTimeout(function () { bot.ask(map[q]); }, 400);
})();
