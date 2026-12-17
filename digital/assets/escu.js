(function () {
  var U = UI, $ = U.$;
  var bot = U.escu($('[data-chat]'));
  $('[data-qs]').addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (b) bot.ask(b.dataset.q); });
  $('[data-focus-chat]').addEventListener('click', function () { $('[data-chat]').scrollIntoView({ behavior: U.reduce ? 'auto' : 'smooth', block: 'center' }); $('#cq').focus({ preventScroll: true }); });
  var map = { sucursales: '¿Dónde están las sucursales?', horario: '¿Cuáles son los horarios?', ars: '¿Trabajan con mi ARS?', agendar: '¿Cómo puedo agendar una cita?' };
  var q = U.qp.get('q'); if (map[q]) setTimeout(function () { bot.ask(map[q]); }, 400);
})();
