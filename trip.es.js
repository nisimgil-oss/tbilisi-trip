/* Tiflis 2027 — el itinerario en español: concepto · días · plan de invierno · reservas · preparativos
   La estructura (claves, horarios, tipos, coordenadas) es idéntica a trip.he.js — solo cambia el texto. */
Object.assign(window.TRIP_DATA.es, {

  concept: {
    ka: 'თბილი ქალაქი',
    title: 'El concepto: tbili — la ciudad cálida',
    body: `El nombre **Tiflis** (Tbilisi, en georgiano) viene de la antigua palabra georgiana *tbili* — **cálido**. La ciudad se fundó sobre manantiales de azufre hirvientes, y desde entonces se especializa en una sola cosa: darle calor a quien llega. Por eso se viaja a ella justamente en febrero.

Tres noches, 72 horas y una sola idea: cada día se entra en calor con una fuente distinta. Y todo el viaje está armado como una **supra** — el banquete georgiano — en la que el tamada (el que preside la mesa) levanta copa tras copa, y cada copa es un brindis. Al final de cada día del itinerario los espera **el brindis del día**.`,
    pillars: [
      { ka: 'სტუმარი', t: '🛬 Miércoles · Bienvenida', d: '"El huésped es un regalo de Dios". Aterrizaje, y los primeros khinkali a dos minutos del hotel.' },
      { ka: 'წყალი', t: '♨️ Jueves · Agua', d: 'La Ciudad Vieja, el ángel de la torre del reloj y dos horas en un baño de azufre privado.' },
      { ka: 'ღვინო', t: '🍷 Viernes · Vino y tierra', d: 'Mtsjeta, una bodega familiar, taller de khinkali y supra con tamada. A la noche — teatro de marionetas.' },
      { ka: 'სუფრა', t: '🔥 Sábado · Mesa', d: 'Pirosmani, el mercado del Puente Seco, un almuerzo de despedida y la ciudad que se enciende vista desde arriba.' },
    ],
  },

  days: [
    // ───────────────────────── Día 1 · miércoles 3.2 ─────────────────────────
    {
      date: '2027-02-03', dow: 'Wed', city: 'Tbilisi', chip: '🛬 Bienvenida',
      title: 'Gamarjoba, Tiflis — aterrizaje en la noche cálida',
      summary: 'Despegan de Ben Gurión (TLV) a la tarde, aterrizan a las 21:40, y en una hora ya están sentados frente a un plato de khinkali humeantes — a dos minutos a pie del hotel. Esta noche no se planea nada. Solo se llega.',
      hotel: 'Swissôtel Tbilisi · ✓ reservado (3→6.2, 3 noches)',
      logistics: 'Sin valijas = salida rápida del aeropuerto. Al hotel, solo en Bolt (30–40 ₾, unos 25 min) — verifiquen la patente y no se suban con los choferes que se les acercan en el hall. Alternativa: el taxi oficial del aeropuerto, 40 ₾ precio fijo.',
      cultural: 'En georgiano no se dice "hola" sino "gamarjoba" — una palabra que viene de "victoria". Se contesta "gagimarjos": que vos también venzas. Un pueblo que vivió en el cruce de los imperios — persas, árabes, mongoles, otomanos, rusos — convirtió el saludo de todos los días en un deseo de victoria, y al huésped en algo sagrado. Por eso un anfitrión georgiano no les va a preguntar si tienen hambre. Simplemente va a traer comida.',
      tips: [
        'Reloj: Tiflis está dos horas adelante de Israel. Cuando aterrizan a las 21:40 el cuerpo todavía está en las 19:40 — la noche es joven, y las mañanas van a arrancar tarde.',
        'Junto al Parlamento, en la avenida Rustaveli, hay una protesta todas las noches desde hace dos años. No se sumen ni saquen fotos — simplemente rodéenla. El hotel está sobre el río, no sobre la avenida.',
        'Efectivo: 200–300 ₾ del cajero del hall de arribos alcanzan para todo el viaje (la kisa en el baño, el mercado de pulgas, propinas). Todo lo demás se paga con tarjeta.',
      ],
      toast: {
        ka: 'სტუმარი ღვთისაა', tr: 'stumari ghvtisaa', mean: '"El huésped es un regalo de Dios"',
        text: 'La primera copa es por el simple hecho de haber llegado. En Georgia dicen que al huésped lo manda el cielo — así que esta noche no son turistas: son el regalo. Brinden por el camino que los trajo hasta acá, por quien les abre una puerta en una ciudad ajena, y por tres días con una sola misión: entrar en calor.',
      },
      events: [
        { start: '14:00', end: '17:05', type: 'flight', title: 'Ben Gurión (TLV) — check-in y seguridad', area: 'Ben Gurion Airport (TLV)',
          desc: 'Lleguen tres horas antes. La tarifa incluye solo un bolso personal de 20×30×40 cm debajo del asiento — salvo que hayan agregado un carry-on de antemano. Tengan a mano: el pasaporte y el certificado del seguro en inglés (pueden pedirlo ya en el check-in).',
          tips: 'El día anterior: revisen el horario del vuelo (los vuelos chárter se mueven) y si salen de la terminal 1 o de la 3. La campera y el calzado pesado van puestos — no en el bolso.', cost: '', booking: '' },
        { start: '17:05', end: '21:40', type: 'flight', title: 'IZ 417 · Tel Aviv → Tiflis', area: 'Arkia · TLV → TBS',
          desc: 'Dos horas y treinta y cinco en el aire. Adelanten el reloj dos horas y bajen de antemano: Bolt, el mapa de Tiflis para usar sin conexión, y este sitio a la pantalla de inicio.',
          tips: '', cost: '✓ pagado', booking: '✓ reservado', highlight: false },
        { start: '21:40', end: '22:20', type: 'transport', title: 'Aterrizaje: pasaportes, cajero, eSIM', area: 'Tbilisi International Airport (TBS)',
          desc: 'El pasaporte israelí y el argentino entran sin visa. En migraciones se muestra el pasaporte y, si la piden, la póliza del seguro. En el hall: cajeros de TBC y de Bank of Georgia, y un puesto de Magti abierto las 24 horas para quien no haya resuelto la eSIM de antemano.',
          tips: 'Medicamentos recetados — solo en el envase original y con la receta. La codeína está totalmente prohibida en Georgia.', cost: '', booking: '' },
        { start: '22:20', end: '22:50', type: 'transport', title: 'Bolt al hotel', area: 'TBS → Swissôtel Tbilisi', map: '41.70054,44.80121',
          desc: 'Pídanlo desde adentro del hall, salgan al punto de encuentro señalizado y verifiquen que la patente del auto coincida con la de la app. 18 km, casi todos por autopista bordeando el río.',
          tips: '', cost: '30–40 ₾', booking: '', dur: '25 min' },
        { start: '22:50', end: '23:10', type: 'checkin', title: 'Check-in en el Swissôtel', area: 'Swissôtel Tbilisi · 3 Soliko Virsaladze St', map: '41.70054,44.80121',
          desc: 'Recepción las 24 horas. Vale la pena pedir un piso alto con vista al río, y averiguar ya mismo dos cosas: los horarios de la pileta y el sauna, y si se puede hacer un check-out tardío el sábado.',
          tips: '', cost: '✓ US$715 por las tres noches (se paga en el hotel)', booking: '✓ reservado' },
        { start: '23:10', end: '00:30', type: 'food', title: 'Los primeros khinkali — Café Daphna', area: 'Café Daphna · 29 Atoneli St (a 110 m del hotel)', map: '41.69991,44.80220', highlight: true,
          desc: 'Siete rellenos distintos y sin pedido mínimo, así que se prueba de todo: kalakuri (carne y hierbas), queso nadughi, hongos. Para acompañar, la primera copa de Saperavi y un solo shot de chacha — por la llegada.',
          tips: 'Se agarran del moñito de masa, se muerde una punta, se toma el caldo y recién ahí se comen. El moñito se deja en el plato — así se cuenta quién ganó. ¡Sin cuchillo ni tenedor!',
          cost: '60–90 ₾ para dos', booking: 'Reservar con anticipación para las 23:00 y confirmar que la cocina esté abierta' },
      ],
    },

    // ───────────────────────── Día 2 · jueves 4.2 ─────────────────────────
    {
      date: '2027-02-04', dow: 'Thu', city: 'Tbilisi', chip: '♨️ Agua',
      title: 'La Ciudad Vieja y las aguas calientes — de la leyenda al baño termal',
      summary: 'El día de conocer la ciudad: khachapuri de desayuno, los zaguanes pintados de Sololaki, el ángel de la torre del reloj al mediodía, teleférico hasta la cresta de Narikala — y a las cuatro, dos horas de aguas sulfurosas calientes en una sala privada, justo en el lugar donde nació la ciudad. Después, salida a la noche iluminada, vino ámbar y cena en lo del León Negro.',
      hotel: 'Swissôtel Tbilisi · ✓ reservado (3→6.2, 3 noches)',
      cultural: 'En el siglo V, el rey Vakhtang Gorgasali salió a cazar en los bosques a orillas del río Mtkvari. Su halcón persiguió a un faisán, y los dos cayeron en un manantial hirviente. El rey los encontró cocidos — y decidió mudar acá su capital. Al lugar lo llamó "tbili": cálido. Mil quinientos años después, esos mismos manantiales llenan la pileta en la que se van a meter hoy. Pushkin, que se bañó acá en 1829, escribió: "En mi vida encontré, ni en Rusia ni en Turquía, nada más espléndido que los baños de Tiflis".',
      tips: [
        'Calzado con suela que agarre: las callecitas son de adoquines, y la bajada de la cresta es empinada y resbalosa cuando hay hielo. Si está helado — bajen en teleférico y no a pie.',
        'El horario del baño ordena el día. ¿Les dieron un turno que no es a las 16:00? Muevan a su alrededor el almuerzo y la sinagoga, y el resto queda igual.',
        '¿Hay entradas para el teatro Gabriadze justo para esta noche? La función es a las 19:00, a quince minutos a pie del baño. Dejen de lado Vino Underground y cenen después en OtsY, ahí al lado (Shavteli 20).',
      ],
      toast: {
        ka: 'თბილი', tr: 'tbili', mean: 'cálido',
        text: 'Hay ciudades que llevan el nombre de un rey, de un santo o de una victoria. Esta lleva el nombre de una sensación. "Tbili" — cálido: el agua que sube de la tierra desde hace mil quinientos años, el pan que se pega a la pared del tone, y la gente que les sirve antes de que pregunten. La copa de esta noche es por el calor que no hace falta ganarse — el que simplemente está ahí, debajo de la superficie, esperando a que entren.',
      },
      events: [
        { start: '09:15', end: '10:00', type: 'food', title: 'Desayuno georgiano: khachapuri en Puri Guliani', area: 'Puri Guliani · Saarbrücken Sq (a 5 min del hotel)', map: '41.70223,44.80521',
          desc: 'Una panadería-café dedicada por entero al khachapuri: el adjaruli — la barquita con el huevo y la manteca —, el imeruli redondo, y ponchiki de postre. Abren a las 09:00.',
          tips: 'El adjaruli se come con las manos: se mezclan el huevo, la manteca y el queso, se arrancan pedacitos de los bordes y se mojan. Con uno alcanza para dos.', cost: '40–55 ₾ para dos', booking: '' },
        { start: '10:15', end: '11:25', type: 'sightseeing', title: 'Sololaki — los zaguanes secretos', area: 'Sololaki · 17 Machabeli St (Kalantarov House)', map: '41.68978,44.79982',
          desc: 'El barrio de los comerciantes del siglo XIX. Detrás de pesadas puertas de madera se esconden zaguanes y escaleras pintados: la casa Kalantarov (Machabeli 17), de estilo morisco-persa, la casa Seilanov (Tabidze 18) y Kikodze 9. A las 11:00 abre la Casa de los Escritores (Machabeli 13) — azulejos originales, un balcón de madera tallada y jardín.',
          tips: 'Son edificios donde vive gente: entren solo si la puerta está abierta, en silencio y sin flash. A la mañana es cuando hay más chances.', cost: 'Gratis · Casa de los Escritores 7 ₾', booking: '' },
        { start: '11:45', end: '12:20', type: 'culture', title: 'El ángel de la torre del reloj — la función de las 12:00', area: 'Gabriadze Clock Tower · 13 Shavteli St', map: '41.69584,44.80657', highlight: true,
          desc: 'La torre torcida que Rezo Gabriadze construyó en 2010 con azulejos que diseñó él mismo. A cada hora en punto sale un ángel y golpea la campana; a las 12:00 y a las 19:00 se abre un pequeño escenario para una breve obra de marionetas — "El círculo de la vida".',
          tips: 'Párense del otro lado de la plaza, junto al café. El ángel se adelanta tres minutos, así que lleguen a las 11:50.', cost: 'Gratis', booking: '' },
        { start: '12:20', end: '12:45', type: 'sightseeing', title: 'Anchiskhati y el Puente de la Paz', area: 'Anchiskhati Basilica → Bridge of Peace', map: '41.69299,44.80826',
          desc: 'Pegada al teatro está la iglesia más antigua de la ciudad, del siglo VI. A cinco minutos de ahí — el Puente de la Paz: un arco de vidrio y acero sobre el río, que lleva al parque Rike.',
          tips: 'En las iglesias georgianas los hombres entran con la cabeza descubierta y pantalón largo, y no se sacan fotos durante el rezo.', cost: 'Gratis', booking: '' },
        { start: '12:50', end: '13:00', type: 'transport', title: 'Teleférico Rike → Narikala', area: 'Rike Park · cable car lower station', map: '41.69295,44.81075',
          desc: 'Dos minutos por encima del río y los techos, con piso de vidrio en algunas cabinas. Funciona 10:00–22:00, y se detiene con viento fuerte.',
          tips: 'Compren en la boletería una tarjeta Metromoney (2 ₾) y cárguenla — con una alcanza para los dos. También sirve para el colectivo y el subte.', cost: '2,5 ₾ por persona', booking: '', dur: '2 min' },
        { start: '13:00', end: '13:45', type: 'sightseeing', title: 'La cresta de Narikala y la "Madre de Georgia"', area: 'Narikala ridge → Kartlis Deda', map: '41.68812,44.80460', highlight: true,
          desc: 'La fortaleza en sí está cerrada por restauración, pero el sendero de la cresta está abierto y toda la ciudad se despliega abajo: las cúpulas de los baños, la mezquita, la iglesia de Metekhi sobre el acantilado. Cinco minutos de caminata y se llega a Kartlis Deda — veinte metros de aluminio: un cuenco de vino en una mano para quien viene como amigo, una espada en la otra para quien viene como enemigo.',
          tips: 'Bajen a pie por el sendero de escalones hacia la mezquita y los baños — quince minutos. ¿Hay hielo? Vuelvan en teleférico y caminen diez minutos en llano.', cost: 'Gratis', booking: '' },
        { start: '13:50', end: '14:15', type: 'sightseeing', title: 'La mezquita, la cascada secreta y las cúpulas de los baños', area: 'Abanotubani · Jumah Mosque → Leghvtakhevi waterfall', map: '41.68681,44.80900',
          desc: 'La mezquita Jumah — la única de la ciudad, donde sunitas y chiitas rezan juntos. Por detrás se entra a un cañón angosto que termina en una cascada en plena ciudad. A la vuelta: la estatua del halcón y el faisán — la leyenda sobre la que se fundó Tiflis.',
          tips: 'La cascada se ve solo con luz de día — por eso va antes del baño y no después.', cost: 'Gratis', booking: '' },
        { start: '14:15', end: '15:20', type: 'food', title: 'Almuerzo: sopa caliente en Culinarium Khasheria', area: 'Culinarium Khasheria · 9 Samghebro St, Abanotubani', map: '41.68904,44.80986',
          desc: 'La cocina de la chef Tekuna Gachechiladze, frente a los baños: kharcho (sopa de carne vacuna y nueces), chikhirtma (sopa de pollo con huevo y vinagre), lobio en cazuela de barro — y para los valientes, khashi, la sopa del día después.',
          tips: 'No se llenen: a las cuatro se meten en agua caliente. Alternativa segura a cinco minutos: Chashnagiri (25 K. Afkhazi St, abierto 11:00–23:30).', cost: '70–110 ₾ para dos', booking: '' },
        { start: '15:25', end: '15:45', type: 'culture', title: 'La Gran Sinagoga', area: 'Great Synagogue · 45 Kote Afkhazi St', map: '41.68999,44.80727',
          desc: 'La sinagoga de los judíos de Akhaltsikhe, de principios del siglo XX: ladrillo rojo por fuera, el arca de la Torá en azul y oro por dentro. La tradición habla de 2.600 años de judíos en Georgia — una de las comunidades más antiguas del mundo.',
          tips: 'Visitas en días de semana y fuera de los horarios de rezo. Según las indicaciones del Consejo de Seguridad Nacional de Israel (NSC, nivel 2): sin símbolos israelíes visibles en la calle y sin publicar la ubicación en tiempo real.', cost: 'Gratis / donación', booking: '' },
        { start: '16:00', end: '18:00', type: 'bath', title: 'Baño de azufre privado — Chreli Abano', area: 'Chreli Abano (Orbeliani Bath) · 2 Abano St', map: '41.68745,44.81077', highlight: true,
          desc: '"El baño colorido", con su fachada de azulejos persas. Una sala privada por dos horas: pileta de azufre caliente (38–40°), pileta fría y sauna — y en el medio, la kisa: el mekise los friega con un guante áspero y los enjuaga con un globo de espuma de jabón. Salen con piel nueva.',
          tips: 'Lleven ojotas; en la sala privada la malla es opcional. Cuatro o cinco minutos en el agua, un chapuzón en la pileta fría, y otra vez. Sáquense las joyas de plata — el azufre las ennegrece. La kisa se le paga en efectivo al masajista.',
          cost: '200 ₾ por hora la sala (N2 o N4) · kisa ~30 ₾ por persona', booking: 'Reservar con 4–7 días de anticipación: 032 2 93 00 93' },
        { start: '18:05', end: '18:35', type: 'sightseeing', title: 'Metekhi de noche — la ciudad se enciende', area: 'Metekhi Church viewpoint', map: '41.69015,44.81125',
          desc: 'Crucen el puente hasta el acantilado de la iglesia de Metekhi y la estatua del rey Vakhtang a caballo — el fundador de la ciudad — justo cuando se prenden las luces. Narikala se ilumina en dorado, y de las cúpulas de las que acaban de salir sube vapor en el frío.',
          tips: 'El sol se pone a las 18:19. Desde acá, un Bolt corto a Sololaki (7–10 ₾).', cost: 'Gratis', booking: '' },
        { start: '18:45', end: '19:45', type: 'wine', title: 'Vino ámbar en Vino Underground', area: 'Vino Underground · 15 G. Tabidze St, Sololaki', map: '41.69079,44.80109',
          desc: 'El primer bar de vinos naturales de Tiflis, en un sótano de ladrillo. Pidan una degustación de cuatro vinos de qvevri: ámbar de Rkatsiteli y de Kisi, un Chinuri liviano, y Saperavi.',
          tips: 'Vino ámbar = uvas blancas fermentadas con sus hollejos en una vasija de barro enterrada. Tánico, con notas de damasco, y no se parece a ningún blanco que conozcan.', cost: '50–80 ₾ para dos', booking: '' },
        { start: '20:00', end: '22:00', type: 'food', title: 'Cena en lo del León Negro — Shavi Lomi', area: 'Shavi Lomi · 30 Z. Kvlividze St', map: '41.70854,44.80612', highlight: true,
          desc: '"El León Negro" de la chef Meriko Gubeladze — llamado así por un cuadro de Pirosmani que van a conocer el sábado. Una casa sin cartel, chimenea, alfombras y cocina georgiana moderna: la bandeja gobi (pkhali, quesos, verduras encurtidas), khinkali chiquitos y guisos a la cazuela.',
          tips: 'Una bandeja gobi para compartir y dos platos principales más. Las porciones son generosas.', cost: '150–220 ₾ para dos, con vino', booking: 'Reservar: +995 322 96 09 56' },
        { start: '22:15', end: '00:30', type: 'nightlife', title: 'Noche en Vera — calle Vashlovani', area: 'Vashlovani St, Vera · Success Bar / Mozaika', map: '41.70621,44.78874',
          desc: 'La callecita de la movida gay de Tiflis: Success Bar (n.º 3) — el bar gay más antiguo de la ciudad, drag y karaoke, de jueves a domingo desde las 20:00 — y Mozaika enfrente (n.º 8). El jueves es noche de bares, no de boliches. ¿Prefieren algo tranquilo? Apotheka (Leonidze 8), cócteles en una vieja farmacia.',
          tips: 'Lleguen y váyanse en Bolt. Adentro, libertad total; en la calle — sin contacto físico. Antes de salir, chequeen en Instagram @success_bar que esté abierto.', cost: 'Entrada 0–20 ₾', booking: '' },
      ],
    },

    // ───────────────────────── Día 3 · viernes 5.2 ─────────────────────────
    {
      date: '2027-02-05', dow: 'Fri', city: 'Tbilisi', chip: '🍷 Vino y tierra',
      title: 'Mtsjeta y la supra — el vino que nació en la tierra',
      summary: 'Salida de la ciudad rumbo a la antigua capital: el monasterio de Jvari al borde del risco, una bodega familiar con vasijas qvevri enterradas, taller de khinkali, mtsvadi sobre brasas de sarmientos, y una mesa de supra con un tamada que dirige los brindis. Vuelta antes del atardecer, sauna en el hotel, y a la noche el teatro de marionetas de Gabriadze. ¿Les queda resto? Es la noche de los boliches.',
      hotel: 'Swissôtel Tbilisi · ✓ reservado (3→6.2, 3 noches)',
      logistics: 'El día está armado alrededor de un tour privado (11:00–17:00) que todavía hay que reservar. ¿No hay lugar? Exactamente el mismo día con un chofer de GoTrip y Château Mukhrani — el detalle está en el recorrido "Mtsjeta" y en la pestaña de reservas.',
      cultural: 'En 2017, unos arqueólogos publicaron un hallazgo de dos montículos al sur de Tiflis: fragmentos de vasijas de 8.000 años con restos de vino — la evidencia más antigua del mundo. Los georgianos no se sorprendieron; siguen haciendo vino exactamente con el mismo método. Las uvas — con hollejos, semillas y escobajos — entran al qvevri, una enorme vasija de barro enterrada hasta el cuello, se sellan y se quedan ahí medio año. La UNESCO declaró el método patrimonio de la humanidad en 2013. Y cuando Santa Nino trajo el cristianismo acá en el siglo IV, su cruz eran dos sarmientos de vid atados con su propio pelo.',
      tips: [
        'Nada de desayuno grande. La supra es una comida de tres horas, y en ella se puede decir que no una sola vez.',
        'En las iglesias de Mtsjeta: pantalón largo, hombros cubiertos, y los hombres se sacan el gorro al entrar. En Jvari sopla un viento fuerte — bufanda y guantes.',
        'El comienzo del Shabat es a las 18:02. Beit Jabad (Bambis Rigi 7) recibe para la cena del viernes con inscripción previa, y en la misma dirección está el restaurante kosher Mendi\'s.',
      ],
      toast: {
        ka: 'ქვევრი', tr: 'qvevri', mean: 'la vasija en la tierra',
        text: 'El segundo brindis de toda supra es por los que vinieron antes que nosotros. El vino georgiano no tiene apuro: baja a la tierra en otoño, se sella en la oscuridad y sale en primavera — completamente otro. Como todo lo que vale la pena, necesita tiempo, silencio y alguien que lo espere. Esta copa es por las raíces — las de la vid, las de sus familias a los dos lados del mar, y las de ustedes dos — y por la paciencia que convierte las uvas en vino.',
      },
      events: [
        { start: '09:30', end: '10:15', type: 'rest', title: 'Café de la mañana en BNKR', area: 'BNKR Coffee · 19 Atoneli St (a 3 min del hotel)', map: '41.69875,44.80330',
          desc: 'Un café de especialidad que entró en la lista de los cien mejores cafés de Europa de 2026. Solo un café y algo chico de panadería — al mediodía los espera un banquete.',
          tips: '', cost: '~25 ₾ para dos', booking: '' },
        { start: '11:00', end: '11:45', type: 'transport', title: 'Salida al día de la supra', area: 'Eat This! Tours · "Mtskheta: Supra Feast & Ancient Capital"',
          desc: 'Un tour privado de seis horas: Jvari, la cava de qvevri de una familia en Kartli, taller de khinkali, mtsvadi a las brasas, supra con tamada y, para cerrar, la catedral de Svetitskhoveli. El punto de encuentro y la hora exacta — según la confirmación de la reserva.',
          tips: 'Al reservar, confirmen expresamente que el tour es privado para dos (en su sitio dice tanto mínimo 2 como mínimo 4).', cost: '260 ₾ por persona, todo incluido', booking: 'Reservar hasta el 20.1', dur: '~40 min de viaje' },
        { start: '11:45', end: '12:30', type: 'sightseeing', title: 'Monasterio de Jvari — la cruz sobre el risco', area: 'Jvari Monastery, Mtskheta', map: '41.83834,44.73353', highlight: true,
          desc: 'Una iglesia del siglo VI al borde de un risco, sobre el encuentro de dos ríos — el Aragvi y el Mtkvari — con la ciudad de Mtsjeta desplegada abajo. Acá, según la tradición, Santa Nino plantó una cruz de madera. Patrimonio de la Humanidad.',
          tips: 'La mejor vista es desde la baranda a la izquierda de la iglesia — desde ahí se ve cómo los dos ríos se juntan en dos colores.', cost: 'Gratis', booking: '' },
        { start: '12:45', end: '15:45', type: 'experience', title: 'Bodega familiar: qvevri, taller de khinkali, mtsvadi y supra', area: 'Un pueblo de Kartli (según el operador)', highlight: true,
          desc: 'Bajan al marani — la cava — a probar directo del qvevri. Pliegan khinkali a mano (la meta: 18 pliegues). Asan mtsvadi sobre brasas de sarmientos — el asado georgiano. Y después se sientan a la supra: una mesa que no se termina nunca, y un tamada que levanta copa tras copa.',
          tips: 'En la supra se toma solo después de un brindis. "Alaverdi" = el tamada les pasa el brindis, y ahora les toca a ustedes agregar una frase. "Bolomde" = hasta el fondo.', cost: 'Incluido', booking: '' },
        { start: '15:50', end: '16:30', type: 'sightseeing', title: 'Catedral de Svetitskhoveli', area: 'Svetitskhoveli Cathedral, Mtskheta', map: '41.84227,44.72099',
          desc: '"El pilar que da vida": la catedral del siglo XI donde fueron coronados y enterrados los reyes de Georgia. Según la tradición, debajo está enterrada la túnica de Jesús — que trajo desde Jerusalén un judío de Mtsjeta llamado Elioz.',
          tips: 'En el callejón del mercado frente al portón: churchkhela, especias y vino casero. La churchkhela y las especias pueden ir en el equipaje de mano.', cost: 'Gratis', booking: '' },
        { start: '16:30', end: '17:10', type: 'transport', title: 'Vuelta a Tiflis', area: 'Mtskheta → Swissôtel Tbilisi', map: '41.70054,44.80121',
          desc: 'Cuarenta minutos de autopista, casi todos dormitando.', tips: '', cost: '', booking: '', dur: '~40 min' },
        { start: '17:20', end: '18:30', type: 'rest', title: 'Sauna, hammam y pileta en el hotel', area: 'Swissôtel · Pürovel Spa', map: '41.70054,44.80121',
          desc: 'Después de un banquete de tres horas — agua caliente por segunda vez. La pileta cubierta, el sauna y el hammam son gratis para los huéspedes del hotel.', tips: '', cost: 'Incluido en la habitación', booking: '' },
        { start: '19:00', end: '20:20', type: 'culture', title: 'El teatro de marionetas de Rezo Gabriadze', area: 'Gabriadze Theatre · 13 Shavteli St', map: '41.69584,44.80657', highlight: true,
          desc: 'Ochenta butacas, marionetas del tamaño de la palma de una mano, y uno de los teatros más queridos del mundo. "Ramona" — una historia de amor entre dos locomotoras; "Alfred y Violetta"; "El otoño de mi primavera". Gabriadze — guionista, pintor y escultor — hizo cada marioneta con sus propias manos. Quien ame a Ghibli va a reconocer acá esa misma alma de lo hecho a mano.',
          tips: 'En georgiano, con subtítulos en inglés arriba del escenario. Lleguen quince minutos antes — no dejan entrar a los que llegan tarde. ¿No hay función el viernes? Prueben el jueves; si no, ballet u ópera (opera.ge, a diez minutos del hotel).',
          cost: '50–120 ₾ por entrada', booking: 'tkt.ge vía gabriadze.com — comprar el día que se abra febrero' },
        { start: '20:30', end: '21:45', type: 'food', title: 'Algo liviano después de la función — Café Gabriadze', area: 'Café Gabriadze · 13 Shavteli St', map: '41.69570,44.80672',
          desc: 'El café que Gabriadze diseñó él mismo, pegado al escenario: sopa, pkhali, ponchiki. ¿Quieren una cena en serio? OtsY, enfrente (Shavteli 20) — "cocina de Tiflis": carrillera vacuna al Saperavi, trucha de Borjomi.',
          tips: '', cost: '60–150 ₾ para dos', booking: 'Café Gabriadze: +995 550 000 552' },
        { start: '23:45', end: '03:00', type: 'nightlife', title: 'Noche de viernes — la única noche de boliches', area: 'Bassiani (Dinamo Arena) / Unholy Bar', map: '41.72277,44.79082',
          desc: 'Bassiani — el club de techno en la pileta de natación abandonada debajo del estadio Dinamo, uno de los más famosos de Europa; la sala chica, Horoom, es su corazón queer. Solo entran miembros registrados con entrada personal. ¿Quieren algo más chico? Unholy Bar (Bambis Rigi 12) — un bar bailable gay en la Ciudad Vieja, viernes–sábado desde las 23:00, se llena después de la 01:30. ¿No tienen ganas? Chacha Time, y a dormir.',
          tips: 'Para Bassiani: pasaporte original, ropa oscura y sencilla, un sticker tapando la cámara, y la pista recién se llena a las 02:00. Cero drogas — la ley en Georgia es muy dura, incluso por una cantidad ínfima.',
          cost: 'Entrada 22–52 ₾', booking: 'Registro personal en bassiani.com hasta mediados de enero' },
      ],
    },

    // ───────────────────────── Día 4 · sábado 6.2 ─────────────────────────
    {
      date: '2027-02-06', dow: 'Sat', city: 'Tbilisi', chip: '🔥 Mesa',
      title: 'Sábado de despedida — Pirosmani, el Puente Seco y la ciudad que se enciende',
      summary: 'Mañana en la imprenta que se convirtió en hotel, la avenida Rustaveli a pie, media hora frente a la jirafa y el león de Pirosmani, y el mejor mercado de pulgas del Cáucaso — a tres minutos del hotel. Un largo almuerzo de despedida salido de un libro de cocina de 150 años, y después suben en funicular a ver cómo se enciende la ciudad. A las 23:35 despegan rumbo a casa.',
      hotel: 'Check-out hasta las 12:00 · los bolsos quedan en recepción hasta la noche',
      logistics: '¿Sin valija? El vino se compra en el free shop después del control de seguridad — los líquidos de más de 100 ml no suben en el equipaje de mano. Churchkhela, especias y té — sí. Salgan al aeropuerto a las 20:00 por la costanera del río: el sábado a la noche es el pico de la protesta en Rustaveli.',
      cultural: 'Cuenta la leyenda que Niko Pirosmani — un pintor de carteles autodidacta que pintaba sobre hule negro a cambio de un plato de comida — se enamoró de una actriz francesa llamada Margarita que actuaba en Tiflis. Vendió su negocio y todo lo que tenía, y llenó de flores la plaza frente al hotel de ella. Ella se fue; él quedó pobre, y murió en 1918 sin que nadie supiera dónde lo enterraron. De esa historia nació la canción "Un millón de rosas rojas". El retrato de ella, "La actriz Margarita", de 1909, está colgado en la galería que van a visitar esta mañana — y él mismo está impreso en el billete de un lari.',
      tips: [
        'Hoy todo es a pie o con un Bolt corto, y se guardan tres horas y media entre la salida del hotel y el despegue.',
        'Compras para el equipaje de mano: churchkhela, tklapi (lámina de fruta seca), sal de Svaneti, khmeli suneli, té georgiano. No suben: ajika, tkemali, miel y mermeladas — cuentan como líquidos.',
        'Los últimos laris se gastan en el aeropuerto. Fuera de Georgia es casi imposible cambiarlos.',
      ],
      toast: {
        ka: 'ნახვამდის', tr: 'nakhvamdis', mean: '"Hasta que nos veamos"',
        text: 'En georgiano no hay palabra para una despedida definitiva. Solo existe "nakhvamdis" — hasta volver a vernos. La última copa de la supra es siempre por la mesa misma y por quienes se sentaron a su alrededor: que no sea la última. Llévense a casa lo que da calor — el sabor del pan del tone, la voz del tamada, el vapor sobre las cúpulas — y dejen acá un motivo para volver. Por la pequeña victoria de tres días que fueron solo de ustedes.',
      },
      events: [
        { start: '09:00', end: '10:00', type: 'food', title: 'Desayuno en Café Stamba', area: 'Stamba Hotel · 14 M. Kostava St, Vera', map: '41.70568,44.78792',
          desc: 'La imprenta soviética que se convirtió en hotel de diseño: un atrio con cinco pisos de libros, viejas máquinas de imprenta y árboles que crecen adentro. Desayuno hasta las 11:00 — khachapuri de hojaldre, huevos con hierbas.',
          tips: 'Bolt desde el hotel, cinco minutos (7–9 ₾). Después de comer, dense una vuelta por el lobby y la librería.', cost: '70–90 ₾ para dos', booking: '' },
        { start: '10:05', end: '10:35', type: 'sightseeing', title: 'La avenida Rustaveli a pie', area: 'Rustaveli Ave · Opera → Badagi → Parliament', map: '41.70111,44.79631',
          desc: 'Bajen un kilómetro por la avenida, que reabrió en diciembre de 2026: la Ópera, de estilo morisco (n.º 25), el teatro Rustaveli, Badagi (n.º 19) para llevar churchkhela y tklapi a casa, el Parlamento y la iglesia de Kashveti.',
          tips: 'En Badagi una churchkhela de nuez sale unos 4,5 ₾ y dura semanas — el souvenir comestible perfecto para el equipaje de mano.', cost: '', booking: '' },
        { start: '10:40', end: '11:30', type: 'culture', title: 'Galería Nacional — Pirosmani', area: 'National Gallery · 11 Rustaveli Ave', map: '41.69830,44.79882', highlight: true,
          desc: '54 cuadros de Niko Pirosmani: la jirafa, el pescador, la actriz Margarita y los banquetes sobre hule negro — como si hubiera pintado la supra de ayer. La galería reabrió en la primavera de 2026.',
          tips: 'Abre desde las 10:00 (cerrado los lunes). Con 50 minutos alcanza — vayan directo a la sala Pirosmani.', cost: '25 ₾ por persona', booking: '' },
        { start: '11:35', end: '11:55', type: 'checkin', title: 'Check-out y guardado de los bolsos', area: 'Swissôtel Tbilisi', map: '41.70054,44.80121',
          desc: 'A seis minutos, bajando desde la galería. Check-out hasta las 12:00; los bolsos quedan en recepción hasta la noche.', tips: '', cost: '', booking: '' },
        { start: '12:00', end: '13:00', type: 'shopping', title: 'El mercado de pulgas del Puente Seco', area: 'Dry Bridge Market · Dedaena Park', map: '41.70124,44.80331', highlight: true,
          desc: 'Nació en los noventa, cuando la gente de Tiflis vendía acá todo lo que tenía en la casa para sobrevivir. Hoy: medallas soviéticas, cámaras Zenit, cuernos para tomar, dagas, discos de vinilo, porcelana y cuadros. El sábado desde las 11:00 es el día más concurrido.',
          tips: 'Solo efectivo, y se regatea con una sonrisa — arranquen en dos tercios del precio. Cuchillos y dagas no suben al avión sin valija; las antigüedades de verdad requieren permiso de exportación.', cost: '', booking: '' },
        { start: '13:05', end: '13:50', type: 'sightseeing', title: 'La margen izquierda: Aghmashenebeli y Fabrika', area: 'Aghmashenebeli Ave → Fabrika · 8 E. Ninoshvili St', map: '41.70956,44.80278',
          desc: 'Crucen el río hacia el antiguo barrio alemán: fachadas pastel restauradas sobre la peatonal, y después Fabrika — una fábrica de costura soviética convertida en un patio con talleres, disquería, cerámica y un club de juegos de mesa.',
          tips: 'Un café en el patio y nada más — a las dos los espera una mesa.', cost: '', booking: '' },
        { start: '14:00', end: '16:00', type: 'food', title: 'Almuerzo de despedida — Barbarestan', area: 'Barbarestan · 132 D. Aghmashenebeli Ave', map: '41.71319,44.79446', highlight: true,
          desc: 'Una sola familia cocina a partir de un libro de recetas de 1874 escrito por la princesa Barbare Jorjadze — poeta y una de las primeras feministas de Georgia. Según cuentan ellos, el libro lo encontraron de casualidad en un mercado de pulgas. El menú cambia con las estaciones, y debajo del piso espera una cava. Es la última supra: sin apuro.',
          tips: 'Abre a las 14:00 en punto. Pídanle al mozo que les cuente la historia del libro — es parte de la comida.', cost: '250–400 ₾ para dos, con vino', booking: 'Reserva obligatoria: +995 551 12 11 76' },
        { start: '16:15', end: '16:40', type: 'transport', title: 'Bolt y funicular a Mtatsminda', area: 'Funicular lower station · 22 D. Chonkadze St', map: '41.69537,44.79185',
          desc: 'Diez minutos en Bolt desde el restaurante hasta la estación de abajo, y de ahí el tren de montaña de 1905 trepa cinco minutos hasta la meseta.',
          tips: 'La boletería no acepta Metromoney: se compra una tarjeta recargable del parque (2 ₾, una para los dos) y se le cargan cuatro viajes. En invierno funciona desde las 12:00.', cost: '12 ₾ por persona por tramo', booking: '', dur: '5 min' },
        { start: '16:40', end: '18:45', type: 'sightseeing', title: 'Mtatsminda: ponchiki, atardecer y la ciudad que se enciende', area: 'Mtatsminda Park · Café Funicular', map: '41.69466,44.78667', highlight: true,
          desc: '"La Montaña Sagrada", trescientos metros por encima de la ciudad. En el Café Funicular pidan ponchiki — bolas de fraile calientes rellenas de crema, por las que la gente de Tiflis sube desde hace generaciones — con una limonada Lagidze. Y después, a la baranda: el sol se pone a las 18:22, y la ciudad va prendiendo ventana tras ventana.',
          tips: '¿Niebla? La vista desaparece pero los ponchiki quedan. Bajen a más tardar a las 18:45 — hoy no se estira el horario.', cost: '~30 ₾ para dos', booking: '' },
        { start: '19:10', end: '19:55', type: 'rest', title: 'Última copa y retiro de los bolsos', area: 'Swissôtel · Atmosphere Bar (piso 7)', map: '41.70054,44.80121',
          desc: 'Retiren los bolsos, cámbiense a la ropa de vuelo y, si sobran quince minutos — una última copa en el bar del séptimo piso, frente al río.', tips: '', cost: '', booking: '' },
        { start: '20:00', end: '20:35', type: 'transport', title: 'Bolt al aeropuerto', area: 'Swissôtel → TBS',
          desc: 'Pídanle al chofer que vaya bordeando el río. El sábado a la noche Rustaveli está congestionada, y el hotel de todos modos está sobre la costanera.', tips: '', cost: '30–40 ₾', booking: '', dur: '25–35 min' },
        { start: '20:35', end: '23:35', type: 'flight', title: 'Aeropuerto: check-in, free shop, espera', area: 'Tbilisi International Airport (TBS)',
          desc: 'El check-in abre a las 20:35 y cierra a las 22:35. Después del control de seguridad: Saperavi, Kindzmarauli, vino ámbar y chacha en el free shop — en bolsa sellada se puede subir al avión. ¿Quieren sentarse tranquilos? El lounge Primeclass, en el piso 2 (unos US$52 por persona, aceptan Priority Pass).',
          tips: '', cost: '', booking: '' },
        { start: '23:35', end: '00:25', type: 'flight', title: 'IZ 420 · Tiflis → Tel Aviv', area: 'Arkia · TBS → TLV',
          desc: 'Dos horas y cincuenta en el aire. Atrasen el reloj dos horas; aterrizan el domingo a las 00:25, terminal 3.', tips: '', cost: '✓ pagado', booking: '✓ reservado' },
      ],
    },
  ],

  // ───────────────────────── ❄️ Plan B ─────────────────────────
  winter: {
    title: '❄️ ¿Un día demasiado frío? Plan B',
    intro: `Febrero en Tiflis suele ser **frío y seco**, no nevado — pero puede tocar una ola de frío, hielo en los adoquines o niebla en la montaña. Para cada día hay acá una versión calentita, armada alrededor de lo que ya está reservado 🔒 y no se mueve. El itinerario normal no cambia.`,
    forecast: '**Promedio de principios de febrero:** 7° de día, −2° de noche · ~11% de probabilidad de día con lluvia, ~4% de nieve · las olas de frío pueden bajarla a −6°. Cuando falten 15 días o menos para el vuelo, el chip que encabeza cada día del itinerario pasa a mostrar el pronóstico real.',
    days: [
      { date: '2027-02-03', dow: 'miércoles', title: 'Aterrizaje con nieve', risk: 'Casi no hay nada que cambiar',
        fixed: ['✈️ IZ 417 aterriza 21:40', '🏨 Swissôtel — recepción 24 horas', '🥟 Café Daphna 23:00 (a 110 m del hotel)'],
        plan: [
          { t: '22:20', x: 'Con nieve, los precios de Bolt saltan y la espera se alarga. **El taxi oficial del aeropuerto** (TBS Taxi, parado en la salida) — 40 ₾ precio fijo al centro.' },
          { t: '23:10', x: 'Daphna está a la vuelta de la esquina. ¿No tienen ganas de salir? El bar **Atmosphere**, en el piso 7 del hotel, abre hasta las 02:00.' },
        ],
        ideas: [] },
      { date: '2027-02-04', dow: 'jueves', title: 'La Ciudad Vieja con hielo o lluvia', risk: 'El teleférico y la bajada de la cresta son sensibles al viento y al hielo',
        fixed: ['♨️ Chreli Abano 16:00–18:00 — con nieve es lo mejor que hay', '🍽️ Shavi Lomi 20:00'],
        plan: [
          { t: '10:15', x: 'En vez de Sololaki a pie: **el Museo Nacional** (Rustaveli 3, a seis minutos del hotel, 40 ₾, abierto 10:00–18:00). Bajen directo al **Tesoro Arqueológico** del subsuelo — oro de la Cólquida de 2.500 años, el origen de la leyenda del Vellocino de Oro.' },
          { t: '11:50', x: 'Bolt hasta la torre del reloj para la función de las 12:00 (quince minutos al aire libre — vale el frío), y enseguida adentro, al **Café Gabriadze**, por un café.' },
          { t: '12:45', x: 'Se saltean el teleférico y la cresta. **El Museo de Historia de Tiflis** (Sioni 8, un antiguo caravasar, 15 ₾) — maquetas de la ciudad y estandartes de los gremios — y después, a pie y en llano, hasta los baños.' },
          { t: '14:15', x: 'Almuerzo como siempre en Khasheria; la sopa kharcho es exactamente lo que pide un día así. La sinagoga queda a cinco minutos de ahí, en llano.' },
          { t: '18:05', x: 'Después del baño, nada de andar afuera con el pelo mojado: Bolt directo a Vino Underground o al hotel.' },
        ],
        ideas: ['**Un segundo baño a la noche:** Gulo\'s Thermal Spa abre 07:00–03:00, desde 150 ₾ la hora, reservas por WhatsApp +995 557 98 93 92.', '**El Museo de Bellas Artes** (Rustaveli 7, todos los días 10:00–19:00, 40 ₾) — una enorme colección privada de arte georgiano en un edificio nuevo.'] },
      { date: '2027-02-05', dow: 'viernes', title: 'Mtsjeta con nieve, o un día de vino en la ciudad', risk: 'La ruta a Mtsjeta va por lo bajo y sigue abierta; la subida a Jvari puede estar congelada',
        fixed: ['🚙 Tour de la supra 11:00–17:00 (el operador decide los cambios)', '🎭 Teatro Gabriadze 19:00'],
        plan: [
          { t: '11:00', x: 'Con nieve fuerte, el operador suele dejar de lado Jvari y sumar el **monasterio de Samtavro**, en la propia Mtsjeta. La supra, la bodega y los khinkali son bajo techo — no se ven afectados.' },
          { t: '—', x: '**¿Se canceló el tour?** Día de vino en la ciudad: 13:00 clase de cocina (**Georgian Flavors** — clase privada en la casa de Irma, US$100 por persona; o **St. Bunny** — khinkali y khachapuri, unos 80 ₾, sale a las 13:00, 15:00 y 17:00).' },
          { t: '16:30', x: 'Degustación con sommelier en **8000 Vintages** (Tabukashvili 27, a seis minutos del hotel): 4 vinos y una tabla, 55 ₾ por persona, una hora. Se reserva en su sitio web.' },
          { t: '19:00', x: 'El teatro, como siempre — es adentro, y con calefacción.' },
        ],
        ideas: ['**Château Mukhrani Wine Studio** en Meidan (Samghebro 6) — degustaciones de la bodega real sin salir de la ciudad.', '**Cena con qvevri en un penthouse:** Bina N37 — ocho platos y dos vinos por 180 ₾ por persona, solo con reserva dos días antes.'] },
      { date: '2027-02-06', dow: 'sábado', title: 'Sábado gris', risk: 'Con lluvia el mercado queda raleado; la montaña desaparece en la niebla',
        fixed: ['🛎️ Check-out hasta las 12:00', '🍽️ Barbarestan 14:00', '🚕 Bolt al aeropuerto 20:00'],
        plan: [
          { t: '10:40', x: 'La Galería Nacional, como siempre. ¿Llueve? Quédense una hora más y pasen al **Museo Nacional**, a tres minutos de ahí.' },
          { t: '12:00', x: 'Con lluvia o nieve, la mayoría de los puestos del Puente Seco no abren. En su lugar: **Bazari Orbeliani** (un mercado gastronómico techado, a cinco minutos del hotel) — café, helado de ajika y "aguas de Lagidze" sabor estragón.' },
          { t: '16:15', x: '¿La montaña está tapada por la niebla? Dejen de lado el funicular. Vuelvan al hotel, a la **pileta y el sauna** (pidan en recepción acceso al spa también después del check-out), o una última hora en **Gulo\'s**, en los baños.' },
          { t: '19:00', x: 'Con nieve, salgan al aeropuerto quince minutos antes — 19:45.' },
        ],
        ideas: ['**Ponchiki sin la montaña:** también los sirven en Café Gabriadze y en Puri Guliani.'] },
    ],
    gear: { h: '🧣 Qué ponerse (y cómo entra en un bolso de 20×30×40)', body: `- **Puesto en el vuelo:** la campera, el calzado pesado, la bufanda y el pulóver grueso. Lo que va puesto no se pesa ni se mide.
- **Capas, no volumen:** una remera térmica finita, un pulóver, y un rompevientos o una campera de pluma. Adentro todo tiene la calefacción fuerte — sáquense una capa cada vez que entran.
- **Calzado:** un solo par con suela que agarre. Las piedras de la Ciudad Vieja resbalan incluso cuando está seco.
- **Gorro, guantes, bufanda** — para la cresta, Jvari y Mtatsminda.
- **Para el baño:** ojotas finitas y malla. La toalla se alquila ahí.
- **Ya en Israel:** decidan si agregan un carry-on (unos US$25 por tramo). Cambia toda la manera de armar el equipaje.` },
    tips: { h: '🧊 Reglas de invierno', body: `- **Hielo negro:** a la mañana y después de que oscurece. Las escaleras de Betlemi y la bajada de Narikala son los puntos complicados.
- **Los teleféricos** se detienen con viento: el teleférico de Rike, el funicular y el teleférico nuevo de Rustaveli a Mtatsminda. Siempre queda Bolt.
- **Bolt con nieve:** precio doble y espera larga. Pídanlo con quince minutos de anticipación.
- **Oscurece a las 18:20.** Todo lo que es "vista" está planeado para antes, y todo lo que es "luces" — para justo después.
- **¿Sale el sol?** Idea bonus para una hora libre: "Crónicas de Georgia" — el recorrido bonus en la pestaña de recorridos.` },
  },

  // ───────────────────────── 🔖 Reservas ─────────────────────────
  book: [
    { id: 'b-flight', kind: 'done', done: true, icon: '✈️', title: 'Vuelos Arkia · Tel Aviv ⇄ Tiflis', when: '3.2 → 6.2',
      note: `- **Ida:** IZ 417 · miércoles 3.2 · Ben Gurión (TLV) 17:05 → Tiflis 21:40
- **Vuelta:** IZ 420 · sábado 6.2 · Tiflis 23:35 → Ben Gurión (TLV) 00:25 (domingo)
- Reservado por Issta, tarifa BASIC: **sin equipaje y sin asignación de asiento**. Los boletos se envían unos días antes.
- ⚠️ En la confirmación figura **un solo pasajero** (Ezequiel).`,
      cost: 'US$290 · ₪987 (pagado)', url: 'https://www.issta.co.il/', urlLabel: 'Issta — área personal', emailQuery: 'from:issta.co.il Order Confirmation' },
    { id: 'b-hotel', kind: 'done', done: true, icon: '🏨', title: 'Swissôtel Tbilisi · 3 noches', when: '3.2 → 6.2',
      note: `- Habitación Swiss Business Advantage · 2 adultos · check-in desde las 15:00, check-out hasta las 12:00
- Se paga en el hotel, en laris. El hotel puede bloquear un depósito en la tarjeta.
- El desayuno no está incluido (US$28 por persona por noche).`,
      deadline: '2027-02-02', deadlineLabel: 'Cancelación gratis hasta el', cost: 'US$715 (se paga en el hotel)', url: 'https://secure.booking.com/myreservations.html', urlLabel: 'Gestionar en Booking.com', emailQuery: 'from:booking.com Swissôtel Tbilisi' },

    { id: 't-gil', kind: 'todo', icon: '🧑‍✈️', title: 'Confirmar que Gil también tenga boleto', when: 'Esta semana',
      urgent: '⚠️ En la confirmación de la reserva de Issta figura un solo pasajero. El hotel está reservado para dos.',
      note: 'Si el segundo boleto se reservó aparte — solo marquen ✓. Si no: exactamente los mismos vuelos (IZ 417 / IZ 420), y pídanle a Issta que vincule las dos reservas para sentarse juntos.',
      deadline: '2026-12-21', deadlineLabel: 'Verificar hasta el', url: 'https://www.issta.co.il/', urlLabel: 'Issta' },
    { id: 't-insurance', kind: 'todo', icon: '🛡️', title: 'Seguro de viaje — obligatorio para entrar a Georgia', when: 'Antes del vuelo',
      urgent: 'Sin póliza pueden no dejarlos subir al avión.',
      note: `Desde el 1.1.2026 todo visitante debe tener seguro de salud y accidentes:
- Cobertura de **al menos 30.000 ₾** (unos US$11.000), por todos los días de estadía, incluidos el de llegada y el de salida: **3–7.2.2027**
- **En inglés** (o en georgiano), con los nombres de los asegurados, las fechas, el territorio (Georgia), los riesgos y el monto de cobertura
- Issta agrega: incluir **condiciones médicas preexistentes** y **evacuación médica aérea**
- Pídanle a la aseguradora un **certificado en inglés en PDF** y guárdenlo en el celular. Lo revisan en el check-in y a veces en migraciones.`,
      deadline: '2027-02-01', deadlineLabel: 'Cerrar hasta el' },
    { id: 't-bassiani', kind: 'todo', icon: '🪩', title: 'Bassiani — registro personal (si quieren la noche del viernes)', when: 'Viernes 5.2',
      note: `Las entradas se venden solo a miembros registrados y verificados:
- **Cada uno se registra por separado** en el sitio o en la app (nombre, número de pasaporte, fecha de nacimiento). La aprobación tarda unos días.
- El line-up del 5.2 se publica unas tres semanas antes. Entrada personal con QR, 22–52 ₾.
- En la puerta: pasaporte original, y pueden rebotarlos sin explicación. Alternativa sin registro: Unholy Bar.`,
      deadline: '2027-01-15', deadlineLabel: 'Registrarse hasta el', url: 'https://bassiani.com/', urlLabel: 'bassiani.com' },
    { id: 't-gabriadze', kind: 'todo', icon: '🎭', title: 'Entradas para el teatro Gabriadze', when: 'Viernes 5.2 · 19:00',
      urgent: 'Solo ochenta butacas — se agotan rápido. Comprar el día que salgan las fechas de febrero.',
      note: `- Las fechas de febrero deberían publicarse entre fines de diciembre y mediados de enero. Revisen una vez por semana en gabriadze.com/performances.
- Se compra por **tkt.ge** (el link está en el sitio del teatro), 50–120 ₾, hasta cuatro entradas por comprador.
- Prioridad: viernes 5.2. Alternativa: jueves 4.2 (y entonces la cena pasa a OtsY, ahí al lado).
- Pregunten por WhatsApp al +995 577 55 65 94 si la función que eligieron tiene subtítulos en inglés.`,
      deadline: '2027-01-10', deadlineLabel: 'Verificar hasta el', cost: '100–240 ₾ para dos', url: 'https://gabriadze.com/performances', urlLabel: 'Cartelera' },
    { id: 't-mtskheta', kind: 'todo', icon: '🚙', title: 'El día de la supra en Mtsjeta (Eat This! Tours)', when: 'Viernes 5.2 · 11:00–17:00',
      note: `**"Mtskheta: Supra Feast & Ancient Capital"** — Jvari, bodega familiar de qvevri, taller de khinkali, mtsvadi, supra con tamada y Svetitskhoveli. Funciona todo el año, 260 ₾ por persona en tour privado, todo incluido.
- Al reservar: confirmar que sea **privado para dos** y con retiro en el Swissôtel.

**Si no hay lugar — el mismo día por cuenta propia:** chofer de GoTrip (unos 120 ₾ por auto, las esperas son gratis) + **Château Mukhrani**: visita y cuatro vinos 70 ₾ por persona, o clase magistral 145 ₾; el restaurante abre los viernes hasta las 22:00. Se reserva con 48 horas de anticipación: +995 595 99 13 15.`,
      deadline: '2027-01-20', deadlineLabel: 'Reservar hasta el', cost: '520 ₾ para dos', url: 'https://eatthistours.com/tour/wine-discovery-kartli-mtskheta-tour/', urlLabel: 'Eat This! Tours', url2: 'https://gotrip.ge/en/tours/mtskheta-tour', url2Label: 'GoTrip (alternativa)' },
    { id: 't-barbarestan', kind: 'todo', icon: '🍽️', title: 'Barbarestan — el almuerzo de despedida', when: 'Sábado 6.2 · 14:00',
      note: 'Reserva obligatoria. Mesa para dos a las **14:00** (la hora de apertura) — por teléfono al +995 551 12 11 76 o por mail a reservation@barbarestan.ge. Avisen que tienen que irse a las 16:00 a más tardar.',
      deadline: '2027-01-25', deadlineLabel: 'Reservar hasta el', cost: '250–400 ₾ para dos' },
    { id: 't-bath', kind: 'todo', icon: '♨️', title: 'Sala privada en Chreli Abano', when: 'Jueves 4.2 · 16:00–18:00',
      note: `- Pidan la sala **N2 o N4** — las únicas con pileta fría y sauna (200 ₾ por hora). Reserven **dos horas**.
- Por teléfono: **032 2 93 00 93** (09:00–22:00). La reserva en su sitio web solo funciona para fechas a partir del día siguiente.
- Cancelación hasta uno o dos días antes: reembolso del 80%.
- **¿Está lleno?** Royal Bath, sala R2 (290 ₾ — caliente, fría y sauna; royalbath.ge) o Gulo's (desde 150 ₾, por WhatsApp).`,
      deadline: '2027-01-29', deadlineLabel: 'Reservar hasta el', cost: '400 ₾ + kisa', url: 'https://royalbath.ge/en/rooms', urlLabel: 'Royal Bath (alternativa)' },
    { id: 't-shavilomi', kind: 'todo', icon: '🍽️', title: 'Shavi Lomi — la cena del jueves', when: 'Jueves 4.2 · 20:00',
      note: 'Mesa para dos a las 20:00, por teléfono al +995 322 96 09 56.',
      deadline: '2027-01-30', deadlineLabel: 'Reservar hasta el', cost: '150–220 ₾ para dos' },
    { id: 't-daphna', kind: 'todo', icon: '🥟', title: 'Café Daphna — los khinkali de la noche de llegada', when: 'Miércoles 3.2 · 23:00',
      note: 'El lugar trabaja solo con reserva. Mesa para las 23:00, y confirmen que la cocina esté abierta hasta tarde el miércoles. Plan B sin reserva: Samikitno-Machakhela en la Plaza de la Libertad (24 horas).',
      deadline: '2027-02-01', deadlineLabel: 'Reservar hasta el' },
    { id: 't-bags', kind: 'todo', icon: '🧳', title: 'Decidir: ¿carry-on o valija?', when: 'Hasta 48 horas antes',
      note: `La tarifa incluye solo un bolso personal de 20×30×40.
- **Carry-on de 8 kg:** unos US$25 por tramo comprándolo antes (US$30 en el aeropuerto)
- **Valija de 23 kg:** unos US$60 por tramo comprándola antes (US$100 en el aeropuerto)
- Idea: viajar livianos y agregar **una sola valija solo para la vuelta** si quieren traer vino de una vinoteca y no del free shop.
- Se agrega en el área personal de Arkia/Issta hasta 48 horas antes del vuelo.`,
      deadline: '2027-02-01', deadlineLabel: 'Decidir hasta el' },
    { id: 't-checkin', kind: 'todo', icon: '📲', title: 'El día anterior: check-in, horario y terminal', when: '2.2',
      note: 'El check-in online abre unas 24 horas antes. Vuelvan a revisar el **horario del vuelo** (los vuelos chárter se mueven) y la **terminal** en Ben Gurión (TLV) — Arkia despega tanto de la 1 como de la 3. También es el último día para cancelar gratis el hotel.',
      deadline: '2027-02-02', deadlineLabel: 'El día' },
    { id: 't-opera', kind: 'todo', icon: '🩰', title: 'Opcional: ballet u ópera', when: 'Jueves o viernes · 19:00',
      note: 'La programación de febrero de la Ópera (Rustaveli 25, a diez minutos del hotel) se publica en enero. Entradas desde 20 ₾ en tkt.ge. Tiene sentido sobre todo si no hay entradas para Gabriadze.',
      deadline: '2027-01-15', deadlineLabel: 'Verificar hasta el', url: 'https://opera.ge/eng/playbill', urlLabel: 'opera.ge' },
  ],

  // ───────────────────────── ✅ Preparativos ─────────────────────────
  prep: [
    { id: 'docs', title: '🛂 Documentos e ingreso', items: [
      { id: 'pass', x: 'Pasaportes vigentes (israelí / argentino — sin visa, hasta un año)' },
      { id: 'ins', x: '**Certificado del seguro en inglés** en PDF en el celular, y una copia impresa' },
      { id: 'pdf', x: 'Confirmaciones del vuelo y del hotel guardadas sin conexión (no solo en el mail)' },
      { id: 'meds', x: 'Medicamentos recetados en el envase original y con la receta · sin codeína' },
      { id: 'nsc', x: 'Revisar una semana antes el nivel de alerta del Consejo de Seguridad Nacional de Israel (NSC) para Georgia (en diciembre de 2026: nivel 2)' },
    ] },
    { id: 'apps', title: '📱 Apps y plata', items: [
      { id: 'bolt', x: '**Bolt** instalado, con una tarjeta de crédito vinculada' },
      { id: 'maps', x: 'Mapa de Tiflis descargado para usar sin conexión en Google Maps' },
      { id: 'esim', x: 'eSIM: Magti desde la app (unos 20 ₾ por semana, ilimitado) o Airalo (US$4,5 por 1GB)' },
      { id: 'translate', x: 'Google Translate con el paquete de georgiano descargado — la cámara lee menús y carteles' },
      { id: 'pwa', x: 'Este sitio guardado en la pantalla de inicio (funciona también sin señal)' },
      { id: 'card', x: 'Tarjeta de crédito sin comisión por conversión · avisarle al banco del viaje' },
    ] },
    { id: 'pack', title: '🎒 Para armar — bolso personal de 20×30×40', items: [
      { id: 'wear', x: 'Puesto en el vuelo: campera, calzado pesado, bufanda y pulóver' },
      { id: 'layers', x: 'Capas: remera térmica, pulóver, rompevientos o campera de pluma' },
      { id: 'hat', x: 'Gorro, guantes y bufanda — para la cresta, Jvari y Mtatsminda' },
      { id: 'bath', x: 'Para el baño: ojotas finitas y malla' },
      { id: 'dark', x: 'Ropa oscura y sencilla para la noche del viernes' },
      { id: 'plug', x: 'Cargador y batería portátil. Enchufes tipo C/F, 220V — la ficha israelí de dos patas entra, la de tres necesita adaptador' },
      { id: 'liq', x: 'Líquidos de hasta 100 ml en bolsa transparente' },
    ] },
    { id: 'know', title: '⭐ Para tener en cuenta', items: [
      { id: 'time', x: 'Tiflis está dos horas adelante de Israel. El sol sale a las 08:10 y se pone a las 18:20' },
      { id: 'protest', x: 'Protesta todas las noches junto al Parlamento, en Rustaveli — rodéenla; no se sumen ni saquen fotos' },
      { id: 'pda', x: 'En público: sin contacto físico. Dentro de los bares y boliches — con libertad' },
      { id: 'drugs', x: 'Cero drogas. Incluso una cantidad ínfima = multa, arresto o deportación' },
      { id: 'tip', x: 'La cuenta ya trae un 10–20% de "servicio" que en general no le llega al mozo. Lo habitual es dejar una propina de alrededor del 10% en efectivo' },
      { id: 'sos', x: 'Emergencias: 112 · Embajada de Israel: +995 32 255 6500 (Aghmashenebeli 154)' },
    ] },
  ],
});
