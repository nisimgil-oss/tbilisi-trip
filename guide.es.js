/* Tiflis 2027 — guía · comida y vino · restaurantes · experiencias (español rioplatense).
   Misma estructura que guide.he.js: id / cat / map / icon / food / ka idénticos, solo cambia el texto. */
Object.assign(window.TRIP_DATA.es, {

  guide: { sections: [
    // ───────────── Guía ─────────────
    { id: 'nutshell', icon: '🇬🇪', title: 'Georgia y Tiflis en pocas palabras', intro: 'Cinco minutos de orientación antes de aterrizar.',
      body: `Tiflis está en un valle angosto del río Mtkvari, entre sierras. Cerca de un millón y cuarto de habitantes, y todo el centro se recorre a pie.

### La geografía de ustedes
- **La margen derecha** (el lado del hotel): la avenida Rustaveli, **Sololaki** (las casas de los comerciantes), **la Ciudad Vieja** y los baños (**Abanotubani**), **Vera** (bares, Stamba) y, por encima de todo, el monte **Mtatsminda**.
- **La margen izquierda**: **Avlabari** (Metekhi, la gran catedral) y **Chugureti**, alrededor de la plaza Marjanishvili (Fabrika, Barbarestan).
- El río es la brújula: el hotel está sobre la orilla, y la Ciudad Vieja queda río abajo, a 25 minutos en terreno llano.

### Idioma
El georgiano no se parece a ningún idioma que conozcan, y tiene su propia escritura: 33 letras redondeadas, sin mayúsculas. Los jóvenes hablan buen inglés; los mayores, ruso. Los carteles de las calles también están en letras latinas.

### Historia en siete renglones
- **Antigüedad:** los reinos de Cólquida (el Vellocino de Oro) e Iberia. Vino desde hace 8000 años.
- **Siglo IV:** Santa Nino trae el cristianismo. Desde entonces, una iglesia ortodoxa independiente.
- **Siglo V:** el rey Vakhtang funda Tiflis sobre las aguas termales.
- **Siglo XII:** la edad de oro de la reina Tamar; Rustaveli escribe la epopeya nacional.
- **1801–1991:** el Imperio ruso, tres años de independencia (1918–1921) y setenta años de Unión Soviética. Stalin nació acá, en Gori.
- **1991:** independencia. **2003:** la Revolución de las Rosas.
- **Hoy:** un país tironeado entre Europa y Rusia; de ahí las protestas en Rustaveli.

### El vínculo de ustedes
- **Israel:** dos horas cuarenta de vuelo, dos horas de diferencia horaria, y decenas de miles de israelíes de origen georgiano. A los georgianos los israelíes les caen bien de verdad.
- **Argentina:** dos naciones de vino, carne a las brasas y rugby. "Los Lelos" georgianos se cruzaron con "Los Pumas" cinco veces (y todavía no ganaron), y la Argentina reconoció la independencia de Georgia ya en 1919.` },

    { id: 'baths', icon: '♨️', title: 'Los baños de azufre — la guía completa', intro: 'El onsen del Cáucaso: sala privada, agua caliente que sale de la tierra, y kisa.',
      body: `Si les gustó el onsen en Japón, es la misma idea con las reglas al revés: **sala privada** en lugar de un salón compartido, se alquila **por hora**, se puede usar malla, **los tatuajes no le importan a nadie**, y se puede hablar y reírse.

### Cómo funciona
- **1.** Lleguen quince minutos antes. La hora empieza a correr en cuanto les entregan la sala.
- **2.** En la sala: un rincón para sentarse, ducha, pileta de azufre caliente (38–40°) y, en las salas buenas, también pileta fría y sauna.
- **3.** Se duchan, entran cuatro o cinco minutos, salen a la fría, descansan. Tres rondas.
- **4.** En el medio golpea la puerta el **mekise**: diez minutos de fregado con un guante áspero (**kisa**) y un enjuague con un globo de espuma de jabón. Cada uno a su turno. Se le paga en efectivo, y se suma una propina de 5–10 ₾.
- **5.** Al final, un té y una salida sin apuro. La piel queda suave dos días.

### Qué llevar
Ojotas, malla (opcional en sala privada), agua para tomar. Las toallas y la sábana se alquilan o se compran ahí mismo (2–5 ₾). **Sáquense las joyas de plata**: el azufre las ennegrece. No entren justo después de una comida pesada ni de tomar alcohol.

### Qué baño elegir
| Baño | Salas y precio por hora | Cómo reservar |
|---|---|---|
| **Chreli Abano** (el elegido) | N2 / N4: caliente + fría + sauna — 200 ₾ · N6/N8/N9: solo caliente — 130 ₾ | Teléfono 032 2 93 00 93 · abierto 9:00–23:00 |
| **Royal Bath** | R2: caliente + fría + sauna — 290 ₾ · R1: caliente + fría — 190 ₾ | royalbath.ge (también hay salas para el mismo día) · 8:00–23:00 |
| **Gulo's Thermal Spa** | 8 salas, 150–300 ₾; hasta la más barata incluye pileta fría | WhatsApp +995 557 98 93 92 · abierto 7:00–3:00 |
| **King Erekle's** | Junior 200 ₾ · Lux 400 ₾ (caliente + fría) | Por teléfono o en el sitio web · 9:00–23:00 |
| **Baño n.º 5** | Salón público para hombres: 10 ₾ por persona | Sin reserva · 8:00–21:00 |

El precio es **por sala**, no por persona. Kisa: 20–30 ₾ por persona. Dos hombres que reservan una sala juntos es lo más normal del mundo: así es exactamente como van los georgianos a los baños, con un amigo o con un hermano.` },

    { id: 'getting-around', icon: '🚕', title: 'Cómo moverse: Bolt, teleféricos y a pie', intro: 'El centro se camina; para todo lo demás está Bolt, por siete laris.',
      body: `### Bolt — para casi todo
- Un viaje dentro del centro: **7–12 ₾**. Al aeropuerto: **30–40 ₾**, 25–35 minutos.
- Se paga por la app. **Siempre verifiquen que la patente coincida.**
- No se suban a taxis que paran en la calle ni a los que esperan afuera de los boliches.
- Con nieve y en hora pico el precio salta y la espera se alarga: pidan con quince minutos de anticipación.

### Teleféricos
| Qué | Precio | Cómo se paga | Horario |
|---|---|---|---|
| Teleférico Rike → Narikala | 2.5 ₾ por tramo | Tarjeta Metromoney (2 ₾) | 10:00–22:00 |
| Funicular a Mtatsminda | 12 ₾ por tramo | Tarjeta recargable del parque (2 ₾) — no Metromoney | En invierno, desde las 12:00 hasta la noche |
| El teleférico nuevo Rustaveli 52 → Mtatsminda | 12 ₾ | La misma tarjeta del parque | 11:00–22:30 |

Una sola tarjeta alcanza para los dos. Todos los teleféricos se detienen con viento fuerte.

### Metro y colectivo
1 ₾ por noventa minutos, con Metromoney o apoyando la tarjeta de crédito. En este viaje probablemente no los necesiten.

### A pie desde el hotel
| Adónde | Tiempo |
|---|---|
| El Puente Seco | 3 min |
| Avenida Rustaveli (la Galería Nacional) | 6 min, subida suave |
| El Parlamento | 9 min |
| Plaza de la Libertad | 13 min |
| La Ópera | 10 min |
| Estación inferior del funicular | 16–20 min, subida en serio |
| Los baños | 26 min, en llano |

### La protesta en Rustaveli
Todas las noches, frente al Parlamento, desde noviembre de 2024; la más grande es la del sábado a la noche. En general es pacífica, pero **no se sumen ni saquen fotos**: hubo extranjeros multados. Si tienen que pasar, den la vuelta por las calles del río.` },

    { id: 'money', icon: '💰', title: 'Plata, propinas y precios', intro: 'Lari (₾), tarjeta de crédito en casi todos lados, y poco efectivo.',
      body: `**₾1 ≈ ₪1.28 · US$1 ≈ ₾2.59** (diciembre de 2026). Cuenta rápida: precio en laris más un cuarto = shekels. También hay una calculadora en la pestaña "Costos".

### Tarjeta y efectivo
- La tarjeta de crédito se acepta en casi todos lados, incluidos Bolt y los cafés chicos.
- **Hace falta efectivo** para: la kisa en los baños, el mercado del Puente Seco, las velas en las iglesias, las propinas, y monedas de 20 tetri.
- Cajeros sin comisión: **Basisbank** y **Cartu Bank**. TBC cobra 5 ₾; Bank of Georgia, 1.8%.
- Cuando el cajero o el posnet ofrezcan cobrar en shekels/dólares, elijan **laris**.
- El lari no se puede cambiar fuera de Georgia. Gasten todo antes del vuelo.

### Propinas
En la cuenta ya figura un "servicio" del **10%** (en lugares de categoría, hasta 18–20%), y en general no le llega al mozo. Una propina extra de alrededor del 10%, en efectivo, es lo habitual cuando estuvo bien. En Bolt y en los baños: se redondea para arriba.

### Cuánto sale cada cosa
| Qué | ₾ |
|---|---|
| Capuchino | 8–12 |
| Un khinkali | 2–2.5 |
| Khachapuri adjaruli | 18–25 |
| Copa de vino en un bar de vinos | 7–20 |
| Cóctel | 20–25 |
| Cena para dos en un buen restaurante, con vino | 150–200 |
| Comida sencilla para dos | 60–80 |
| Bolt en el centro | 7–12 |
| Entrada a un museo | 15–40 |` },

    { id: 'entry', icon: '🛂', title: 'Ingreso, seguro y documentos', intro: 'Sin visa, pero con póliza.',
      body: `### Visa y pasaporte
El pasaporte israelí y el pasaporte argentino entran **sin visa, hasta un año**. El pasaporte tiene que estar vigente durante toda la estadía.

### Seguro — obligatorio desde el 1.1.2026
- Seguro de **salud y accidentes** con una cobertura de **al menos 30.000 ₾** (unos US$11.000).
- Para todos los días de la estadía, incluidos el día de llegada y el de salida.
- **En inglés o en georgiano**, impreso o digital, con: nombres, fechas, territorio (Georgia), riesgos cubiertos y monto de la cobertura.
- Lo controlan sobre todo **en el check-in de la aerolínea**, y quien no lo tenga puede quedarse sin embarcar. A veces también en el control de pasaportes.
- Issta recomienda que la póliza incluya condiciones médicas preexistentes y traslado aéreo sanitario.

### Medicamentos
Las reglas son estrictas. Medicamentos recetados: solo en su envase original y con receta o carta del médico en inglés. **La codeína está totalmente prohibida**; hubo israelíes demorados en el ingreso por medicamentos.

### Israelíes en Georgia
- Según las fuentes consultadas en diciembre de 2026, la advertencia de viaje del Consejo de Seguridad Nacional de Israel (NSC) es de **nivel 2** ("amenaza ocasional"). **Vuelvan a verificar una semana antes** en el sitio del NSC.
- Las indicaciones: nada de símbolos israelíes o judíos a la vista en la calle, no publicar la ubicación en tiempo real, y estar atentos cerca de sitios judíos.
- **Embajada de Israel:** avenida Aghmashenebeli 154 · +995 32 255 6500
- **Emergencias en Georgia:** 112 (hay operadores que hablan inglés).` },

    { id: 'gay', icon: '🏳️‍🌈', title: 'Una pareja gay en Tiflis — panorama honesto', intro: 'Ni alarmante ni color de rosa: qué dice la ley y qué se hace en la práctica.',
      body: `### Qué dice la ley
- Las relaciones entre personas del mismo sexo son **legales** en Georgia (desde 2000).
- La ley de "valores familiares", vigente desde diciembre de 2024, prohíbe el **reconocimiento** de los matrimonios entre personas del mismo sexo (incluso los celebrados en el exterior), la adopción, el cambio de género y la "**propaganda**": la representación positiva de parejas del mismo sexo en escuelas, en radio y televisión, en publicidad y en reuniones públicas. La sanción: multa administrativa.
- La ley **no** prohíbe ser gay, compartir una habitación de hotel ni manejar un boliche. Hasta fines de 2026 **no se documentó un solo caso** de un turista, un huésped de hotel o un boliche sancionados en virtud de ella.

### Qué significa en la práctica
- La sociedad es conservadora: desde 2024 no hay marcha del Orgullo, y las organizaciones de la comunidad se van achicando. La violencia documentada se dirige sobre todo contra activistas y contra personas que se ven "distintas".
- **En la calle: sin contacto físico y sin besos.** Igual que en cualquier ciudad conservadora.
- **En el hotel:** cadena internacional, una habitación y cama matrimonial: no es un tema.
- **Dentro de los bares y boliches de la comunidad:** libertad total.
- **En los baños:** dos hombres en una sala privada es algo de rutina. Los baños no son un lugar de encuentro, y en la ciudad no hay saunas gay.

### Dónde estar tranquilos
Vera (la calle Vashlovani, Stamba), los bares de vinos de Sololaki y el patio de Fabrika.

### Apps
Grindr está activo; la mayoría de los perfiles no muestra la cara. Hay casos documentados de citas que resultaron ser una emboscada. Si se encuentran con alguien: **solo en un bar concurrido**, nunca en una dirección particular ni en la habitación, y lleguen por su cuenta, en Bolt.

### Los lugares
| Lugar | Qué | Cuándo |
|---|---|---|
| **Success Bar** · Vashlovani 3 | El bar gay de más trayectoria; drag y karaoke | Jueves–domingo 20:00–03:00 |
| **Mozaika** · Vashlovani 8 | Bar de barrio, shows los sábados | Todas las noches desde las 18:00 |
| **Unholy Bar** · Bambis Rigi 12 | Bar gay para bailar | Viernes–sábado 23:00–06:00 |
| **Bassiani / Horoom** · estadio Dinamo | El techno famoso; solo para miembros registrados | Viernes–sábado desde la medianoche |
| **Café Gallery** · Griboedov 34 | Café de día, boliche de noche | Viernes–sábado |
| **KHIDI** · debajo del puente | Techno duro; registro en el sitio web | Viernes–sábado desde la medianoche |

Antes de salir, verifiquen en Instagram que el lugar esté abierto: acá las cosas cambian rápido.

### Si pasa algo
**112**, y enseguida después la recepción del hotel y la embajada. La policía no siempre es receptiva cuando hay un trasfondo homofóbico; por eso se involucra al hotel.

### Y tres reglas más para la noche
- **Cero drogas.** Desde 2025, incluso una cantidad ínfima significa multa, detención de hasta 60 días o deportación, y negarse al test es una infracción en sí misma.
- **Cuiden el vaso.** Se reportaron casos de bebidas adulteradas.
- Un "amigo nuevo" que los invita a un bar que no aparece en Google Maps: es la estafa clásica de la cuenta inflada. Digan que no, con amabilidad.` },

    { id: 'phrases', icon: '🗣️', title: 'Georgiano en dos minutos', intro: 'Doce palabras que abren cualquier puerta.',
      body: 'Nadie espera que hablen georgiano, y por eso una sola palabra hace maravillas. Un "madloba" al mozo vale una sonrisa; un "gaumarjos" en una mesa vale una copa por cuenta de la casa. El sonido ღ (gh) se parece a la erre gutural del hebreo israelí (o a la r francesa).',
      cards: [
        { ka: true, name: 'გამარჯობა', sub: 'gamarjoba', desc: 'Hola (ga-mar-yo-ba). Literalmente: "victoria". Se responde: gagimarjos.' },
        { ka: true, name: 'მადლობა', sub: 'madloba', desc: 'Gracias. "Didi madloba" = muchas gracias.' },
        { ka: true, name: 'გაუმარჯოს!', sub: 'gaumarjos!', desc: '¡Salud! (ga-u-mar-yos). Se dice al final de cada brindis, y recién entonces se toma.' },
        { ka: true, name: 'კი / არა', sub: 'ki / ara', desc: 'Sí / no. La forma cortés de "sí": diakh.' },
        { ka: true, name: 'თუ შეიძლება', sub: 'tu sheidzleba', desc: 'Por favor (cuando se pide algo).' },
        { ka: true, name: 'ბოდიში', sub: 'bodishi', desc: 'Perdón.' },
        { ka: true, name: 'გემრიელია', sub: 'gemrielia', desc: '¡Rico! (gue-mri-e-li-a). El elogio que toda cocinera espera.' },
        { ka: true, name: 'ანგარიში', sub: 'angarishi', desc: 'La cuenta. "Angarishi, tu sheidzleba".' },
        { ka: true, name: 'რა ღირს?', sub: 'ra ghirs?', desc: '¿Cuánto sale? (la "gh" es la erre gutural). Útil en el Puente Seco.' },
        { ka: true, name: 'ღვინო · წყალი', sub: 'ghvino · tsqali', desc: 'Vino · agua. "ერთი ღვინო" (erti ghvino) = un vino.' },
        { ka: true, name: 'ნახვამდის', sub: 'nakhvamdis', desc: 'Hasta luego (naj-vam-dis). Literalmente: "hasta la vista".' },
        { ka: true, name: 'გენაცვალე', sub: 'genatsvale', desc: 'Una palabra de cariño que no tiene traducción (gue-na-tsva-le): "yo en tu lugar", que tus penas me las lleve yo. La van a escuchar de boca de cualquier abuela.' },
      ] },

    { id: 'weather', icon: '🧣', title: 'Clima y qué llevar — sin valija', intro: 'Frío, seco, y con la calefacción fuerte adentro.',
      body: `### Qué esperar
- **De día:** 7° en promedio. **De noche:** −2°. Las olas de frío pueden bajarla hasta −6°.
- **Precipitaciones:** pocas; alrededor de un 11% de probabilidad de un día con lluvia, y la nieve es rara.
- **Luz:** amanece a las 08:10, atardece a las 18:20. El día es corto; por eso las mañanas empiezan a las 09:00 y las vistas están planeadas para el mediodía.
- **Adentro hace mucho calor:** restaurantes, museos y taxis tienen la calefacción a pleno. Capas fáciles de sacarse.

### Cómo armar el bolso de 20×30×40
- **Para el vuelo, llévense puesto** todo lo que abulta: campera, zapatos, pulóver, bufanda.
- Dos camisetas térmicas finas, tres remeras, un pantalón extra, calzoncillos y medias para cuatro días.
- Gorro, guantes, ojotas finas y malla (para los baños y para el spa del hotel).
- Para la noche del viernes: una remera oscura y sencilla. Ese es todo el código de vestimenta.
- Artículos de tocador en envases de hasta 100 ml; en el hotel está lo básico.

### Y si no entra
Un carry-on de 8 kg sale unos US$25 por tramo si se reserva con anticipación. Vale la pena sobre todo a la vuelta, si compraron cosas.` },

    { id: 'connectivity', icon: '📱', title: 'eSIM, apps y electricidad', intro: 'Qué instalar antes de despegar.',
      body: `### Internet
- **Magti** (la mejor red): eSIM desde la app MyMagti o en un local de la ciudad con el pasaporte; unos 20 ₾ por semana, ilimitado.
- **Airalo:** US$4.5 por 1 GB para una semana. Lo más simple; se instala antes de salir de Israel.
- El puesto de Magti en el aeropuerto atiende las 24 horas, pero vende paquetes para turistas a 60 ₾.
- Buen Wi-Fi en el hotel y en casi todos los cafés.

### Apps
- **Bolt** — con la tarjeta ya vinculada de antemano.
- **Google Maps** — descarguen Tiflis para usarlo sin conexión. Los horarios que figuran ahí suelen estar actualizados.
- **Google Translate** — descarguen el georgiano; la cámara traduce menús y carteles.
- **tkt.ge** — entradas para el Gabriadze y para la ópera.
- **Este sitio** — "Agregar a la pantalla de inicio", y funciona también sin conexión.

### Electricidad y agua
- Tomacorrientes tipo C/F, 220V. Un cargador israelí de dos patas entra tal cual; un enchufe de tres patas necesita adaptador.
- El agua de la canilla es segura, pero rica en minerales. Para quien sea sensible, agua en botella (1–3 ₾).` },

    { id: 'legends', icon: '📜', title: 'Leyendas e historias para el camino', intro: 'Ocho historias cortas que vuelven más interesante cada rincón.',
      body: `### La tierra que Dios se había guardado para sí
Cuando Dios repartió las tierras entre los pueblos, los georgianos llegaron tarde: estaban sentados en un banquete, brindando a su salud. Cuando llegaron, ya no quedaba nada. "Nos demoramos porque levantamos las copas en tu honor", explicaron. Dios sonrió y les dio la parcela que se había guardado para sí.

### El Vellocino de Oro
Jasón y los argonautas navegaron hasta Cólquida —el oeste de la Georgia actual— para robar el Vellocino de Oro, con la ayuda de la princesa Medea. Los investigadores creen que la leyenda tiene una base real: en las montañas de Svaneti se acostumbraba filtrar el oro de los arroyos con cueros de oveja.

### Prometeo vive acá
El monte al que encadenaron a Prometeo está en el Cáucaso. Los georgianos tienen su propia versión, no menos antigua: el héroe **Amirani**, encadenado a una roca en las montañas.

### La reina que fue rey
Tamar (1184–1213) fue coronada con el título de "mepe": rey, no reina. En su época, Georgia se extendía del mar Negro al Caspio. Rustaveli le dedicó "El caballero de la piel de tigre", la epopeya que en otros tiempos toda novia georgiana recibía en su dote.

### Tres escrituras
El georgiano tiene tres escrituras que evolucionaron una de la otra. Hoy se escribe en **mkhedruli**: 33 letras, sin mayúsculas. La UNESCO declaró a las tres patrimonio de la humanidad en 2016.

### Una canción en el espacio
En 1977 se lanzaron al espacio, en el "Disco de Oro" de las Voyager, 27 piezas musicales de la Tierra. Una de ellas: **"Chakrulo"**, una canción de mesa polifónica de Kajetia. Todavía está en camino.

### Borjgali
El sol de siete alas que está en el emblema de este sitio es un antiguo símbolo georgiano del sol y de la eternidad. Aparece en las monedas, en los pasaportes y en la camiseta de la selección de rugby.

### Shemomechama
Un verbo georgiano imposible de traducir en una sola palabra: "no era mi intención, pero de alguna manera me comí todo". Lo van a usar por lo menos dos veces.` },

    { id: 'events', icon: '📅', title: 'Qué pasa en sus fechas', intro: '3–6 de febrero de 2027: calma, invierno y una ciudad que funciona con normalidad.',
      body: `- **No hay feriados** en sus fechas. Todo abre normalmente; los museos estatales cierran solo los lunes.
- **La avenida Rustaveli** reabrió en diciembre de 2026 después de una remodelación; puede que todavía haya obras menores.
- **La fortaleza de Narikala** está cerrada por restauración. El sendero de la cresta, el teleférico y la Madre de Georgia están abiertos.
- **Teatro Gabriadze:** las fechas de febrero salen a la venta entre fines de diciembre y mediados de enero.
- **Ópera y ballet:** la programación se publica alrededor de un mes antes, en opera.ge.
- **Bassiani:** el line-up del 5.2 se publica unas tres semanas antes.
- **Danza georgiana:** la compañía Sukhishvili está de gira por Europa hasta marzo; no hay función en Tiflis.
- **La protesta** frente al Parlamento: todas las noches, más concurrida los sábados.

### Shabat
- Comienzo del Shabat, viernes 5.2: **18:02**. Fin del Shabat, 6.2: **19:05**.
- La Gran Sinagoga: Kote Afkhazi 45. Beit Jabad: Bambis Rigi 7 (comidas de Shabat con inscripción previa; el restaurante kosher Mendi's está en el mismo lugar).` },

    // ───────────── Comida y vino ─────────────
    { id: 'food-101', food: true, icon: '🥟', title: 'La comida georgiana — qué pedir', intro: 'Nueces, hierbas frescas, queso y fuego. Y todo al centro de la mesa.',
      body: `La comida georgiana no se parece ni a la rusa ni a la turca. La base: **nueces molidas**, muchísimas **hierbas frescas** (cilantro, estragón, albahaca morada), **ciruelas ácidas**, granadas y quesos salados. Todo se sirve al centro, y se comparte.

### Cómo pedir para dos
- Dos platos fríos (pkhali, badrijani, ensalada con nueces)
- Algo de masa (khachapuri **o** khinkali, no los dos)
- Uno o dos platos calientes (un guiso, una sopa o mtsvadi)
- Pidan menos de lo que les parezca. Siempre se puede agregar.

### Invierno
Es la temporada de **sopas y guisos**: kharcho, chikhirtma, lobio en cazuela, shkmeruli. Los platos de primavera y verano (chakapuli con ciruelas verdes, ajapsandali) ahora no están en su mejor momento; no insistan con ellos.`,
      cards: [
        { name: 'Khachapuri adjaruli', sub: 'la barca con huevo', desc: 'Una barca de masa llena de queso, con un huevo y manteca en el medio. Se mezcla, se arrancan pedazos de los bordes y se mojan. Uno para dos.' },
        { name: 'Khachapuri imeruli', sub: 'el redondo clásico', desc: 'El redondo, cerrado, el de siempre: el que se hornea en cada casa. El megruli es igual, con más queso por arriba.' },
        { name: 'Khinkali', sub: 'dumplings de carne y caldo', desc: 'Bolsitas de masa con carne y caldo adentro. Se comen con la mano, solo con pimienta negra. El detalle completo, en la sección siguiente.' },
        { name: 'Pkhali', sub: 'bocados de verdura y nuez', desc: 'Bolitas frías de espinaca, remolacha o chauchas, molidas con nueces, ajo y cilantro. Granada por arriba.' },
        { name: 'Badrijani nigvzit', sub: 'rollitos de berenjena con nuez', desc: 'Rollitos de berenjena frita rellenos de pasta de nueces. El primer plato del que todos se enamoran.' },
        { name: 'Lobio y mchadi', sub: 'porotos y pan de maíz', desc: 'Guiso de porotos colorados en cazuela de barro, con pan de maíz y pickles. La comida del alma del invierno.' },
        { name: 'Kharcho', sub: 'sopa de carne con nuez', desc: 'Sopa espesa de carne vacuna con arroz, nueces y ciruelas ácidas. La versión mingreliana: sin arroz, casi un guiso.' },
        { name: 'Chikhirtma', sub: 'sopa de pollo y yema', desc: 'Sopa de pollo que se espesa con yema y vinagre. Suena raro, se siente como un abrazo.' },
        { name: 'Shkmeruli', sub: 'pollo en ajo y leche', desc: 'Pollo asado en sartén de barro, nadando en una salsa de ajo y leche. De la región de Racha. Se limpia el plato con pan.' },
        { name: 'Mtsvadi', sub: 'brochettes a las brasas', desc: 'Brochettes de cerdo o de ternera sobre brasas de sarmiento, con cebolla cruda y granada. El asado local: sal, fuego, paciencia.' },
        { name: 'Ostri y chashushuli', sub: 'carne picante en cazuela', desc: 'Guisos picantes de carne vacuna con tomate y hierbas. Llegan hirviendo en un cuenco de barro.' },
        { name: 'Elarji', sub: 'polenta con mucho queso', desc: 'Polenta mingreliana que se estira como chicle de tanto queso sulguni que lleva. Se come rápido, antes de que se endurezca.' },
        { name: 'Kubdari y lobiani', sub: 'panes rellenos', desc: 'Panes rellenos: el kubdari, con carne condimentada, de Svaneti; el lobiani, con porotos.' },
        { name: 'Jonjoli', sub: 'flores en vinagre', desc: 'Flores encurtidas de un arbusto local. Ácido y raro, y perfecto al lado de la carne.' },
        { name: 'Tkemali y ajika', sub: 'las salsas de la mesa', desc: 'Las salsas de toda mesa: ciruelas ácidas (verde o roja) y una pasta de ají picante.' },
        { name: 'Churchkhela y tklapi', sub: 'dulces de uva y fruta', desc: 'Nueces bañadas en jugo de uva espesado, y una lámina fina de fruta. El souvenir comestible: entra en el bolso de mano.' },
        { name: 'Ponchiki', sub: 'bolas de fraile con crema', desc: 'Bolas de fraile calentitas, rellenas de crema. Las clásicas: en el Café Funicular, arriba en el monte.' },
        { name: 'Aguas Lagidze y Borjomi', sub: 'limonada y agua mineral', desc: 'Limonada con jarabe de estragón o de chocolate; y un agua mineral volcánica y salada: el remedio nacional para la mañana siguiente.' },
      ] },

    { id: 'khinkali', food: true, icon: '🥟', title: 'Khinkali — las reglas del ritual', intro: 'Hay una sola manera correcta, y toda la mesa va a fijarse si la conocen.',
      body: `### Cómo se comen
- **1.** Se espolvorea pimienta negra. Es el único condimento: sin salsa.
- **2.** Se agarran del nudo de masa (el "sombrero") y se dan vuelta.
- **3.** Se muerde una esquinita y **se toma el caldo**. Al que se le derrama el caldo en el plato, perdió.
- **4.** Se come el resto **y se deja el nudo** en el plato. Así se cuentan.
- **5.** Sin cuchillo ni tenedor. Nunca.

### Qué pedir
- **Kalakuri** ("de ciudad"): carne con hierbas frescas. El clásico de Tiflis.
- **Mtiuluri / khevsuruli** ("de montaña"): solo carne, cebolla y pimienta; el original.
- De queso (nadughi), de hongos o de papa, para variar.
- En la mayoría de los lugares el mínimo es de **cinco unidades de cada tipo**; en Daphna no hay mínimo. De cinco a ocho por persona es una comida.

### Bueno saber
- Llegan hirviendo. Esperen un minuto.
- Los khinkali que se enfriaron se fríen al día siguiente, y hay lugares que los sirven así a propósito.
- Con los khinkali se toma cerveza o chacha. Es la única comida en la que la cerveza es aceptable.` },

    { id: 'wine', food: true, icon: '🍷', title: 'Vino georgiano — qvevri, ámbar y Saperavi', intro: '8000 vendimias, más de 500 variedades y un método que no existe en ningún otro lugar.',
      body: `### Dos tradiciones
- **"Europea":** vino límpido, de acero inoxidable o de barrica, como el que conocen.
- **Qvevri:** las uvas fermentan con los hollejos y las semillas en una tinaja de barro enterrada, durante medio año. Un blanco hecho así sale **ámbar**: anaranjado, tánico, con gusto a damasco seco, té y nueces.

En un bar de vinos, simplemente pregunten: **"¿qvevri?"**, y pidan probar un ámbar y un tinto.

### Por qué es especial
La evidencia química de vino más antigua del mundo se encontró acá: vasijas de 8000 años, al sur de Tiflis. Algunos lingüistas creen que también la palabra misma —wine, vino, el hebreo "yáyin"— está emparentada con el georgiano **ღვინო** (ghvino).

### Para el argentino de la pareja
El Saperavi es la respuesta georgiana al Malbec: oscuro como la tinta, ácido, y nacido para la carne a la parrilla. La diferencia: es una de las pocas variedades del mundo que **tienen roja también la pulpa**.

### Dónde tomar
Vino Underground (natural, qvevri) · 8000 Vintages (la mayor cantidad de etiquetas, degustación guiada) · DADI · la "ventana del vino" de la calle Atoneli, cerca del hotel.

### Para llevar a casa
No hay valija, así que solo del free shop, después del control de seguridad. Busquen: Saperavi seco, un ámbar de Kisi o de Rkatsiteli, y una botellita de chacha.`,
      cards: [
        { name: 'Saperavi', sub: 'Saperavi · tinto seco', desc: 'La variedad nacional. Negro violáceo, guinda ácida y humo. Para la carne, para los khinkali y para el invierno.' },
        { name: 'Ámbar (qvevri)', sub: 'Rkatsiteli · Kisi · Mtsvane', desc: 'Blancos que fermentaron con los hollejos. Kisi, el aromático y delicado; Rkatsiteli, el caballito de batalla; Mtsvane, el floral.' },
        { name: 'Kindzmarauli', sub: 'Kindzmarauli · tinto semidulce', desc: 'Un Saperavi de dulzor natural. El vino que amaban las abuelas georgianas (y Stalin). Una copa, para el postre.' },
        { name: 'Chinuri', sub: 'Chinuri · Kartli', desc: 'El blanco de la región que van a visitar el viernes: liviano, ácido y a veces naturalmente burbujeante.' },
        { name: 'Tsinandali', sub: 'Tsinandali · blanco seco', desc: 'El blanco "europeo" clásico de Kajetia. Una elección segura para quien no se lleva bien con el ámbar.' },
        { name: 'Chacha', sub: 'Chacha', desc: 'Destilado de hollejos de uva, 40–60%. Se toma de a sorbos, no de un trago. En Chacha Time hay cuarenta variedades.' },
      ] },

    { id: 'supra', food: true, icon: '🥂', title: 'Supra y tamada — cómo sentarse a la mesa', intro: 'El banquete georgiano no es una comida. Es un ritual con reglas.',
      body: `"Supra" significa mantel. En la práctica: una mesa cubierta de platos de punta a punta, y un **tamada** —el que preside la mesa— que la conduce a través de una serie de brindis. El viernes se van a sentar a una así.

### Las reglas
- **Se toma únicamente después de un brindis.** Nunca por cuenta propia, ni en el medio.
- El tamada brinda; cada uno agrega una frase propia y dice **"¡Gaumarjos!"**
- **"Alaverdi"**: el tamada le pasa el brindis a alguien en particular. Si son ustedes: se paran, agregan algo personal, toman.
- **"Bolomde"**: hasta el fondo. Como invitados pueden tomar apenas un sorbo, pero no saltearse el brindis.
- **Kantsi**: cuerno para beber. No se puede apoyar hasta que esté vacío; esa es toda la idea.

### El orden de los brindis (más o menos)
- Por Dios y por la paz
- Por el motivo que nos reunió, y por los invitados
- Por los padres y por los antepasados
- Por los que ya no están (se vuelca una gota de vino sobre el pan)
- Por los hijos y por el futuro
- Por las mujeres, por el amor, por la amistad
- Por Georgia, y por los países de donde vinieron
- Por el tamada y por la casa anfitriona

### Cómo sobrevivir
- Coman todo el tiempo, y tomen agua entre copa y copa.
- Un buen brindis es corto, personal y termina con una sonrisa. Preparen uno de antemano —sobre la amistad entre Israel, la Argentina y Georgia— y la mesa es de ustedes.
- No se brinda con cerveza. En la ciudad se considera casi un insulto; en la montaña, en cambio, es lo habitual.` },

    { id: 'eating-out', food: true, icon: '🧾', title: 'En el restaurante — horarios, servicio y cuenta', intro: 'Los detalles que ahorran momentos incómodos.',
      body: `- **Horarios:** los lugares "especiales" abren recién a las 13:00–14:00. Las cocinas cierran entre las 22:30 y la medianoche.
- **Reservas:** por teléfono, por WhatsApp o por Instagram. Si se complica, la recepción del hotel llama por ustedes con gusto.
- **Ritmo:** los platos salen cuando están listos, no en orden. No es desorden, es el sistema.
- **Pan:** se pide y se paga aparte, y vale la pena: shoti, un pan con forma de barca que se hornea contra la pared de un horno de barro (**tone**).
- **Agua:** el agua de la canilla no llega sola a la mesa. Pidan una botella, o pidan Borjomi.
- **Servicio:** 10% en la cuenta, hasta 18–20% en lugares de categoría. Propina extra: opcional.
- **Fumar:** prohibido adentro, permitido en las terrazas.
- **Menús:** casi siempre también en inglés.
- **Porciones:** muy generosas. Tres platos para dos es una comida.
- **Vegetarianos:** un paraíso. La mitad de la cocina es verduras, nueces y queso.` },
  ] },

  // ───────────────────────── 🍷 Restaurantes, bares y cafés ─────────────────────────
  restaurants: [
    // ⭐ Noche especial
    { name: 'Barbarestan', cat: 'special', area: 'Aghmashenebeli Ave 132 · margen izquierda', map: '41.71319,44.79446', plan: 'sábado 14:00',
      cuisine: 'Cocina de un libro de recetas de 1874', why: 'Una familia que cocina a partir del libro de la princesa Barbare Jorjadze. Un salón con aire de casa, una cava y mozos que cuentan la historia. El almuerzo de despedida de ustedes.',
      dish: 'El menú es de estación: pregunten qué salió del libro esta semana', price: '120–200 por persona', hours: '14:00–23:00', booking: 'Reserva obligatoria: +995 551 12 11 76' },
    { name: 'Shavi Lomi', cat: 'special', area: 'Kvlividze 30 · margen izquierda', map: '41.70854,44.80612', plan: 'jueves 20:00',
      cuisine: 'Georgiana moderna, en una casa sin cartel', why: '"El León Negro" de la chef Meriko Gubeladze. Chimenea, alfombras y la sensación de estar comiendo en casa de amigos con muy buen gusto.',
      dish: 'La bandeja gobi, khinkali chiquitos', price: '60–100 por persona', hours: '13:00–01:00', booking: '+995 322 96 09 56' },
    { name: 'Bina N37', cat: 'special', area: 'Mgaloblishvili 5A · Saburtalo', map: '41.73344,44.76719',
      cuisine: 'Cena a puertas cerradas, con qvevri en un penthouse', why: 'Un médico que se hizo productor de vino y enterró tinajas qvevri en lo que era una pileta de natación, en el octavo piso. Ocho platos, dos vinos y chacha: la supra más auténtica de la ciudad. La alternativa si el tour del viernes no sale.',
      dish: 'Menú fijo', price: '180 por persona', hours: 'Solo con reserva', booking: 'Reserva obligatoria, al menos dos días antes' },
    { name: 'OtsY', cat: 'special', area: 'Shavteli 20 · Ciudad Vieja', map: '41.69554,44.80647',
      cuisine: '"Cocina de Tiflis"', why: 'Frente al teatro Gabriadze: la comida natural después de la función, si quieren algo más que un café.',
      dish: 'Cachete vacuno al Saperavi, trucha de Borjomi', price: '70–120 por persona', hours: 'Verificar', booking: 'Reserva recomendada' },
    { name: 'Keto & Kote', cat: 'special', area: 'Zandukeli Dead End 3 · Vera', map: '41.70482,44.78857',
      cuisine: 'Georgiana refinada, en una antigua casona', why: 'Una casa con balcón de madera sobre Vera. Romántico, tranquilo, y a tres minutos de la calle Vashlovani.',
      dish: 'Carne vacuna desmechada, dolma, khinkali chiquitos al pesto', price: '70–120 por persona', hours: '14:00–00:00', booking: 'Reserva recomendada' },
    { name: 'Iasamani', cat: 'special', area: 'Asatiani 33 · Sololaki', map: '41.68964,44.79848',
      cuisine: 'Georgiana moderna y cócteles', why: 'Una casa urbana de Sololaki, de techos altos. Buena alternativa para el jueves si Shavi Lomi está lleno.',
      dish: '', price: '70–110 por persona', hours: '13:00–00:00 (viernes–sábado hasta 01:00)', booking: '+995 551 63 42 42' },

    // 🍲 Georgiano clásico
    { name: 'Culinarium Khasheria', cat: 'georgian', area: 'Samghebro 9 · frente a los baños', map: '41.68904,44.80986', plan: 'jueves 14:15',
      cuisine: 'Sopas y comida para después de los baños', why: 'La cocina de Tekuna Gachechiladze, una de las chefs más influyentes de Georgia. Reabrió en junio de 2026.',
      dish: 'Kharcho, chikhirtma, khashi', price: '30–60 por persona', hours: 'Verificar', booking: '' },
    { name: 'Chashnagiri', cat: 'georgian', area: 'Kote Afkhazi 25 · Ciudad Vieja', map: '41.69329,44.80464',
      cuisine: 'Clásicos sin sorpresas', why: 'El plan B seguro: siempre abierto, siempre razonable, cerca de la sinagoga y de los baños.',
      dish: 'Shkmeruli, mtsvadi de pollo', price: '30–60 por persona', hours: '11:00–23:30', booking: 'No hace falta' },
    { name: 'Salobie Bia', cat: 'georgian', area: 'Rustaveli 17 · debajo del teatro', map: '41.69960,44.79743',
      cuisine: 'Comida casera en un sótano', why: 'A cinco minutos del hotel. Lobio en cazuela, kubdari y sorbete de tkemali para terminar.',
      dish: 'Lobio en cazuela de barro', price: '30–60 por persona', hours: '12:00–22:30', booking: 'Para la noche, conviene reservar' },
    { name: "Sofia Melnikova's Fantastic Douqan", cat: 'georgian', area: 'Mazniashvili 33 · frente a Fabrika', map: '41.70866,44.80348',
      cuisine: 'Un "douqan" (taberna) muy querido', why: 'Se mudó a una nueva dirección en octubre de 2026. Abre hasta tarde, público local joven.',
      dish: 'Khinkali, shkmeruli', price: '30–60 por persona', hours: '12:00–02:00', booking: '' },
    { name: 'Mapshalia', cat: 'georgian', area: 'Aghmashenebeli 137', map: '41.71553,44.79311',
      cuisine: 'Mingreliana, sencilla y barata', why: 'Una auténtica fonda de trabajadores: picante, espeso y al precio de un café. Lleven efectivo.',
      dish: 'Kharcho mingreliano, elarji', price: 'Hasta 30 por persona', hours: '09:00–22:00', booking: 'Sin reserva' },
    { name: 'Ghebi', cat: 'georgian', area: 'Aghmashenebeli 115', map: '41.71274,44.79516',
      cuisine: 'Cocina de Racha, 24 horas', why: 'Para el hambre de las tres de la mañana, después de Bassiani.',
      dish: 'Lobio con carne ahumada, shkmeruli', price: '30–60 por persona', hours: '24 horas', booking: 'Sin reserva' },

    // 🥟 Khinkali
    { name: 'Café Daphna', cat: 'khinkali', area: 'Atoneli 29 · a 110 m del hotel', map: '41.69991,44.80220', plan: 'miércoles 23:10',
      cuisine: 'Khinkali con siete rellenos', why: 'Sin pedido mínimo, con buen diseño, y abierto hasta tarde. La primera comida de ustedes.',
      dish: 'Kalakuri, nadughi', price: '30–60 por persona', hours: '11:00–02:00 (viernes–sábado hasta 06:00)', booking: 'Solo con reserva' },
    { name: 'Pictograma', cat: 'khinkali', area: 'Atoneli 31 (sótano) · cerca del hotel', map: '41.70031,44.80217',
      cuisine: 'Khinkali de montaña, de Khevsureti', why: 'El vecino de Daphna, y la versión original: solo carne, cebolla y pimienta.',
      dish: 'Khinkali khevsuruli', price: '30–60 por persona', hours: 'Verificar', booking: '' },
    { name: "Klike's Khinkali", cat: 'khinkali', area: 'Chitadze 1 · cerca del Parlamento', map: '41.69542,44.79592',
      cuisine: 'Khinkali hechos al momento', why: 'Chico, de barrio, y los khinkali se pliegan a la vista.',
      dish: '"Nuestro especial", nadughi', price: 'Hasta 30 por persona', hours: 'Verificar', booking: '' },
    { name: 'Pasanauri', cat: 'khinkali', area: 'Leonidze 7/2 · Sololaki', map: '41.69247,44.79888',
      cuisine: 'La cadena clásica', why: 'Nada sofisticado, pero es el sabor con el que creció la gente de Tiflis.',
      dish: 'Khinkali Pasanauri', price: 'Hasta 30 por persona', hours: '10:00–00:00', booking: 'Sin reserva' },

    // 🫓 Khachapuri y panadería
    { name: 'Puri Guliani', cat: 'bakery', area: 'Saarbrücken Sq · a 5 min del hotel', map: '41.70223,44.80521', plan: 'jueves 09:15',
      cuisine: 'Panadería de khachapuri', why: 'Todas las variedades, saliendo del horno a la vista. El desayuno georgiano de ustedes.',
      dish: 'Adjaruli, ponchiki', price: '20–30 por persona', hours: 'Desde las 09:00', booking: '' },
    { name: 'Retro', cat: 'bakery', area: 'Gamrekeli 1 · Saburtalo', map: '41.72119,44.77055',
      cuisine: 'El adjaruli con el que todos comparan', why: 'Lejos del centro, pero para los fanáticos del género es la vara de referencia.',
      dish: 'Adjaruli grande', price: 'Hasta 30 por persona', hours: 'Verificar', booking: '' },

    // 🍷 Bares de vino
    { name: 'Vino Underground', cat: 'wine', area: 'Tabidze 15 · Sololaki', map: '41.69079,44.80109', plan: 'jueves 18:45',
      cuisine: 'Vino natural y qvevri', why: 'El bar que inició la revolución del vino natural en Georgia. Un sótano de ladrillo y un equipo al que le encanta explicar.',
      dish: 'Degustación de cuatro vinos', price: '25–40 por persona', hours: '15:00–23:00 (viernes–sábado 16:00–00:00)', booking: '' },
    { name: '8000 Vintages', cat: 'wine', area: 'Tabukashvili 27 · a 6 min del hotel', map: '41.70198,44.79666',
      cuisine: 'Vinoteca y bar, más de mil etiquetas', why: 'El lugar más cómodo para aprender: degustación guiada en inglés, con cuatro vinos y una tabla, en una hora.',
      dish: 'Degustación con sommelier', price: '55 por persona la degustación', hours: 'Degustaciones 13:00–18:00', booking: 'En su sitio web' },
    { name: 'DADI', cat: 'wine', area: 'Dadiani 4 · cerca de la Plaza de la Libertad', map: '41.69264,44.80225',
      cuisine: 'Bar de vinos y cocina chica', why: 'Unos treinta vinos por copa y buena comida. Una parada cómoda entre Sololaki y la Ciudad Vieja.',
      dish: 'Degustación de cinco vinos con quesos (hasta las 18:00)', price: '30–50 por persona', hours: '', booking: '' },
    { name: 'Atoneli Wine Window', cat: 'wine', area: 'Atoneli 21 · a 4 min del hotel', map: '41.69901,44.80318',
      cuisine: 'Ventana de vino', why: 'Una ventana a la calle desde la que sirven vino para llevar. Todo al mismo precio.',
      dish: 'Una copa por 8 ₾', price: '8 la copa', hours: '', booking: '' },
    { name: 'Kancellaria', cat: 'wine', area: 'Ingorokva 12', map: '41.69438,44.79696',
      cuisine: 'Vino natural y comida', why: 'Chico e íntimo, detrás del Parlamento. Para una noche tranquila.',
      dish: '', price: '30–50 por persona', hours: '', booking: '' },

    // ☕ Café y desayuno
    { name: 'BNKR', cat: 'cafe', area: 'Atoneli 19 · a 3 min del hotel', map: '41.69875,44.80330', plan: 'viernes 09:30',
      cuisine: 'Café de especialidad', why: 'En la lista de los cien mejores cafés de Europa de 2026. El café de la mañana de ustedes.',
      dish: 'Filtrado o flat white', price: '10–15', hours: '', booking: '' },
    { name: 'Café Stamba', cat: 'cafe', area: 'Kostava 14 · Vera', map: '41.70568,44.78792', plan: 'sábado 09:00',
      cuisine: 'Desayuno en una imprenta', why: 'El espacio más impactante de la ciudad: hormigón, libros y árboles. La mañana del sábado de ustedes.',
      dish: 'Khachapuri de hojaldre', price: '35–45 por persona', hours: 'Desde las 08:00; desayuno hasta las 11:00', booking: '' },
    { name: 'Bazari Orbeliani', cat: 'cafe', area: 'Vekua 3 · a 5 min del hotel', map: '41.69746,44.80411',
      cuisine: 'Mercado gastronómico techado', why: 'Puestos de café, helado y comida bajo un mismo techo. El refugio para una mañana de lluvia.',
      dish: 'Helado de ajika, aguas Lagidze', price: '15–40', hours: '', booking: '' },

    // 🍸 Bares
    { name: 'Chacha Time', cat: 'bar', area: 'Kikodze 5 · Sololaki', map: '41.69132,44.79822',
      cuisine: 'Bar de chacha', why: 'Cuarenta variedades y bandejas de degustación. Una buena manera de descubrir que la chacha no es solo combustible.',
      dish: 'Bandeja de degustación', price: '20–40 por persona', hours: 'Desde la tarde, hasta tarde', booking: '' },
    { name: 'Apotheka', cat: 'bar', area: 'Leonidze 8 · Sololaki', map: '41.69213,44.79928',
      cuisine: 'Cócteles en una antigua farmacia', why: 'Armarios de madera, frascos y un aire de secreto. La alternativa tranquila para el jueves.',
      dish: '', price: 'Cóctel ~25', hours: 'Jueves–domingo desde las 19:00', booking: '' },
    { name: 'Atmosphere Bar', cat: 'bar', area: 'Swissôtel · piso 7', map: '41.70054,44.80121', plan: 'sábado 19:10',
      cuisine: 'El bar del hotel', why: 'Vista al río, abierto hasta las 02:00. Para la primera copa y para la última.',
      dish: '', price: '', hours: '13:00–02:00', booking: '' },

    // 🪩 Noche
    { name: 'Success Bar', cat: 'night', area: 'Vashlovani 3 · Vera', map: '41.70621,44.78874', plan: 'jueves 22:15',
      cuisine: 'El bar gay de más trayectoria de la ciudad', why: 'Chico, cálido y sin pretensiones. Drag, karaoke y un público habitual que recibe bien las caras nuevas.',
      dish: '', price: 'Entrada 0–20', hours: 'Jueves–domingo 20:00–03:00', booking: 'Verificar en Instagram @success_bar' },
    { name: 'Mozaika', cat: 'night', area: 'Vashlovani 8 · Vera', map: '41.70622,44.78919',
      cuisine: 'Bar de barrio, amigable', why: 'Enfrente de Success. Lindo para arrancar ahí la noche.',
      dish: '', price: 'Gratis', hours: 'Todas las noches 18:00–02:00', booking: '' },
    { name: 'Bassiani / Horoom', cat: 'night', area: 'Tsereteli 2 · estadio Dinamo', map: '41.72277,44.79082', plan: 'viernes 23:45',
      cuisine: 'Techno en una pileta abandonada', why: 'Uno de los boliches más famosos del mundo. Horoom, la sala chica, es la casa de la escena queer.',
      dish: '', price: 'Entrada 22–52', hours: 'Viernes–sábado desde la medianoche hasta la mañana', booking: 'Registro personal previo: obligatorio' },
    { name: 'Unholy Bar', cat: 'night', area: 'Bambis Rigi 12 · Ciudad Vieja', map: '41.69077,44.80822',
      cuisine: 'Bar gay para bailar', why: 'La alternativa a Bassiani que no exige registro. Se llena recién después de la 01:30.',
      dish: '', price: 'Entrada ~20', hours: 'Viernes–sábado 23:00–06:00', booking: '' },
    { name: 'Café Gallery', cat: 'night', area: 'Griboedov 34 · cerca de Rustaveli', map: '41.70252,44.79187',
      cuisine: 'Café de día, boliche de noche', why: 'Un clásico, querido por la comunidad. Verifiquen antes: el ingreso a las fiestas es restringido.',
      dish: '', price: '', hours: 'Boliche: viernes–sábado después de la medianoche', booking: '' },

    // 🍩 Dulce
    { name: 'Café Funicular', cat: 'sweet', area: 'Mtatsminda · estación superior', map: '41.69466,44.78667', plan: 'sábado 16:40',
      cuisine: 'Ponchiki con vista', why: 'La bola de fraile con la que creció todo el mundo en Tiflis, a trescientos metros sobre la ciudad.',
      dish: 'Ponchiki de crema, limonada Lagidze', price: '~15 por persona', hours: '13:00–20:30 (fin de semana desde las 12:00)', booking: '' },
    { name: 'Café Gabriadze', cat: 'sweet', area: 'Shavteli 13 · junto a la torre del reloj', map: '41.69570,44.80672', plan: 'viernes 20:30',
      cuisine: 'El café del teatro', why: 'Cada silla y cada lámpara fueron diseñadas por Gabriadze. Un café antes del ángel, una comida liviana después de la función.',
      dish: 'Ponchiki, sopas', price: '30–75 por persona', hours: '', booking: '+995 550 000 552' },
    { name: 'Badagi', cat: 'sweet', area: 'Rustaveli 19', map: '41.69995,44.79708', plan: 'sábado 10:15',
      cuisine: 'Churchkhela y tklapi', why: 'Un local chico y prolijo, con la mejor churchkhela que van a encontrar sin ir hasta el mercado.',
      dish: 'Churchkhela de nueces (~4.5 ₾)', price: '', hours: '10:00–21:30', booking: '' },

    // 🎶 Cena con show
    { name: 'Ethnographer', cat: 'show', area: 'Beliashvili 105 · Dighomi (20 min en Bolt)', map: '41.77320,44.78032',
      cuisine: 'Cena con canto y danza', why: 'El mejor de los restaurantes con show: polifonía en vivo y danzas de verdad. Para una noche sin teatro.',
      dish: '', price: '100+ por persona', hours: 'Show alrededor de las 20:00', booking: '+995 577 36 28 28 · pidan una mesa cerca del escenario' },
    { name: 'Margalita', cat: 'show', area: 'Tabukashvili · a 6 min del hotel', map: '41.70219,44.79645',
      cuisine: 'Música en vivo todas las noches', why: 'La opción fácil: cerca del hotel, música desde las 20:00, sin gran producción.',
      dish: '', price: '', hours: 'Música desde las 20:00', booking: '' },
  ],

  // ───────────────────────── ✨ Experiencias y lugares ─────────────────────────
  attractions: [
    // ♨️
    { name: 'Chreli Abano — sala privada', cat: 'bath', area: 'Abano St 2 · Abanotubani', map: '41.68745,44.81077', plan: 'jueves 16:00',
      why: 'El baño de la fachada de azulejos. Las salas N2 y N4 incluyen pileta caliente, pileta fría y sauna. Con kisa, es la experiencia del viaje.',
      price: '200 por hora por sala + kisa 30 por persona', duration: '2 horas', booking: '032 2 93 00 93 · con 4–7 días de anticipación' },
    { name: "Gulo's Thermal Spa", cat: 'bath', area: 'Grishashvili 5 · Abanotubani', map: '41.68792,44.81132',
      why: 'Chico, familiar y abierto hasta las tres de la mañana. Hasta la sala más barata incluye pileta fría. Perfecto para una segunda vuelta.',
      price: '150–300 por hora', duration: '1–2 horas', booking: 'WhatsApp +995 557 98 93 92' },
    { name: 'Royal Bath', cat: 'bath', area: 'Grishashvili 1 · Abanotubani', map: '41.68811,44.81104',
      why: 'La alternativa si Chreli está lleno: sala R2 con caliente, fría y sauna, y reserva fácil en el sitio web, incluso para el mismo día.',
      price: '150–290 por hora', duration: '1–2 horas', booking: 'royalbath.ge' },

    // 🌄
    { name: 'La cresta de Narikala y la "Madre de Georgia"', cat: 'view', area: 'Teleférico desde el parque Rike', map: '41.68812,44.80460', plan: 'jueves 13:00',
      why: 'El mirador clásico sobre la Ciudad Vieja. La fortaleza está cerrada por restauración, pero el sendero y la estatua están abiertos.',
      price: 'Teleférico 2.5 por persona', duration: '45 min', booking: '' },
    { name: 'Mtatsminda — funicular y atardecer', cat: 'view', area: 'Chonkadze 22', map: '41.69466,44.78667', plan: 'sábado 16:40',
      why: 'A trescientos metros sobre la ciudad, con un ponchiki en la mano, justo cuando se encienden las luces.',
      price: '12 por persona por tramo', duration: '2 horas', booking: '' },
    { name: 'Metekhi de noche', cat: 'view', area: 'Avlabari · sobre el río', map: '41.69015,44.81125', plan: 'jueves 18:05',
      why: 'El peñón frente a la Ciudad Vieja: Narikala iluminada, las cúpulas de los baños y la estatua del rey fundador.',
      price: 'Gratis', duration: '30 min', booking: '' },
    { name: 'Crónicas de Georgia', cat: 'view', area: 'Norte de la ciudad · junto al "Mar de Tiflis"', map: '41.77067,44.81040',
      why: 'Columnas gigantes cubiertas de relieves sobre una colina vacía. Imponente y extraño, y casi sin turistas. Lo más lindo: la hora previa al atardecer.',
      price: 'Gratis · Bolt 10–16 por tramo', duration: '1 hora y media con el viaje', booking: '' },

    // 🎭
    { name: 'Teatro de marionetas Gabriadze', cat: 'culture', area: 'Shavteli 13', map: '41.69584,44.80657', plan: 'viernes 19:00',
      why: 'Ochenta butacas y marionetas hechas a mano. Para quien ama Ghibli: la misma alma, en versión georgiana. También hay visitas al detrás de escena (a las 13:00, desde 70 ₾; pregunten si hay en inglés).',
      price: '50–120 por entrada', duration: '1 hora y cuarto', booking: 'tkt.ge a través de gabriadze.com' },
    { name: 'Galería Nacional — Pirosmani', cat: 'culture', area: 'Rustaveli 11 · a 6 min del hotel', map: '41.69830,44.79882', plan: 'sábado 10:40',
      why: '54 cuadros del pintor nacional, sobre hule negro. Reabrió en la primavera de 2026.',
      price: '25 por persona', duration: '1 hora', booking: 'Martes–domingo 10:00–18:00' },
    { name: 'Museo Nacional — el Tesoro de Oro', cat: 'culture', area: 'Rustaveli 3', map: '41.69661,44.80030',
      why: 'En el subsuelo: joyas de oro de Cólquida, de 2500 años de antigüedad; el origen de la leyenda del Vellocino de Oro. Arriba: la sala de la Ocupación Soviética. La alternativa para un día de frío.',
      price: '40 por persona', duration: '1 hora y media', booking: 'Martes–domingo 10:00–18:00' },
    { name: 'Casa de los Escritores', cat: 'culture', area: 'Machabeli 13 · Sololaki', map: '41.69020,44.79968', plan: 'jueves 10:40',
      why: 'La villa art nouveau del barón del brandy: azulejos, madera tallada y jardín. Media hora de calma.',
      price: '7 por persona', duration: '30–45 min', booking: 'Martes–viernes 11:00–18:00, sábado 12:00–19:00' },
    { name: 'Ópera y ballet', cat: 'culture', area: 'Rustaveli 25 · a 10 min del hotel', map: '41.70111,44.79631',
      why: 'Una sala de estilo morisco de 1896 y una excelente compañía de ballet. La programación de febrero se publica en enero.',
      price: 'Desde 20', duration: 'Una noche', booking: 'opera.ge · tkt.ge' },
    { name: 'La Gran Sinagoga', cat: 'culture', area: 'Kote Afkhazi 45', map: '41.68999,44.80727', plan: 'jueves 15:25',
      why: '2600 años de comunidad, en un solo edificio de ladrillo rojo.',
      price: 'Gratis / aporte voluntario', duration: '20 min', booking: 'Días de semana, fuera del horario de rezos' },

    // 🧺
    { name: 'Mercado del Puente Seco', cat: 'market', area: 'a 3 min del hotel', map: '41.70124,44.80331', plan: 'sábado 12:00',
      why: 'El mercado de pulgas más grande del Cáucaso: recuerdos soviéticos, cuernos para beber, cámaras y cuadros.',
      price: 'Solo efectivo', duration: '1 hora', booking: 'Todos los días 10:00–17:00; lo mejor, el sábado' },
    { name: 'Fabrika', cat: 'market', area: 'Ninoshvili 8 · margen izquierda', map: '41.70956,44.80278', plan: 'sábado 13:25',
      why: 'Una fábrica de costura convertida en un patio de estudios, bares y un club de juegos de mesa. El corazón joven de la ciudad.',
      price: 'Gratis', duration: '30–60 min', booking: '' },
    { name: 'Dezerter Bazaar', cat: 'market', area: 'Cerca de la estación de tren', map: '41.72120,44.79420',
      why: 'El verdadero mercado de comida: quesos, especias, pickles y churchkhela. Para quien quiera ver cómo compra la ciudad.',
      price: '', duration: '1 hora', booking: 'Todos los días 07:00–17:00; lo mejor, antes de las 11:00' },

    // 🥟
    { name: 'Día de supra en Mtsjeta (Eat This! Tours)', cat: 'food', area: 'Los pasan a buscar por el hotel', map: '41.83834,44.73353', plan: 'viernes 11:00',
      why: 'Jvari, una bodega familiar de qvevri, taller de khinkali, mtsvadi, supra con tamada y Svetitskhoveli: todo en un día, con guía.',
      price: '260 por persona, todo incluido', duration: '6 horas', booking: 'eatthistours.com' },
    { name: 'Culinary Backstreets — "Old Town & Beyond"', cat: 'food', area: 'Punto de encuentro: junto a Chreli Abano', map: '41.68745,44.81077',
      why: 'Un tour gastronómico de siete horas: casa de té, panadería de tone, mercado, khinkali y cuatro vinos de qvevri. La alternativa para el jueves, para quien prefiera comerse la ciudad en vez de caminarla.',
      price: 'US$125 por persona', duration: '7 horas, desde las 10:00', booking: 'culinarybackstreets.com' },
    { name: 'Georgian Flavors — clase de cocina privada', cat: 'food', area: 'En la casa de Irma, barrio de Vake', map: '', q: 'Vake, Tbilisi',
      why: 'Lo más parecido al taller de ramen de ustedes: una clase privada para dos en una cocina de casa, cuatro platos, y después una comida con una botella de vino.',
      price: 'US$100 por persona', duration: '3–4 horas', booking: 'georgianflavors.com' },
    { name: '8000 Vintages — degustación con sommelier', cat: 'food', area: 'Tabukashvili 27 · a 6 min del hotel', map: '41.70198,44.79666',
      why: 'Una hora, cuatro vinos y una tabla, y una explicación ordenada en inglés. La manera fácil de entender el vino georgiano.',
      price: '55 por persona', duration: '1 hora', booking: 'En su sitio web; 13:00–18:00' },

    // 🛸
    { name: 'Las cajas de escalera de Sololaki', cat: 'quirky', area: 'Machabeli 17 · Tabidze 18 · Kikodze 9', map: '41.68978,44.79982', plan: 'jueves 10:15',
      why: 'Murales y techos decorados detrás de las puertas de edificios de viviendas. Gratis, y sorprende cada vez.',
      price: 'Gratis', duration: '1 hora', booking: 'A la mañana; solo si la puerta está abierta' },
    { name: 'Los puentes aéreos (Skybridge) de Nutsubidze', cat: 'quirky', area: 'Nutsubidze 213 · Saburtalo', map: '41.72563,44.71872',
      why: 'Tres torres soviéticas conectadas por puentes en el aire, y un ascensor que funciona con una moneda de 20 tetri. Parece un fondo de animé.',
      price: '20 tetri por viaje', duration: '45 min + Bolt', booking: 'Lleven monedas' },
    { name: 'La imprenta clandestina de Stalin', cat: 'quirky', area: 'Kaspi St · Avlabari', map: '', q: 'Underground Printing House Museum, Kaspi St',
      why: 'Una habitación secreta debajo de un pozo, una vieja imprenta y un cuidador que cuenta la historia como si nada hubiera cambiado desde entonces.',
      price: '10 en efectivo', duration: '45 min', booking: 'Solo lunes–viernes · consultar antes' },

    // 🚙
    { name: 'Mtsjeta + Château Mukhrani (por su cuenta, con chofer)', cat: 'daytrip', area: '25–45 km al norte', map: '41.94149,44.58486',
      why: 'La versión independiente del viernes: Jvari, Svetitskhoveli y una finca vitivinícola del siglo XIX con degustación y comida.',
      price: 'Chofer ~120 + degustación 70–145 por persona', duration: '6–7 horas', booking: 'gotrip.ge · Mukhrani: +995 595 99 13 15' },
    { name: 'Kajetia — día de vino de invierno', cat: 'daytrip', area: 'Sighnaghi · a una hora y media hacia el este', map: '', q: 'Sighnaghi, Kakheti',
      why: 'La gran región del vino. Un día largo (hasta las 21:45) con tres bodegas y supra. Para la próxima visita, o en lugar de Mtsjeta si el vino es lo principal.',
      price: '495 por persona (Eat This! Winter Wine Tour)', duration: '10–11 horas', booking: 'eatthistours.com' },
    { name: 'Kazbegi — por qué no esta vez', cat: 'daytrip', area: 'a 3 horas hacia el norte', map: '', q: 'Gergeti Trinity Church, Stepantsminda',
      why: 'La famosa iglesia frente a la montaña, pero el paso de montaña se cierra en invierno una y otra vez, a veces durante días enteros. No se va ahí el día antes de un vuelo. Para el verano.',
      price: '', duration: 'Día entero', booking: '' },
  ],
});
