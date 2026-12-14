/* ============================================================
   טביליסי 2027 — shared trip data (not language-specific).
   Text content per language lives in trip.<lang>.js + guide.<lang>.js
   ⚠️ Public repo: no confirmation numbers, PIN codes, ID / phone numbers or ticket files here.
   ============================================================ */
window.TRIP_DATA = {
  v: 'tbs-2027-01',

  trip: {
    start: '2027-02-03', end: '2027-02-06',
    tz: 'Asia/Tbilisi',
    where: 'Tbilisi, Georgia',
    center: [41.6975, 44.8040],
    hotel: { name: 'Swissôtel Tbilisi', map: [41.70054, 44.80121], query: 'Swissôtel Tbilisi, 3 Soliko Virsaladze St' },
    sun: { rise: '08:10', set: '18:20' },               // 4–6 Feb 2027 (timeanddate)
    wxNormal: { tmax: 7, tmin: -1, rain: 12 },          // early-February normal for Tbilisi
  },

  flights: {
    meta: {
      he: 'Arkia (ארקיע) · טיסת שכר דרך איסתא · תעריף BASIC · Economy · זמן טיסה ~2:40 · טביליסי מקדימה את ישראל בשעתיים',
      es: 'Arkia · vuelo chárter vía Issta · tarifa BASIC · Economy · ~2h40 de vuelo · Tiflis va 2 horas adelante de Israel (7 más que Buenos Aires)',
    },
    outbound: [{
      flight: 'IZ 417',
      from: { he: 'תל אביב · TLV (נתב״ג)', es: 'Tel Aviv · TLV (Ben Gurión)' },
      to: { he: 'טביליסי · TBS', es: 'Tiflis · TBS' },
      dep: '3.2 · 17:05', arr: '3.2 · 21:40',
      note: { he: 'יום רביעי · טרמינל בנתב״ג: ארקיע מפעילה גם מ-1 וגם מ-3 — לבדוק בכרטיס ויום לפני בלוח הטיסות.', es: 'Miércoles · terminal en Ben Gurión: Arkia opera desde la 1 y la 3 — revisar el boleto y el tablero el día anterior.' },
    }],
    ret: [{
      flight: 'IZ 420',
      from: { he: 'טביליסי · TBS', es: 'Tiflis · TBS' },
      to: { he: 'תל אביב · TLV (טרמינל 3)', es: 'Tel Aviv · TLV (Terminal 3)' },
      dep: '6.2 · 23:35', arr: '7.2 · 00:25',
      note: { he: 'מוצ״ש · צ׳ק-אין בטביליסי נפתח 20:35 ונסגר 22:35 · נוחתים ביום ראשון אחרי חצות.', es: 'Sábado a la noche · el check-in en Tiflis abre 20:35 y cierra 22:35 · aterrizan el domingo pasada la medianoche.' },
    }],
    warn: {
      he: '- **נוסע אחד באישור:** באישור ההזמנה של איסתא מופיע רק Ezequiel — לוודא שיש כרטיס נפרד גם לגיל.\n- **בלי כבודה:** התעריף כולל רק תיק אישי 20×30×40 ס״מ מתחת למושב. טרולי 8 ק״ג ≈ $25 לכיוון בהזמנה מראש ($30 בשדה); מזוודה 23 ק״ג ≈ $60 ($100 בשדה). מוסיפים באזור האישי עד 48 שעות לפני.\n- **ביטוח חובה:** מ-1.1.2026 גאורגיה דורשת פוליסת בריאות ותאונות (מינימום 30,000 ₾ ≈ $11,000) באנגלית — מציגים בצ׳ק-אין ובכניסה.\n- **טיסת שכר:** השעות עשויות לזוז, אין הושבה כלולה, וכרטיסי הטיסה נשלחים כמה ימים לפני — לבדוק שוב יום לפני.',
      es: '- **Un solo pasajero en la confirmación:** en la confirmación de Issta figura solo Ezequiel — verificar que Gil tenga su boleto aparte.\n- **Sin equipaje:** la tarifa incluye solo un bolso personal de 20×30×40 cm bajo el asiento. Carry-on de 8 kg ≈ US$25 por tramo si se compra antes (US$30 en el aeropuerto); valija de 23 kg ≈ US$60 (US$100 en el aeropuerto). Se agrega en el área personal hasta 48 h antes.\n- **Seguro obligatorio:** desde el 1/1/2026 Georgia exige una póliza de salud y accidentes (mínimo 30.000 ₾ ≈ US$11.000) en inglés — se muestra en el check-in y al entrar.\n- **Vuelo chárter:** los horarios pueden moverse, no incluye asiento, y los boletos llegan unos días antes — volver a revisar el día anterior.',
    },
  },

  stay: {
    name: 'Swissôtel Tbilisi',
    rows: [
      { k: { he: 'כתובת', es: 'Dirección' }, v: { he: '3 Soliko Virsaladze St, Mtatsminda · על גדת הנהר, 3 דקות מהגשר היבש', es: '3 Soliko Virsaladze St, Mtatsminda · junto al río, a 3 min del Puente Seco' } },
      { k: { he: 'תאריכים', es: 'Fechas' }, v: { he: 'רביעי 3.2 → שבת 6.2 · 3 לילות · צ׳ק-אין מ-15:00 (מגיעים ~22:45, קבלה 24 שעות) · צ׳ק-אאוט עד 12:00', es: 'Miércoles 3/2 → sábado 6/2 · 3 noches · check-in desde las 15:00 (llegan ~22:45, recepción 24 h) · check-out hasta las 12:00' } },
      { k: { he: 'חדר', es: 'Habitación' }, v: { he: 'Swiss Business Advantage · 2 מבוגרים', es: 'Swiss Business Advantage · 2 adultos' } },
      { k: { he: 'מחיר', es: 'Precio' }, v: { he: '$715 לשלושה לילות (≈ ₾1,850 ≈ ₪2,370) · משלמים במלון, החיוב בלארי', es: 'US$715 por las tres noches (≈ ₾1.850 ≈ ₪2.370) · se paga en el hotel, en laris' } },
      { k: { he: 'ביטול', es: 'Cancelación' }, v: { he: 'חינם עד 2.2.2027 בשעה 23:59 (שעון טביליסי) · אחר כך $240', es: 'Gratis hasta el 2/2/2027 a las 23:59 (hora de Tiflis) · después US$240' } },
      { k: { he: 'ארוחת בוקר', es: 'Desayuno' }, v: { he: 'לא כלולה · $28 לאדם ללילה (≈ ₾75) — ביומן אוכלים בוקר בחוץ', es: 'No incluido · US$28 por persona por noche (≈ ₾75) — en el plan desayunamos afuera' } },
      { k: { he: 'במלון', es: 'En el hotel' }, v: { he: 'בריכה מקורה, סאונה וחמאם (Pürovel Spa — חינם לאורחים) · בר Atmosphere בקומה 7 עד 02:00 · שמירת חפצים אחרי הצ׳ק-אאוט', es: 'Pileta cubierta, sauna y hammam (Pürovel Spa — gratis para huéspedes) · bar Atmosphere en el piso 7 hasta las 02:00 · guardan el equipaje después del check-out' } },
      { k: { he: 'מרחקים ברגל', es: 'A pie' }, v: { he: 'הגשר היבש 3 דק׳ · שדרות רוסתוולי 6 דק׳ (עלייה קלה) · כיכר החירות 13 דק׳ · המרחצאות 26 דק׳ (מישור)', es: 'Puente Seco 3 min · Av. Rustaveli 6 min (subida suave) · Plaza de la Libertad 13 min · los baños 26 min (llano)' } },
      { k: { he: 'טלפון', es: 'Teléfono' }, v: { he: '+995 322 20 20 70', es: '+995 322 20 20 70' } },
    ],
  },

  // All amounts in GEL (₾), for the couple. Rates: National Bank of Georgia, 15 Dec 2026.
  costs: {
    rates: {
      gelPerUsd: 2.587, gelPerIls: 0.7812,
      asOf: { he: 'שערים ~דצמבר 2026 · ₾1 ≈ ₪1.28 · $1 ≈ ₾2.59 (משתנים)', es: 'cambio ~diciembre 2026 · ₾1 ≈ ₪1,28 · US$1 ≈ ₾2,59 (fluctúa)' },
    },
    note: {
      he: 'כל העלויות לזוג (2 מבוגרים), בלארי גאורגי (₾). ✅ שולם/נסגר · 🔓 הערכה. הטווח תלוי בעיקר במסעדות, ביין ובכמה מפנקים במרחצאות.',
      es: 'Todos los costos para la pareja (2 adultos), en laris georgianos (₾). ✅ pagado/reservado · 🔓 estimado. El rango depende sobre todo de restaurantes, vino y cuánto se mimen en los baños.',
    },
    groups: [
      { icon: '✈️', title: { he: 'טיסות', es: 'Vuelos' }, items: [
        { l: { he: 'Arkia הלוך-חזור · Ezequiel ($290 · ₪987 — שולם)', es: 'Arkia ida y vuelta · Ezequiel (US$290 · ₪987 — pagado)' }, low: 751, high: 751, st: 'paid' },
        { l: { he: 'Arkia הלוך-חזור · גיל (לא באישור הזה — הערכה לפי אותו מחיר)', es: 'Arkia ida y vuelta · Gil (no figura en esta confirmación — estimado al mismo precio)' }, low: 751, high: 751, st: 'est' },
        { l: { he: 'תוספת כבודה (אופציונלי: טרולי/מזוודה לחזור עם יין)', es: 'Equipaje extra (opcional: carry-on o valija para volver con vino)' }, low: 0, high: 260, st: 'est' },
      ] },
      { icon: '🏨', title: { he: 'מלון', es: 'Hotel' }, items: [
        { l: { he: 'Swissôtel Tbilisi · 3 לילות ($715 — נסגר, משלמים במלון)', es: 'Swissôtel Tbilisi · 3 noches (US$715 — reservado, se paga en el hotel)' }, low: 1850, high: 1850, st: 'booked' },
      ] },
      { icon: '🛡️', title: { he: 'ביטוח (חובה)', es: 'Seguro (obligatorio)' }, items: [
        { l: { he: 'ביטוח נסיעות ל-4 ימים · 2 אנשים · עם אישור באנגלית', es: 'Seguro de viaje 4 días · 2 personas · con certificado en inglés' }, low: 60, high: 160, st: 'est' },
      ] },
      { icon: '🚕', title: { he: 'תחבורה', es: 'Transporte' }, items: [
        { l: { he: 'Bolt שדה התעופה ↔ מלון (פעמיים)', es: 'Bolt aeropuerto ↔ hotel (dos veces)' }, low: 70, high: 90, st: 'est' },
        { l: { he: 'Bolt בתוך העיר (~8 נסיעות)', es: 'Bolt dentro de la ciudad (~8 viajes)' }, low: 65, high: 110, st: 'est' },
        { l: { he: 'רכבל ריקֶה + פוניקולר למתצמינדה (כולל כרטיסים)', es: 'Teleférico de Rike + funicular a Mtatsminda (con tarjetas)' }, low: 57, high: 57, st: 'est' },
      ] },
      { icon: '♨️', title: { he: 'חוויות', es: 'Experiencias' }, items: [
        { l: { he: 'מרחץ גופרית — חדר פרטי לשעתיים + קִיסָה לשניים', es: 'Baño de azufre — sala privada 2 h + kisa para dos' }, low: 320, high: 480, st: 'est' },
        { l: { he: 'מצחתה: יום סוּפְּרָה, יקב משפחתי וסדנת חינקלי (או נהג + שאטו מוחרני)', es: 'Mtsjeta: día de supra, bodega familiar y clase de khinkali (o chofer + Château Mukhrani)' }, low: 520, high: 640, st: 'est' },
        { l: { he: 'תיאטרון הבובות של גבריאדזה · 2 כרטיסים', es: 'Teatro de marionetas Gabriadze · 2 entradas' }, low: 100, high: 240, st: 'est' },
        { l: { he: 'מוזיאונים (הגלריה הלאומית — פירוסמני; בית הסופרים)', es: 'Museos (Galería Nacional — Pirosmani; Casa de los Escritores)' }, low: 64, high: 144, st: 'est' },
      ] },
      { icon: '🥟', title: { he: 'אוכל ויין', es: 'Comida y vino' }, items: [
        { l: { he: 'בקרים וקפה (3 בקרים)', es: 'Desayunos y café (3 mañanas)' }, low: 120, high: 190, st: 'est' },
        { l: { he: 'צהריים וערב (כולל ארוחת ערב מיוחדת וצהרי פרידה)', es: 'Almuerzos y cenas (incluye una cena especial y el almuerzo de despedida)' }, low: 620, high: 980, st: 'est' },
        { l: { he: 'ברי יין, צ׳אצ׳ה וקוקטיילים', es: 'Bares de vino, chacha y cócteles' }, low: 160, high: 320, st: 'est' },
      ] },
      { icon: '🪩', title: { he: 'לילה', es: 'Noche' }, items: [
        { l: { he: 'ליל שישי (כניסה למועדון + משקאות) וברים בחמישי', es: 'Viernes a la noche (entrada al club + tragos) y bares el jueves' }, low: 120, high: 340, st: 'est' },
      ] },
      { icon: '🧺', title: { he: 'קניות ושונות', es: 'Compras y varios' }, items: [
        { l: { he: 'יין בדיוטי-פרי, צ׳ורצ׳חלה, תבלינים, מציאות מהגשר היבש', es: 'Vino en el free shop, churchkhela, especias, hallazgos del Puente Seco' }, low: 150, high: 400, st: 'est' },
        { l: { he: 'eSIM, טיפים (10%), טרקלין בשדה (אופציונלי)', es: 'eSIM, propinas (10%), sala VIP en el aeropuerto (opcional)' }, low: 140, high: 460, st: 'est' },
      ] },
    ],
  },

  he: {},
  es: {},
};
