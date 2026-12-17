/* Escudea Digital · catálogo único de datos del prototipo.
   Sucursales, horarios, ARS y vacunas: datos públicos de escudea.com.
   Familia Rivera, empresa y panel: datos ficticios de demostración. */
window.ESC = (function () {
  var WA_NUM = '18097923061';
  return {
    WA_NUM: WA_NUM,
    WA_TXT: '809-792-3061',
    wa: function (t) { return 'https://wa.me/' + WA_NUM + (t ? '?text=' + encodeURIComponent(t) : ''); },
    HOURS: [
      ['Lunes a viernes', '8:00 a. m. – 5:00 p. m.'],
      ['Sábados', '8:30 a. m. – 4:00 p. m.'],
      ['Domingos', 'Cerrado']
    ],
    HOURS_NOTE: 'Horario general publicado. Confirma el horario de cada sucursal antes de visitarla.',

    ETAPAS: [
      { k: 'bebe', n: 'Bebés', a: '0 a 12 meses', ico: 'baby', img: 'v2/img/etapa-bebe.webp', alt: 'Mamá sentada en el sofá con su bebé', msg: 'mi bebé',
        lead: 'Sus primeras vacunas marcan el inicio de una vida llena de descubrimientos, juegos y aprendizajes.',
        pts: ['Protección temprana', 'Acompañamiento cercano', 'Orientación a los padres'],
        v: ['Hexavalente', 'Neumococo', 'Rotavirus', 'Influenza'] },
      { k: 'nino', n: 'Niños', a: '1 a 9 años', ico: 'child', img: 'assets/img/t-escudea4.webp', alt: 'Una niña recibe su vacuna en una sala de Escudea', msg: 'mi niño',
        lead: 'Refuerzos a tiempo para que siga jugando, aprendiendo y creciendo sin pausas.',
        pts: ['Salas pensadas para niños', 'Enfermeras de pediatría', 'Recordatorio de cada refuerzo'],
        v: ['Triple viral (SRP)', 'Varicela', 'DPT y polio', 'Influenza'] },
      { k: 'adolescente', n: 'Adolescentes', a: '10 a 17 años', ico: 'cap', img: 'assets/img/t-vacunas-adolescentes-asesoria-escudea.webp', alt: 'Adolescente sonriendo', msg: 'mi hijo adolescente',
        lead: 'Una etapa de cambios, viajes y deporte. Sus vacunas también se actualizan.',
        pts: ['Atención con respeto y privacidad', 'Orientación para padres e hijos', 'Constancias para colegio y deporte'],
        v: ['Virus del papiloma (VPH)', 'TDAP', 'Influenza'] },
      { k: 'adulto', n: 'Adultos', a: '18 a 59 años', ico: 'user', img: 'assets/img/t-vacunas-adulto-joven-asesoria-escudea.webp', alt: 'Adulto joven sonriendo', msg: 'mí',
        lead: 'Cuidarte también es cuidar a los tuyos. Te ayudamos a ponerte al día.',
        pts: ['Revisión de tu carnet', 'Vacunas para viajar y trabajar', 'Atención en sucursal o en casa'],
        v: ['Influenza', 'TDAP', 'Hepatitis B', 'Virus del papiloma (VPH)'] },
      { k: 'mayor', n: 'Adultos mayores', a: '60 años o más', ico: 'glasses', img: 'assets/img/t-vacunas-adultos-mayores-asesoria-escudea.webp', alt: 'Pareja de adultos mayores', msg: 'un adulto mayor',
        lead: 'Más años con energía para disfrutar a la familia, con la protección que corresponde.',
        pts: ['Vacunación a domicilio', 'Trato paciente y cercano', 'Seguimiento de cada dosis'],
        v: ['Herpes zóster', 'Neumococo', 'Influenza', 'Virus sincicial respiratorio'] },
      { k: 'embarazada', n: 'Embarazadas', a: 'Durante el embarazo', ico: 'mom', img: 'v2/img/etapa-embarazo.webp', alt: 'Mujer embarazada', msg: 'mi embarazo',
        lead: 'Lo que te proteges hoy también protege a tu bebé desde el primer día.',
        pts: ['Vacunas que protegen al bebé', 'Coordinación con tu ginecólogo', 'Ambiente tranquilo y seguro'],
        v: ['TDAP', 'Influenza', 'Virus sincicial respiratorio'] }
    ],
    ETAPA_NOTE: 'El esquema final de vacunación es confirmado por nuestro personal médico, según la edad, el historial y las necesidades de cada persona.',

    VAX: [
      { n: 'Influenza', b: ['Influvac Tri', 'Vaxigrip'], e: ['bebe', 'nino', 'adolescente', 'adulto', 'mayor', 'embarazada'], p: 'Protección estacional para toda la familia, desde los 6 meses.' },
      { n: 'Hexavalente', b: ['Infanrix Hexa', 'Hexaxim'], e: ['bebe'], p: 'Seis protecciones en una sola aplicación.' },
      { n: 'Pentavalente', b: ['Pentaxim'], e: ['bebe'], p: 'Cinco protecciones en una sola aplicación.' },
      { n: 'Neumococo', b: ['Prevenar 20', 'Prevenar 13'], e: ['bebe', 'mayor'], p: 'Ayuda a prevenir neumonía y meningitis.' },
      { n: 'Rotavirus', b: ['Rotarix', 'RotaTeq'], e: ['bebe'], p: 'Gotas por la boca contra la diarrea grave.' },
      { n: 'Varicela', b: ['Varilrix', 'Varivax'], e: ['nino', 'adolescente'], p: 'Desde el primer año de vida.' },
      { n: 'Triple viral (SRP)', b: ['Priorix'], e: ['nino'], p: 'Sarampión, rubéola y paperas.' },
      { n: 'DPT y polio', b: ['Tetraxim'], e: ['nino'], p: 'Refuerzo de difteria, tos ferina, tétanos y polio.' },
      { n: 'TDAP', b: ['Boostrix', 'Adacel'], e: ['adolescente', 'adulto', 'embarazada'], p: 'Tétanos, difteria y tos ferina.' },
      { n: 'Virus del papiloma (VPH)', b: ['Gardasil 9'], e: ['adolescente', 'adulto'], p: 'Previene la infección por VPH.' },
      { n: 'Hepatitis B', b: ['Vacuna de adulto'], e: ['adulto'], p: 'Se aplica por dosis según tu historial.' },
      { n: 'Virus sincicial respiratorio', b: ['Abrysvo'], e: ['embarazada', 'mayor'], p: 'En el embarazo protege al bebé desde que nace.' },
      { n: 'Herpes zóster', b: ['Shingrix'], e: ['mayor'], p: 'Ayuda a prevenir la culebrilla.' }
    ],
    VAX_NOTE: 'Catálogo informativo. Qué vacuna, cuántas dosis y cuándo lo indica el personal médico de Escudea; el contenido debe ser validado por su equipo médico.',

    BR: [
      { k: 'piantini', la: 18.4714286, lo: -69.9395894, n: 'Piantini', z: 'Distrito Nacional', img: 'assets/img/piantini.webp', a: 'Max Henríquez Ureña 83, Plaza Morichal, local 10-A', m: 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunacion+Piantini/@18.4714286,-69.9395894,17z' },
      { k: 'bellavista', la: 18.457517, lo: -69.9401215, n: 'Bella Vista 307', z: 'Distrito Nacional', img: 'assets/img/bellavista.webp', a: 'Av. Rómulo Betancourt 316, Plaza Nicole, local 308. Entre la Pedro A. Bobea y la Higuemota', m: 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunacion+Infantil+-+Bella+Vista/@18.457517,-69.9401215,17z', check: 'Nombre comercial «307» y dirección «local 308»: pendiente de confirmar con Escudea.' },
      { k: 'sarasota', la: 18.4575014, lo: -69.9338207, n: 'Sarasota 100', z: 'Distrito Nacional', img: 'digital/img/fotos/sarasota.webp', a: 'Av. Sarasota esq. calle Recodo, Plaza Sarasota 100 Business Center, local 302, Bella Vista', m: 'https://maps.app.goo.gl/9pXvLUEUrQ14Whf86', check: 'Enlace de mapa pendiente de confirmar con Escudea.' },
      { k: 'arroyohondo', la: 18.4909648, lo: -69.9381455, n: 'Arroyo Hondo', z: 'Distrito Nacional', img: 'assets/img/arroyohondo.webp', a: 'C/ Wilfredo García esq. Juan Mejía Cotes, Plaza Patio Chiquito, local 4. Al lado del Supermercado Nacional', m: 'https://maps.app.goo.gl/xqLYHndfo18BbUv8A' },
      { k: 'patiocolombia', la: 18.5066721, lo: -69.9841462, n: 'Patio Colombia', z: 'Distrito Nacional', img: 'assets/img/patiocolombia.webp', a: 'Av. República de Colombia esq. Av. de la Realeza, Patio Colombia, local 20', m: 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunaci%C3%B3n+Infantil+-+Patio+Colombia/@18.5066721,-69.9841462,17z' },
      { k: 'alameda', la: 18.4989078, lo: -69.9995046, n: 'Alameda', z: 'Santo Domingo Oeste', img: 'assets/img/alameda.webp', a: 'Cuadra Alameda, local 3. Prol. Av. 27 de Febrero, cerca del km 13 de la Duarte', m: 'https://www.google.com/maps/place/Escudea+Centro+de+Vacunaci%C3%B3n+-+Alameda/@18.4989078,-69.9995046,17z' },
      { k: 'luperon', la: 18.4667809, lo: -69.9724271, n: 'Luperón', z: 'Santo Domingo Oeste', img: 'assets/img/luperon.webp', a: 'Av. Luperón casi esq. Gustavo Mejía Ricart, Multiplaza Sirena Luperón, local 23', m: 'https://maps.app.goo.gl/ZSGYhSXQqVDFreYE9' },
      { k: 'sanisidro', la: 18.4985175, lo: -69.7943368, n: 'San Isidro', z: 'Santo Domingo Este', img: 'assets/img/sanisidro.webp', a: 'Autopista Rafael Tomás Fernández Domínguez, Plaza La Cuadra, 2do nivel', m: 'https://maps.app.goo.gl/rVPrSJczXYUC6s8z8' }
    ],

    ARS: [
      { n: 'Humano', img: 'Logo-Humano.webp' },
      { n: 'ARS Universal', img: 'ars-universal.webp' },
      { n: 'SeNaSa', img: 'segurossenasa-escudea.webp' },
      { n: 'ARS Reservas', img: 'segurosarsreservas.webp' },
      { n: 'SURA', img: 'Logo-SURA-Seguros.webp' },
      { n: 'Mapfre Salud', img: 'mapfre-nuevo.png' },
      { n: 'ARS Monumental', img: 'arsmonumental.webp' },
      { n: 'ARS Futuro', img: 'futuro.webp' },
      { n: 'ARS CMD', img: 'cmd.webp' },
      { n: 'Primera ARS', img: 'ars-primera.jpg' },
      { n: 'Bupa', img: 'segurobupa.webp' },
      { n: 'ARS Renacer', img: 'seguro-renacer-ars-escudea.webp' },
      { n: 'WorldWide Seguros', img: 'Logo-WorldWide-Seguros.webp' }
    ],
    ARS_NOTE: 'Elegir tu ARS no confirma la cobertura. Escudea la valida antes de la vacunación, según tu plan y las vacunas disponibles.',

    /* Testimonios publicados en escudea.com: confirmar autorización de uso antes de producción. */
    TESTI: [
      { q: 'Llevé a mi hija de 2 años, le pusieron 3 vacunas y no lloró. Quería quedarse.', n: 'Hindira Hernández', s: 'Sucursal Bella Vista', img: 'assets/img/q-Hindira-Hernandez-2-2.webp' },
      { q: 'Me sentí tan en paz a pesar de escuchar a mi bebé llorar.', n: 'Rosa Tibisay Díaz', s: 'Sucursal Piantini', img: 'assets/img/q-Rosa-3-2.webp' },
      { q: 'Manos de seda y, sobre todo, muy buen servicio en rapidez y calidad.', n: 'Ana María Bello', s: 'Sucursal Patio Colombia', img: 'assets/img/q-Ana-Bello-7-2.webp' }
    ],

    /* Familia ficticia de demostración. Ningún dato corresponde a una persona real. */
    DEMO_DATE: '17 de diciembre de 2026',
    FAM: [
      { k: 'sofia', n: 'Sofía', ap: 'Rivera', edad: '2 años y 4 meses', rel: 'Hija', id: 'DEMO-RIV-02', c: '#FFD9E3', ini: 'S',
        prox: { d: '15', m: 'feb', y: '2027', v: 'Refuerzo DPT', det: 'Difteria, tos ferina y tétanos', en: 'En 2 meses', suc: 'Piantini' },
        hist: [['15 oct 2026', 'Influenza', 'Protección estacional', 'Piantini'], ['20 ago 2026', 'Neumococo (refuerzo)', 'Previene infecciones respiratorias', 'Piantini'], ['18 jun 2026', 'Triple viral (SRP)', 'Sarampión, rubéola y paperas', 'Bella Vista 307']],
        docs: [['file', 'Carnet de vacunación', 'PDF de muestra'], ['clipboard', 'Constancia para la guardería', 'Muestra no verificable'], ['award', 'Certificado de valentía', 'Reconocimiento simbólico']] },
      { k: 'mateo', n: 'Mateo', ap: 'Rivera', edad: '6 años', rel: 'Hijo', id: 'DEMO-RIV-03', c: '#D7ECFF', ini: 'M',
        prox: { d: '20', m: 'mar', y: '2027', v: 'Influenza', det: 'Dosis de la temporada', en: 'En 3 meses', suc: 'Arroyo Hondo' },
        hist: [['02 nov 2026', 'Influenza', 'Protección estacional', 'Arroyo Hondo'], ['14 mar 2026', 'DPT y polio', 'Refuerzo', 'Arroyo Hondo']],
        docs: [['file', 'Carnet de vacunación', 'PDF de muestra'], ['clipboard', 'Constancia escolar', 'Muestra no verificable']] },
      { k: 'carolina', n: 'Carolina', ap: 'Rivera', edad: '32 años', rel: 'Mamá', id: 'DEMO-RIV-01', c: '#E4F4C4', ini: 'C',
        prox: { d: '08', m: 'ene', y: '2027', v: 'TDAP', det: 'Tétanos, difteria y tos ferina', en: 'En 3 semanas', suc: 'Piantini' },
        hist: [['15 oct 2026', 'Influenza', 'Protección estacional', 'Piantini']],
        docs: [['file', 'Carnet de vacunación', 'PDF de muestra']] },
      { k: 'luis', n: 'Luis', ap: 'Rivera', edad: '34 años', rel: 'Papá', id: 'DEMO-RIV-04', c: '#FFF1C9', ini: 'L',
        prox: null,
        hist: [['15 oct 2026', 'Influenza', 'Protección estacional', 'A domicilio']],
        docs: [] }
    ],

    /* Stickers del reconocimiento infantil */
    STICKERS: [
      { k: 'estrella', n: 'Estrella brillante', ico: 'star', c: '#F2B705' },
      { k: 'corazon', n: 'Corazón valiente', ico: 'heart', c: '#F2789A' },
      { k: 'escudo', n: 'Escudo protector', ico: 'shield', c: '#5D9FCB' },
      { k: 'curita', n: 'Curita de colores', ico: 'bandage', c: '#8ECFCB' },
      { k: 'sol', n: 'Sol de alegría', ico: 'sun', c: '#F5A524' },
      { k: 'brillo', n: 'Brillo mágico', ico: 'sparkle', c: '#ACD05C' }
    ],

    /* Empresa ficticia para Escudea Business. */
    BIZ: {
      empresa: 'Empresa Demo Caribe',
      sedes: ['Sede principal', 'Centro de distribución', 'Oficina comercial'],
      campanas: [
        { k: 'flu26', n: 'Influenza 2026', per: '12 – 16 may 2026', est: 'Finalizada', inv: 382, vac: 352, sedes: [180, 132, 70], vacS: [168, 120, 64], sem: [0, 96, 118, 84, 54], dias: [] },
        { k: 'hepb', n: 'Hepatitis B · dosis 2', per: '8 – 18 dic 2026', est: 'En curso', inv: 140, vac: 96, sedes: [80, 60, 0], vacS: [58, 38, 0], sem: [0, 22, 41, 33, 0], dias: ['2026-12-08', '2026-12-09', '2026-12-10', '2026-12-17', '2026-12-18'] },
        { k: 'tdap', n: 'TDAP centro de distribución', per: '13 – 14 ene 2027', est: 'Programada', inv: 85, vac: 0, sedes: [0, 85, 0], vacS: [0, 0, 0], sem: [0, 0, 0, 0, 0], dias: ['2027-01-13', '2027-01-14'] }
      ],
      nueva: { k: 'flu27', n: 'Influenza 2027', per: 'Por definir con Escudea', est: 'Solicitada', inv: 0, vac: 0, sedes: [0, 0, 0], vacS: [0, 0, 0], sem: [0, 0, 0, 0, 0], dias: [] },
      areas: [['Operaciones', 148, 160], ['Almacén', 96, 104], ['Administración', 58, 62], ['Ventas', 50, 56]]
    }
  };
})();
