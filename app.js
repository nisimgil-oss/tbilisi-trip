/* ============================================================
   טביליסי 2027 · העיר החמה — bilingual (he / es-AR) planner engine
   Content lives in data.js (shared) + trip.<lang>.js + guide.<lang>.js
   ============================================================ */
(function () {
  'use strict';

  const NS = 'tbilisiTrip';
  const LANGS = ['he', 'es'];
  const LS_LANG = NS + '.lang';
  const tripKey = (l) => NS + '.v1.' + l;
  const LS_CHECK = NS + '.checklist.v1';
  const LS_PREFS = NS + '.prefs.v1';
  const LS_BOOKED = NS + '.booked.v1';
  const LS_WX = NS + '.wx.v2';
  const LS_LANGWARN = NS + '.langWarn.dismissed';

  const QS = new URLSearchParams(location.search);   // deep links: ?lang=es&theme=night&view=map&day=2
  let lang = QS.get('lang') || localStorage.getItem(LS_LANG) || 'he';
  if (LANGS.indexOf(lang) < 0) lang = 'he';
  let state = null, curDay = 0, editing = { day: null, id: null };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const uid = () => 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const safeParse = (s) => { try { return JSON.parse(s); } catch (_) { return null; } };
  const escapeHtml = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const escapeAttr = (s) => escapeHtml(s).replace(/'/g, '&#39;');
  const PHONE_RE = /([+][0-9][0-9 ]{8,16}[0-9]|0[0-9]{2} [0-9] [0-9]{2} [0-9]{2} [0-9]{2})/g;
  const ltrNums = (html) => html.replace(PHONE_RE, '<bdi dir="ltr">$1</bdi>');
  const tx = (s) => ltrNums(escapeHtml(s));

  const TYPE_ICON = { sightseeing: '🏰', food: '🥟', wine: '🍷', bath: '♨️', experience: '✨', culture: '🎭', nightlife: '🪩', shopping: '🧺', transport: '🚕', flight: '✈️', rest: '☕', checkin: '🛎️' };
  const TYPES = ['sightseeing', 'food', 'wine', 'bath', 'experience', 'culture', 'nightlife', 'shopping', 'transport', 'flight', 'rest', 'checkin'];
  const DAY_COLORS = ['#5a6ea8', '#1f7f92', '#8e1f35', '#d99a2b', '#7a8f4e', '#7d5aa6'];

  // ---------- i18n ----------
  const T = {
    he: {
      _title: 'טביליסי 2027 · העיר החמה', dir: 'rtl',
      'hero.city': 'טביליסי', 'hero.sub': 'העיר החמה · 72 שעות של מים חמים, יין ושולחן בלב החורף',
      'hero.arrive': 'נחיתה 21:40', 'hero.depart': 'המראה 23:35', 'hero.stay': '🏨 Swissôtel · רוסתוולי',
      'tab.itinerary': 'היומן', 'tab.routes': 'מסלולים', 'tab.winter': 'יום קר מדי', 'tab.overview': 'מבט־על', 'tab.booked': 'הזמנות', 'tab.costs': 'עלויות',
      'tab.map': 'מפה', 'tab.guide': 'מדריך', 'tab.food': 'אוכל ויין', 'tab.restaurants': 'מסעדות', 'tab.experiences': 'חוויות', 'tab.prep': 'הכנות',
      'toolbar.addEvent': '＋ הוסף פעילות ליום הזה', 'toolbar.backup': '⬇️ גיבוי', 'toolbar.restore': '⬆️ שחזור', 'toolbar.snow': '❄️ שלג', 'toolbar.reset': '↺ אפס תכנון', 'toolbar.printDay': '🖨️ הדפס יום',
      'overview.title': '🧭 כל הטיול במבט אחד', 'restaurants.title': '🍷 איפה אוכלים ושותים', 'experiences.title': '✨ חוויות ומקומות',
      'map.title': '🗺️ מפת כל הימים', 'map.hint': 'כל יום בצבע משלו — לחצו על יום במקרא כדי להציג/להסתיר. בבקרת השכבות: מסעדות, ברי יין, חוויות וחיי לילה.',
      'foot': 'נבנה באהבה עבורכם ❤️ · תכנון גמיש — שנו, הוסיפו וסמנו ✓',
      'f.start': 'משעה', 'f.end': 'עד שעה', 'f.title': 'כותרת', 'f.type': 'סוג', 'f.area': 'אזור / מיקום', 'f.desc': 'תיאור', 'f.tips': 'טיפ', 'f.cost': 'עלות', 'f.booking': 'הזמנה מראש', 'f.note': 'הערה אישית שלכם', 'f.delete': '🗑️ מחק', 'f.cancel': 'ביטול', 'f.save': 'שמירה',
      langToggle: '🇦🇷 Español', day: 'יום', night: 'לינה', tipsLabel: 'טיפים ליום', toastLabel: 'הברכה של היום', cheers: 'לחיים!', addTitle: 'פעילות חדשה', editTitle: 'עריכת פעילות',
      themeAuto: 'אוטומטי — לפי השמש בטביליסי', themeDay: 'יום', themeNight: 'לילה',
      langWarnMsg: '✏️ שינויים ביומן (סימוני ✓, שעות, הוספה/מחיקה ועריכות) נשמרים בנפרד לעברית ולספרדית. הטאב "הזמנות" וה"הכנות" המסומנות — במכשיר הזה בלבד.',
      langWarnShort: '💡 השינוי נשמר בגרסה העברית בלבד — לא יופיע בספרדית.',
      highlight: 'מומלץ במיוחד', now: 'עכשיו', next: 'הבא בתור', empty: 'אין עדיין פעילויות ליום הזה — הוסיפו אחת ↓',
      saved: 'נשמר ✓', deleted: 'נמחק', resetDone: 'אופס לתכנון המקורי', backedup: 'גובה ✓', restored: 'שוחזר ✓', badfile: 'קובץ לא תקין', verChanged: 'התכנון עודכן לגרסה חדשה ✨',
      confirmDel: (t) => 'למחוק את "' + t + '"?', confirmReset: 'לאפס את כל השינויים ולחזור לתכנון המקורי?',
      cdBefore: (n) => '✈️ עוד <b>' + n + '</b> ימים', cdTomorrow: '✈️ <b>מחר</b> טסים!', cdDuring: (n) => '🍷 יום <b>' + n + '</b> בטביליסי', cdAfter: '🥂 <b>ნახვამდის</b> — עד הפעם הבאה',
      flights: '✈️ הטיסות', outbound: 'הלוך', ret: 'חזור', stayTitle: '🏨 המלון',
      restAll: 'הכול', rDish: 'לא לפספס', inPlan: 'ביומן', loading: 'נטען…',
      mapsDay: '🗺️ מסלול היום במפות', mapsOpen: 'פתח במפות ↗', mapAll: 'הצג הכול', mapNone: 'נקה', mapRoad: 'מפה', mapSat: 'לוויין', mapHotel: 'המלון',
      routesTitle: '🚶 מסלולי הליכה מפורטים', routesIntro: 'מסלול לכל חלק בטיול — מאיפה מתחילים, לאן הולכים, מה רואים ולמה זה מיוחד, עם שעות. לחצו על מסלול כדי לפתוח אותו; כל תחנה נפתחת במפות.',
      routeStartLabel: 'התחלה', routeGetThereLabel: 'איך מגיעים', routeEndLabel: 'סיום', routeStopsLabel: 'התחנות', routeSpecialLabel: '✨ דברים מיוחדים ומעניינים', routeWhyLabel: 'למה זה מיוחד', routeTipLabel: 'טיפ',
      routeOpenMaps: '🗺️ כל המסלול במפות (הליכה)', routeStopMap: 'פתח נקודה במפות', dayRouteLink: 'מסלול מפורט', routesEmpty: 'עדיין אין מסלול מפורט.', routeCostLabel: '₾ עלויות', routeLuggageLabel: '🎒 מה לקחת', routeMealLabel: '🍽️ אוכל',
      winterDayBtn: '❄️ ואם קר/רטוב מדי?', rainFixed: '🔒 קבוע — לא זז', rainPlan: '❄️ תוכנית ב׳', rainIdeas: '💡 עוד רעיונות מחוממים',
      costsTitle: '💰 עלויות הטיול', costsGrandTotal: 'סה״כ מוערך (זוג)', costsPerPerson: 'לאדם', costEst: 'הערכה — עוד לא נסגר', costPaid: 'שולם / נסגר', costsBreakdown: 'חלוקה לפי קבוצות', costsCategory: 'קטגוריה', costsTotal: 'סה״כ',
      convTitle: '💱 מחשבון לארי', convHint: 'מקלידים מחיר בלארי (₾) ומקבלים שקלים ודולרים',
      bookedTitle: '🔖 ההזמנות שלכם', bookedHint: 'מה כבר סגור, ומה עוד צריך לסגור לפני הטיסה — לפי סדר דחיפות. הסימונים וההערות נשמרים במכשיר הזה בלבד.',
      bookedDoneSec: '✅ סגור', bookedTodoSec: '🔔 עוד לסגור', bookedProgress: (n, m) => `${n}/${m} נסגרו`,
      bookedNotePh: 'הערה / מספר אישור — נשמר רק במכשיר שלכם…', bookedLinkPh: '🔗 קישור פרטי לאישור (Google Drive)…', bookedOpenLink: '🎫 פתח אישור', bookedEmail: '📧 מייל האישור',
      dlToday: 'היום!', dlTomorrow: 'מחר', dlIn: (n) => `עוד ${n} ימים`, dlPassed: 'עבר',
      vaultHint: '🔐 מספרי אישור, קודי PIN וקבצי PDF לא נמצאים בדף הזה (האתר ציבורי). שמרו אותם ב-Drive פרטי והדביקו כאן קישור — הוא נשמר רק במכשיר שלכם.',
      wxNormal: 'ממוצע לעונה', wxForecast: 'תחזית', wxLoading: 'טוען מזג אוויר…',
      prepMine: 'הרשימה שלי', prepAdd: 'הוסיפו לרשימה', prepPh: 'פריט חדש…', prepAddBtn: 'הוסף',
      types: { sightseeing: 'אתר / תצפית', food: 'אוכל', wine: 'יין', bath: 'מרחצאות', experience: 'חוויה', culture: 'תרבות', nightlife: 'חיי לילה', shopping: 'שווקים וקניות', transport: 'נסיעה', flight: 'טיסה', rest: 'מנוחה / קפה', checkin: 'מלון' },
      dow: { Sun: 'ראשון', Mon: 'שני', Tue: 'שלישי', Wed: 'רביעי', Thu: 'חמישי', Fri: 'שישי', Sat: 'שבת' },
      rcat: { special: '⭐ ערב מיוחד', georgian: '🍲 גאורגי קלאסי', khinkali: '🥟 חינקלי', bakery: '🫓 חצ׳פורי ומאפים', wine: '🍷 ברי יין', cafe: '☕ קפה ובוקר', bar: '🍸 ברים', night: '🪩 לילה', sweet: '🍩 מתוק', show: '🎶 ארוחה עם מופע' },
      acat: { bath: '♨️ מרחצאות', view: '🌄 תצפיות ונוף', culture: '🎭 תרבות ומוזיאונים', market: '🧺 שווקים', food: '🥟 סדנאות וטעימות', quirky: '🛸 מוזר ומיוחד', daytrip: '🚙 מחוץ לעיר', night: '🪩 לילה' },
    },
    es: {
      _title: 'Tiflis 2027 · La ciudad cálida', dir: 'ltr',
      'hero.city': 'Tiflis', 'hero.sub': 'La ciudad cálida · 72 horas de aguas termales, vino y mesa en pleno invierno',
      'hero.arrive': 'Llegada 21:40', 'hero.depart': 'Despegue 23:35', 'hero.stay': '🏨 Swissôtel · Rustaveli',
      'tab.itinerary': 'Itinerario', 'tab.routes': 'Recorridos', 'tab.winter': 'Si hace mucho frío', 'tab.overview': 'Vista general', 'tab.booked': 'Reservas', 'tab.costs': 'Costos',
      'tab.map': 'Mapa', 'tab.guide': 'Guía', 'tab.food': 'Comida y vino', 'tab.restaurants': 'Restaurantes', 'tab.experiences': 'Experiencias', 'tab.prep': 'Preparativos',
      'toolbar.addEvent': '＋ Agregar actividad a este día', 'toolbar.backup': '⬇️ Respaldo', 'toolbar.restore': '⬆️ Restaurar', 'toolbar.snow': '❄️ Nieve', 'toolbar.reset': '↺ Reiniciar plan', 'toolbar.printDay': '🖨️ Imprimir día',
      'overview.title': '🧭 Todo el viaje de un vistazo', 'restaurants.title': '🍷 Dónde comer y tomar', 'experiences.title': '✨ Experiencias y lugares',
      'map.title': '🗺️ Mapa de todos los días', 'map.hint': 'Cada día tiene su color — tocá un día en la leyenda para mostrarlo/ocultarlo. En el control de capas: restaurantes, bares de vino, experiencias y vida nocturna.',
      'foot': 'Hecho con amor para ustedes ❤️ · plan flexible — cambiá, agregá y marcá ✓',
      'f.start': 'Desde', 'f.end': 'Hasta', 'f.title': 'Título', 'f.type': 'Tipo', 'f.area': 'Zona / lugar', 'f.desc': 'Descripción', 'f.tips': 'Tip', 'f.cost': 'Costo', 'f.booking': 'Reserva previa', 'f.note': 'Nota personal', 'f.delete': '🗑️ Borrar', 'f.cancel': 'Cancelar', 'f.save': 'Guardar',
      langToggle: '🇮🇱 עברית', day: 'Día', night: 'Alojamiento', tipsLabel: 'Tips del día', toastLabel: 'El brindis de hoy', cheers: '¡salud!', addTitle: 'Nueva actividad', editTitle: 'Editar actividad',
      themeAuto: 'Automático — según el sol en Tiflis', themeDay: 'Día', themeNight: 'Noche',
      langWarnMsg: '✏️ Los cambios del itinerario (✓, horarios, agregar/borrar y ediciones) se guardan por separado en hebreo y español. La pestaña "Reservas" y los "Preparativos" marcados quedan solo en este dispositivo.',
      langWarnShort: '💡 El cambio se guarda solo en la versión en español — no aparece en hebreo.',
      highlight: 'Muy recomendado', now: 'Ahora', next: 'Lo que sigue', empty: 'Todavía no hay actividades este día — agregá una ↓',
      saved: 'Guardado ✓', deleted: 'Borrado', resetDone: 'Plan reiniciado', backedup: 'Respaldo listo ✓', restored: 'Restaurado ✓', badfile: 'Archivo inválido', verChanged: 'El plan se actualizó ✨',
      confirmDel: (t) => '¿Borrar "' + t + '"?', confirmReset: '¿Reiniciar todos los cambios y volver al plan original?',
      cdBefore: (n) => '✈️ faltan <b>' + n + '</b> días', cdTomorrow: '✈️ ¡<b>mañana</b> volamos!', cdDuring: (n) => '🍷 día <b>' + n + '</b> en Tiflis', cdAfter: '🥂 <b>ნახვამდის</b> — hasta la próxima',
      flights: '✈️ Los vuelos', outbound: 'Ida', ret: 'Vuelta', stayTitle: '🏨 El hotel',
      restAll: 'Todo', rDish: 'No te pierdas', inPlan: 'en el plan', loading: 'Cargando…',
      mapsDay: '🗺️ Recorrido del día en Maps', mapsOpen: 'Abrir en Maps ↗', mapAll: 'Mostrar todo', mapNone: 'Limpiar', mapRoad: 'Mapa', mapSat: 'Satélite', mapHotel: 'El hotel',
      routesTitle: '🚶 Recorridos a pie detallados', routesIntro: 'Un recorrido para cada parte del viaje — dónde empezar, por dónde ir, qué ver y por qué es especial, con horarios. Tocá un recorrido para abrirlo; cada parada se abre en Maps.',
      routeStartLabel: 'Inicio', routeGetThereLabel: 'Cómo llegar', routeEndLabel: 'Fin', routeStopsLabel: 'Las paradas', routeSpecialLabel: '✨ Cosas especiales e interesantes', routeWhyLabel: 'Por qué es especial', routeTipLabel: 'Tip',
      routeOpenMaps: '🗺️ Todo el recorrido en Maps (a pie)', routeStopMap: 'Abrir punto en Maps', dayRouteLink: 'Recorrido detallado', routesEmpty: 'Todavía no hay recorrido detallado.', routeCostLabel: '₾ Costos', routeLuggageLabel: '🎒 Qué llevar', routeMealLabel: '🍽️ Comida',
      winterDayBtn: '❄️ ¿Y si hace demasiado frío?', rainFixed: '🔒 Fijo — no se mueve', rainPlan: '❄️ Plan B', rainIdeas: '💡 Más ideas bajo techo',
      costsTitle: '💰 Costos del viaje', costsGrandTotal: 'Total estimado (pareja)', costsPerPerson: 'Por persona', costEst: 'Estimado — todavía sin reservar', costPaid: 'Pagado / reservado', costsBreakdown: 'Desglose por grupo', costsCategory: 'Categoría', costsTotal: 'Total',
      convTitle: '💱 Conversor de laris', convHint: 'Escribí un precio en laris (₾) y te da shekels y dólares',
      bookedTitle: '🔖 Sus reservas', bookedHint: 'Lo que ya está cerrado y lo que falta cerrar antes del vuelo — por orden de urgencia. Las marcas y notas se guardan solo en este dispositivo.',
      bookedDoneSec: '✅ Reservado', bookedTodoSec: '🔔 Falta reservar', bookedProgress: (n, m) => `${n}/${m} resueltos`,
      bookedNotePh: 'Nota / número de confirmación — queda solo en tu dispositivo…', bookedLinkPh: '🔗 Enlace privado a la confirmación (Google Drive)…', bookedOpenLink: '🎫 Abrir confirmación', bookedEmail: '📧 Email de la reserva',
      dlToday: '¡hoy!', dlTomorrow: 'mañana', dlIn: (n) => `faltan ${n} días`, dlPassed: 'pasó',
      vaultHint: '🔐 Los números de confirmación, PIN y PDF no están en esta página (el sitio es público). Guardalos en un Drive privado y pegá acá el enlace — queda solo en tu dispositivo.',
      wxNormal: 'promedio de estación', wxForecast: 'pronóstico', wxLoading: 'cargando clima…',
      prepMine: 'Mi lista', prepAdd: 'Agregar a la lista', prepPh: 'Ítem nuevo…', prepAddBtn: 'Agregar',
      types: { sightseeing: 'Lugar / mirador', food: 'Comida', wine: 'Vino', bath: 'Baños termales', experience: 'Experiencia', culture: 'Cultura', nightlife: 'Vida nocturna', shopping: 'Mercados y compras', transport: 'Traslado', flight: 'Vuelo', rest: 'Descanso / café', checkin: 'Hotel' },
      dow: { Sun: 'dom', Mon: 'lun', Tue: 'mar', Wed: 'mié', Thu: 'jue', Fri: 'vie', Sat: 'sáb' },
      rcat: { special: '⭐ Noche especial', georgian: '🍲 Georgiano clásico', khinkali: '🥟 Khinkali', bakery: '🫓 Khachapuri y panadería', wine: '🍷 Bares de vino', cafe: '☕ Café y desayuno', bar: '🍸 Bares', night: '🪩 Noche', sweet: '🍩 Dulce', show: '🎶 Cena con show' },
      acat: { bath: '♨️ Baños', view: '🌄 Miradores y paisaje', culture: '🎭 Cultura y museos', market: '🧺 Mercados', food: '🥟 Talleres y catas', quirky: '🛸 Raro y especial', daytrip: '🚙 Fuera de la ciudad', night: '🪩 Noche' },
    },
  };
  const t = (k) => (T[lang] && T[lang][k] != null) ? T[lang][k] : k;
  const TD = () => window.TRIP_DATA || {};
  const data = () => TD()[lang] || { days: [], guide: { sections: [] }, restaurants: [], attractions: [], routes: [], book: [], prep: {} };
  const trip = () => TD().trip || {};
  const pick = (x) => (x && typeof x === 'object') ? (x[lang] != null ? x[lang] : (x.he || '')) : (x == null ? '' : x);

  // ---------- state ----------
  function seedFromDefault(def) {
    return { version: 1, dataV: TD().v || 'x',
      days: (def.days || []).map((d, di) => ({ ...d, events: (d.events || []).map((e, ei) => ({ id: 'd' + di + '-' + ei, done: false, note: '', ...e })) })) };
  }
  function initState() {
    const def = data(); const dv = TD().v || 'x';
    const saved = safeParse(localStorage.getItem(tripKey(lang)));
    if (saved && saved.days && saved.days.length && saved.dataV === dv) state = saved;
    else { state = seedFromDefault(def); if (saved && saved.dataV && saved.dataV !== dv) toast(t('verChanged')); }
  }
  const save = () => localStorage.setItem(tripKey(lang), JSON.stringify(state));

  // ---------- helpers ----------
  const fmtDate = (iso) => { const p = (iso || '').split('-'); return p.length < 3 ? '' : parseInt(p[2], 10) + '.' + parseInt(p[1], 10); };
  const sortEvents = (evs) => evs.slice().sort((a, b) => (a.start || '').localeCompare(b.start || ''));
  function toast(msg) { const el = $('#toast'); if (!el) return; el.innerHTML = msg; el.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 1900); }
  const dowT = (d) => (T[lang].dow[d] || d);
  const TZ = () => trip().tz || 'Asia/Tbilisi';
  // "now" on the ground in Tbilisi, wherever the phone thinks it is
  function tbilisiNow() {
    try {
      const d = new Date();
      return { date: d.toLocaleDateString('en-CA', { timeZone: TZ() }), time: d.toLocaleTimeString('en-GB', { timeZone: TZ(), hour: '2-digit', minute: '2-digit', hour12: false }) };
    } catch (_) { const d = new Date(); const p = (x) => String(x).padStart(2, '0'); return { date: d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()), time: p(d.getHours()) + ':' + p(d.getMinutes()) }; }
  }
  const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5);
  const todayIdx = () => { const td = tbilisiNow().date; return state ? state.days.findIndex(d => d.date === td) : -1; };
  const placeUrl = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  const isLL = (m) => !!m && /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(String(m).trim());
  const toLL = (m) => isLL(m) ? String(m).split(',').map(x => parseFloat(x)) : null;
  const where = () => trip().where || 'Tbilisi, Georgia';
  function evMapUrl(e) {
    if (isLL(e.map)) return placeUrl(String(e.map).replace(/\s+/g, ''));
    const s = (e.area || e.title || '').replace(/[✓★]/g, '').trim();
    return s ? placeUrl(s + ', ' + where()) : null;
  }

  // ── language warning: itinerary edits are stored per language ──
  let _langWarned = false;
  function renderLangWarn() {
    const el = $('#langWarn'); if (!el) return;
    el.hidden = localStorage.getItem(LS_LANGWARN) === '1';
    const txt = $('#langWarnTxt'); if (txt) txt.textContent = t('langWarnMsg');
  }
  function warnLangOnce() {
    if (_langWarned || localStorage.getItem(LS_LANGWARN) === '1') return;
    _langWarned = true; toast(t('langWarnShort'));
  }

  // ---------- day rail ----------
  function renderRail() {
    const rail = $('#dayRail'); rail.innerHTML = '';
    const ti = todayIdx();
    state.days.forEach((d, i) => {
      const el = document.createElement('button');
      el.className = 'daychip' + (i === curDay ? ' active' : '') + (i === ti ? ' today' : '');
      el.innerHTML = `<div class="dnum">${t('day')} ${i + 1}</div><div class="ddate">${fmtDate(d.date)}</div><div class="ddow">${dowT(d.dow)}</div><div class="dcity" dir="auto">${escapeHtml(d.chip || d.city || '')}</div>`;
      el.onclick = () => { curDay = i; renderRail(); renderDay(); savePrefs(); };
      rail.appendChild(el);
    });
    if (rail.children[curDay] && rail.scrollWidth > rail.clientWidth) rail.children[curDay].scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  // ---------- day view ----------
  function dayRouteUrl(d) {
    const pts = []; sortEvents(d.events || []).forEach(e => { if (isLL(e.map)) { const q = String(e.map).replace(/\s+/g, ''); if (pts[pts.length - 1] !== q) pts.push(q); } });
    if (pts.length < 2) return pts.length ? placeUrl(pts[0]) : null;
    const stops = pts.slice(0, 10); const origin = stops.shift(), destination = stops.pop();
    let u = 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(origin) + '&destination=' + encodeURIComponent(destination);
    const wp = stops.slice(0, 8).map(encodeURIComponent).join('%7C'); if (wp) u += '&waypoints=' + wp;
    return u;
  }
  function renderDay() {
    const d = state.days[curDay]; if (!d) return;
    const H = trip().hotel || {};
    const hotelUrl = d.hotel ? (H.map ? placeUrl(H.query || H.map.join(',')) : placeUrl(d.hotel + ', ' + where())) : null;
    const routeUrl = dayRouteUrl(d);
    const routeBtns = routesFor(d.date).map(r => `<button class="btn btn-ghost btn-sm dh-route-btn" data-route="${escapeAttr(r.id)}">${r.emoji || '🚶'} ${t('dayRouteLink')}: ${escapeHtml(r.area || '')}</button>`).join('');
    const wBtn = winterHas(d.date) ? `<button class="btn btn-ghost btn-sm dh-winter-btn">${t('winterDayBtn')}</button>` : '';
    $('#dayHead').innerHTML =
      `<div class="dh-city">${dowT(d.dow)} ${fmtDate(d.date)} · <span dir="auto">${escapeHtml(d.chip || d.city || '')}</span><span class="dh-weather" id="dhWeather"></span></div>` +
      `<div class="dh-title">${escapeHtml(d.title || '')}</div>` +
      (d.summary ? `<div class="dh-sum">${escapeHtml(d.summary)}</div>` : '') +
      (d.hotel ? `<div class="dh-hotel">🛏️ ${t('night')}: <b dir="auto">${escapeHtml(d.hotel)}</b>${hotelUrl ? ` <a class="dh-maplink" href="${hotelUrl}" target="_blank" rel="noopener">🗺️</a>` : ''}</div>` : '') +
      (d.logistics ? `<div class="dh-logistics" dir="auto">📦 ${escapeHtml(d.logistics)}</div>` : '') +
      (d.cultural ? `<div class="dh-culture" dir="auto"><span class="dh-culture-ic">🍇</span><span>${escapeHtml(d.cultural)}</span></div>` : '') +
      (d.tips && d.tips.length ? `<div class="dh-tips"><div class="dh-tips-h">💡 ${t('tipsLabel')}</div><ul class="dh-tips-list">${d.tips.map(x => `<li dir="auto">${tx(x)}</li>`).join('')}</ul></div>` : '') +
      ((routeUrl || routeBtns || wBtn) ? `<div class="dh-actions">${routeBtns}${wBtn}${routeUrl ? `<a class="btn btn-ghost btn-sm" href="${routeUrl}" target="_blank" rel="noopener">${t('mapsDay')}</a>` : ''}</div>` : '');
    $$('#dayHead .dh-route-btn').forEach(b => b.onclick = () => openRoute(b.dataset.route));
    $$('#dayHead .dh-winter-btn').forEach(b => b.onclick = () => showView('winter'));
    fillWeather(d);

    const tl = $('#timeline'); tl.innerHTML = '<div class="tl-line"></div>';
    const evs = sortEvents(d.events || []);
    if (!evs.length) { const e = document.createElement('div'); e.style.cssText = 'padding:20px 0 6px;color:var(--fg-faint);padding-inline-start:88px'; e.textContent = t('empty'); tl.appendChild(e); }
    // on the ground: mark what is happening now / what comes next
    const nw = tbilisiNow(); let nowId = null, nextId = null;
    if (d.date === nw.date) {
      const cur = evs.filter(e => !e.done && e.start && e.start <= nw.time && (e.end ? e.end > nw.time || e.end < e.start : false)).pop();
      if (cur) nowId = cur.id;
      const nx = evs.find(e => !e.done && e.start && e.start > nw.time); if (nx) nextId = nx.id;
    }
    evs.forEach(e => tl.appendChild(eventEl(e, e.id === nowId ? 'now' : (e.id === nextId ? 'next' : ''))));

    const sg = d.toast;
    if (sg) {
      const el = document.createElement('div'); el.className = 'sg';
      el.innerHTML = `<svg class="sg-borj" viewBox="-50 -50 100 100" aria-hidden="true"><use href="#borjgali"/></svg>` +
        `<div class="sg-h">🥂 ${t('toastLabel')}</div>` +
        `<div class="sg-ka"><span lang="ka">${escapeHtml(sg.ka || '')}</span></div>` +
        `<div class="sg-tr" dir="auto">${escapeHtml(sg.tr || '')}${sg.mean ? ' — ' + escapeHtml(sg.mean) : ''}</div>` +
        `<div class="sg-text" dir="auto">${escapeHtml(sg.text || '')}</div>` +
        `<div class="sg-cheers"><span lang="ka">გაუმარჯოს!</span> <span>· ${t('cheers')}</span></div>`;
      tl.appendChild(el);
    }
  }

  function eventEl(e, mark) {
    const wrap = document.createElement('div'); wrap.className = 'ev t-' + (e.type || 'sightseeing') + (mark === 'now' ? ' is-now' : '');
    const meta = [];
    if (mark === 'now') meta.push(`<span class="chip now">● ${t('now')}</span>`);
    if (mark === 'next') meta.push(`<span class="chip next">→ ${t('next')}</span>`);
    if (e.highlight) meta.push(`<span class="chip hl">${t('highlight')}</span>`);
    if (e.dur) meta.push('<span class="chip dur">⏱ ' + escapeHtml(e.dur) + '</span>');
    if (e.cost) meta.push('<span class="chip cost">' + escapeHtml(e.cost) + '</span>');
    if (e.booking) meta.push('<span class="chip book">' + tx(e.booking) + '</span>');
    const mu = evMapUrl(e);
    wrap.innerHTML =
      `<div class="ev-time">${escapeHtml(e.start || '')}${e.end ? `<span class="end">${escapeHtml(e.end)}</span>` : ''}</div><div class="ev-node"></div>` +
      `<div class="ev-card${e.done ? ' done' : ''}"><div class="ev-actions"><button class="iconbtn" data-act="edit">✎</button><button class="iconbtn" data-act="del">🗑</button></div>` +
      `<div class="ev-top"><span class="ev-ic">${TYPE_ICON[e.type] || '📍'}</span><span class="ev-title">${escapeHtml(e.title || '')}</span></div>` +
      (e.area ? (mu ? `<a class="ev-area" href="${mu}" target="_blank" rel="noopener" title="${escapeAttr(t('mapsOpen'))}">${escapeHtml(e.area)}</a>` : `<div class="ev-area">${escapeHtml(e.area)}</div>`) : '') +
      (e.desc ? `<div class="ev-desc">${tx(e.desc)}</div>` : '') +
      (e.tips ? `<div class="ev-tip">${tx(e.tips)}</div>` : '') +
      (e.note ? `<div class="ev-note">${escapeHtml(e.note)}</div>` : '') +
      (meta.length ? `<div class="ev-meta">${meta.join('')}</div>` : '') +
      `<label class="ev-check"><input type="checkbox" ${e.done ? 'checked' : ''}></label></div>`;
    wrap.querySelector('[data-act=edit]').onclick = () => openModal(curDay, e.id);
    wrap.querySelector('[data-act=del]').onclick = () => { if (confirm(t('confirmDel')(e.title || ''))) deleteEvent(curDay, e.id); };
    wrap.querySelector('.ev-check input').onchange = (ev) => { e.done = ev.target.checked; save(); renderDay(); warnLangOnce(); };
    return wrap;
  }

  // ---------- detailed walking routes ----------
  const routesData = () => (data().routes || []);
  const routesFor = (date) => routesData().filter(r => r.date === date || (Array.isArray(r.days) && r.days.includes(date)));
  const stopMapUrl = (m) => m ? (isLL(m) ? placeUrl(String(m).replace(/\s+/g, '')) : placeUrl(m + ', ' + where())) : null;
  function routeMapUrl(r) {
    const pts = (r.stops || []).map(s => (s.map || '').replace(/\s+/g, '')).filter(Boolean);
    if (!pts.length) return null;
    if (pts.length === 1) return stopMapUrl(pts[0]);
    const stops = pts.slice(0, 10), origin = stops.shift(), destination = stops.pop();
    let u = 'https://www.google.com/maps/dir/?api=1&travelmode=' + (r.mode || 'walking') + '&origin=' + encodeURIComponent(origin) + '&destination=' + encodeURIComponent(destination);
    const wp = stops.slice(0, 8).map(encodeURIComponent).join('%7C'); if (wp) u += '&waypoints=' + wp;
    return u;
  }
  function routeCard(r) {
    const det = document.createElement('details'); det.className = 'route'; det.id = 'route-' + r.id;
    const meta = r.meta || {};
    const chips = [];
    if (meta.duration) chips.push(`<span class="chip dur">⏱ ${escapeHtml(meta.duration)}</span>`);
    if (meta.distance) chips.push(`<span class="chip">📏 ${escapeHtml(meta.distance)}</span>`);
    const mapUrl = routeMapUrl(r);
    const stops = (r.stops || []).map((s, i) => {
      const mu = stopMapUrl(s.map);
      return `<div class="rstop"><div class="rstop-n">${i + 1}</div><div class="rstop-body">` +
        `<div class="rstop-h">${s.time ? `<span class="rstop-time">${escapeHtml(s.time)}</span>` : ''}<span class="rstop-name" dir="auto">${escapeHtml(s.name || '')}</span>${mu ? ` <a class="rstop-map" href="${mu}" target="_blank" rel="noopener" title="${escapeAttr(t('routeStopMap'))}">🗺️</a>` : ''}</div>` +
        (s.walk ? `<div class="rstop-walk" dir="auto">🚶 ${escapeHtml(s.walk)}</div>` : '') +
        (s.see ? `<div class="rstop-see" dir="auto">${escapeHtml(s.see)}</div>` : '') +
        (s.why ? `<div class="rstop-why" dir="auto"><b>${escapeHtml(t('routeWhyLabel'))}:</b> ${escapeHtml(s.why)}</div>` : '') +
        (s.tip ? `<div class="rstop-tip" dir="auto">💡 ${escapeHtml(t('routeTipLabel'))}: ${tx(s.tip)}</div>` : '') +
        `</div></div>`;
    }).join('');
    const special = (r.special && r.special.length) ? `<div class="rspecial"><div class="rspecial-h">${escapeHtml(t('routeSpecialLabel'))}</div><ul>${r.special.map(x => `<li dir="auto">${escapeHtml(x)}</li>`).join('')}</ul></div>` : '';
    const firstMap = stopMapUrl(((r.stops || [])[0] || {}).map);
    const lastMap = stopMapUrl(((r.stops || [])[(r.stops || []).length - 1] || {}).map);
    const mapPin = (u) => u ? ` <a class="rstop-map" href="${u}" target="_blank" rel="noopener">🗺️</a>` : '';
    const row = (k, v, pin) => v ? `<div class="rmeta-row"><span class="rmeta-k">${escapeHtml(t(k))}</span><span dir="auto">${tx(v)}${pin || ''}</span></div>` : '';
    const metaRows = row('routeStartLabel', meta.start, mapPin(firstMap)) + row('routeGetThereLabel', meta.getThere) + row('routeEndLabel', meta.end, mapPin(lastMap)) +
      row('routeCostLabel', meta.cost) + row('routeLuggageLabel', meta.luggage) + row('routeMealLabel', meta.meal);
    det.innerHTML =
      `<summary><span class="route-ic">${r.emoji || '🚶'}</span><span class="route-sum"><span class="route-title" dir="auto">${escapeHtml(r.title || r.area || '')}</span>` +
      (r.subtitle ? `<span class="route-subtitle" dir="auto">${escapeHtml(r.subtitle)}</span>` : '') +
      (chips.length ? `<span class="route-chips">${chips.join('')}</span>` : '') + `</span></summary>` +
      `<div class="route-body">` +
      (r.intro ? `<p class="route-intro" dir="auto">${escapeHtml(r.intro)}</p>` : '') +
      (metaRows ? `<div class="rmeta">${metaRows}</div>` : '') +
      (mapUrl ? `<div class="route-actions"><a class="btn btn-ghost btn-sm" href="${mapUrl}" target="_blank" rel="noopener">${t('routeOpenMaps')}</a></div>` : '') +
      (stops ? `<div class="rstops-h">${escapeHtml(t('routeStopsLabel'))}</div><div class="rstops">${stops}</div>` : '') +
      special + `</div>`;
    return det;
  }
  function renderRoutes() {
    const box = $('#routesBody'); if (!box) return;
    box.innerHTML = `<h2 class="section-h">${escapeHtml(t('routesTitle'))}</h2><div class="intro-txt" dir="auto">${escapeHtml(t('routesIntro'))}</div>`;
    const all = routesData();
    if (!all.length) { box.innerHTML += `<div class="panel" dir="auto">${escapeHtml(t('routesEmpty'))}</div>`; return; }
    state.days.forEach((d, di) => {
      const rs = all.filter(r => r.date === d.date);
      if (!rs.length) return;
      const grp = document.createElement('div'); grp.className = 'routes-day';
      grp.innerHTML = `<div class="routes-day-h">${t('day')} ${di + 1} · ${dowT(d.dow)} ${fmtDate(d.date)} · <span dir="auto">${escapeHtml(d.chip || '')}</span></div>`;
      rs.forEach(r => grp.appendChild(routeCard(r)));
      box.appendChild(grp);
    });
  }
  function openRoute(id) {
    showView('routes');
    setTimeout(() => {
      const el = document.getElementById('route-' + id); if (!el) return;
      $$('#routesBody details.route').forEach(x => { if (x !== el) x.open = false; });
      el.open = true;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  // ---------- trip costs (base currency: GEL ₾) ----------
  const costsData = () => TD().costs || null;
  function renderCosts() {
    const box = $('#costsBody'); if (!box) return;
    const c = costsData();
    if (!c) { box.innerHTML = `<div class="panel">${t('loading')}</div>`; return; }
    const R = c.rates;
    const num = (n) => Math.round(n).toLocaleString('en-US');
    const gel = (n) => '₾' + num(n);
    const usd = (n) => '$' + num(n / R.gelPerUsd);
    const ils = (n) => '₪' + num(n / R.gelPerIls);
    const rng = (lo, hi, f) => lo === hi ? f(lo) : f(lo) + '–' + f(hi);
    const badge = (s) => s === 'est' ? '🔓' : '✅';
    let gLow = 0, gHigh = 0;
    const subs = [], groupHtml = [];
    (c.groups || []).forEach(g => {
      let sLow = 0, sHigh = 0;
      const rows = (g.items || []).map(it => {
        sLow += it.low; sHigh += it.high;
        return `<div class="cost-row"><span class="cost-st" title="${it.st === 'est' ? escapeAttr(t('costEst')) : escapeAttr(t('costPaid'))}">${badge(it.st)}</span>` +
          `<span class="cost-l" dir="auto">${escapeHtml(pick(it.l))}</span><span class="cost-y" dir="ltr">${rng(it.low, it.high, gel)}</span></div>`;
      }).join('');
      gLow += sLow; gHigh += sHigh;
      subs.push({ icon: g.icon, title: pick(g.title), low: sLow, high: sHigh });
      groupHtml.push(`<div class="panel cost-group"><div class="cost-gh"><span>${g.icon} ${escapeHtml(pick(g.title))}</span><span class="cost-sub" dir="ltr">${rng(sLow, sHigh, gel)}</span></div>${rows}</div>`);
    });
    const tRows = subs.map(s => `<tr><td class="ct-cat" dir="auto">${s.icon} ${escapeHtml(s.title)}</td><td dir="ltr">${rng(s.low, s.high, gel)}</td><td dir="ltr">${rng(s.low, s.high, usd)}</td><td dir="ltr">${rng(s.low, s.high, ils)}</td></tr>`).join('');
    const table = `<div class="panel cost-summary"><div class="cost-gh"><span>📊 ${escapeHtml(t('costsBreakdown'))}</span></div>` +
      `<div class="cost-table-wrap"><table class="cost-table"><thead><tr><th>${escapeHtml(t('costsCategory'))}</th><th>₾</th><th>$</th><th>₪</th></tr></thead><tbody>${tRows}` +
      `<tr class="ct-total"><td dir="auto">${escapeHtml(t('costsTotal'))}</td><td dir="ltr">${rng(gLow, gHigh, gel)}</td><td dir="ltr">${rng(gLow, gHigh, usd)}</td><td dir="ltr">${rng(gLow, gHigh, ils)}</td></tr></tbody></table></div></div>`;
    const conv = `<div class="panel"><h2>${escapeHtml(t('convTitle'))}</h2><div class="cost-conv"><span class="cv-l">₾</span><input id="cvIn" type="number" inputmode="decimal" value="100" min="0">` +
      `<span class="cv-out" id="cvOut" dir="ltr"></span></div><div class="booked-hint" style="margin-top:6px" dir="auto">${escapeHtml(t('convHint'))} · ${escapeHtml(pick(R.asOf))}</div></div>`;
    box.innerHTML = `<h2 class="section-h">${escapeHtml(t('costsTitle'))}</h2><div class="intro-txt" dir="auto">${escapeHtml(pick(c.note))}</div>` + conv + table + groupHtml.join('') +
      `<div class="panel cost-total"><div class="cost-total-h">${escapeHtml(t('costsGrandTotal'))}</div>` +
      `<div class="cost-total-y" dir="ltr">${rng(gLow, gHigh, ils)}</div>` +
      `<div class="cost-total-conv" dir="ltr">${rng(gLow, gHigh, usd)} &nbsp;·&nbsp; ${rng(gLow, gHigh, gel)}</div>` +
      `<div class="cost-total-pp" dir="auto">${escapeHtml(t('costsPerPerson'))}: <span dir="ltr">${rng(gLow / 2, gHigh / 2, ils)} · ${rng(gLow / 2, gHigh / 2, usd)}</span></div>` +
      `<div class="cost-total-fx" dir="auto">${escapeHtml(pick(R.asOf))}</div></div>`;
    const inp = $('#cvIn'), out = $('#cvOut');
    const upd = () => { const v = parseFloat(inp.value) || 0; out.textContent = '= ₪' + (v / R.gelPerIls).toFixed(v < 20 ? 1 : 0) + '  ·  $' + (v / R.gelPerUsd).toFixed(v < 30 ? 1 : 0); };
    inp.addEventListener('input', upd); upd();
  }

  // ---------- CRUD ----------
  const findEvent = (day, id) => (state.days[day].events || []).find(x => x.id === id);
  function deleteEvent(day, id) { state.days[day].events = state.days[day].events.filter(x => x.id !== id); save(); renderDay(); toast(t('deleted')); warnLangOnce(); }
  function typeOptions(sel) { return TYPES.map(ty => `<option value="${ty}"${ty === sel ? ' selected' : ''}>${TYPE_ICON[ty]} ${T[lang].types[ty]}</option>`).join(''); }
  function openModal(day, id) {
    editing = { day, id };
    const e = id ? findEvent(day, id) : { start: '10:00', end: '', title: '', type: 'sightseeing', area: '', desc: '', tips: '', cost: '', booking: '', note: '' };
    $('#modalTitle').textContent = id ? t('editTitle') : t('addTitle');
    $('#f-type').innerHTML = typeOptions(e.type || 'sightseeing');
    $('#f-start').value = e.start || ''; $('#f-end').value = e.end || ''; $('#f-title').value = e.title || '';
    $('#f-area').value = e.area || ''; $('#f-desc').value = e.desc || ''; $('#f-tips').value = e.tips || '';
    $('#f-cost').value = e.cost || ''; $('#f-booking').value = e.booking || ''; $('#f-note').value = e.note || '';
    $('#modalDelete').style.display = id ? '' : 'none';
    $('#modal').classList.add('open');
  }
  const closeModal = () => { $('#modal').classList.remove('open'); editing = { day: null, id: null }; };
  function saveModal() {
    const { day, id } = editing; if (day === null) return;
    const dta = { start: $('#f-start').value || '00:00', end: $('#f-end').value, title: $('#f-title').value.trim() || '—', type: $('#f-type').value, area: $('#f-area').value.trim(), desc: $('#f-desc').value.trim(), tips: $('#f-tips').value.trim(), cost: $('#f-cost').value.trim(), booking: $('#f-booking').value.trim(), note: $('#f-note').value.trim() };
    if (id) { const ev = findEvent(day, id); if (ev.area !== dta.area) delete ev.map; Object.assign(ev, dta); } else state.days[day].events.push({ id: uid(), done: false, ...dta });
    save(); closeModal(); renderDay(); toast(t('saved')); warnLangOnce();
  }

  // ---------- markdown (bold, italic, code, links, lists, tables, h3) ----------
  function md(src) {
    if (!src) return '';
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const inline = s => ltrNums(esc(s)).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*(?!\s)([^*]+?)\*/g, '$1<em>$2</em>').replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    const out = []; let inList = false, inTable = false;
    const closeAll = () => { if (inList) { out.push('</ul>'); inList = false; } if (inTable) { out.push('</tbody></table></div>'); inTable = false; } };
    src.replace(/\r/g, '').split('\n').forEach(raw => {
      const line = raw.trim();
      if (!line) { closeAll(); return; }
      if (/^---+$/.test(line)) { closeAll(); out.push('<hr>'); return; }
      if (/^\|.*\|$/.test(line)) {
        const cells = line.slice(1, -1).split('|').map(c => c.trim());
        if (cells.every(c => /^:?-{2,}:?$/.test(c))) return;
        if (!inTable) { if (inList) { out.push('</ul>'); inList = false; } out.push('<div class="md-table-wrap"><table class="md-table"><tbody>'); inTable = true; out.push('<tr>' + cells.map(c => '<th dir="auto">' + inline(c) + '</th>').join('') + '</tr>'); return; }
        out.push('<tr>' + cells.map(c => '<td dir="auto">' + inline(c) + '</td>').join('') + '</tr>'); return;
      }
      let m;
      if ((m = line.match(/^###?\s+(.*)/))) { closeAll(); out.push('<h3 dir="auto">' + inline(m[1]) + '</h3>'); return; }
      if ((m = line.match(/^[-*]\s+(.*)/))) { if (inTable) closeAll(); if (!inList) { out.push('<ul>'); inList = true; } out.push('<li dir="auto">' + inline(m[1]) + '</li>'); return; }
      closeAll(); out.push('<p dir="auto">' + inline(line) + '</p>');
    });
    closeAll(); return out.join('');
  }

  // ---------- guide / food ----------
  const guideSections = () => (data().guide && data().guide.sections) || [];
  function sectionEl(sec, open) {
    const det = document.createElement('details'); det.className = 'gsec'; det.id = 'sec-' + (sec.id || Math.random().toString(36).slice(2)); if (open) det.open = true;
    let cards = '';
    if (sec.cards && sec.cards.length) cards = '<div class="cards">' + sec.cards.map(c => `<div class="card"><div class="cn" dir="auto"${c.ka ? ' lang="ka"' : ''}>${escapeHtml(c.name)}</div>${c.sub ? `<div class="cs" dir="auto">${escapeHtml(c.sub)}</div>` : ''}<div class="cd" dir="auto">${escapeHtml(c.desc)}</div></div>`).join('') + '</div>';
    det.innerHTML = `<summary><span class="gic">${sec.icon || '📌'}</span><span><span dir="auto">${escapeHtml(sec.title)}</span>${sec.intro ? `<span class="gintro" dir="auto">${escapeHtml(sec.intro)}</span>` : ''}</span></summary><div class="gbody">${md(sec.body)}${cards}</div>`;
    return det;
  }
  function renderGuide() {
    const secs = guideSections().filter(s => !s.food); const body = $('#guideBody'), nav = $('#guideNav'); body.innerHTML = ''; nav.innerHTML = '';
    secs.forEach((s, i) => {
      body.appendChild(sectionEl(s, i === 0));
      const b = document.createElement('button'); b.className = 'gnav'; b.innerHTML = (s.icon || '') + ' ' + escapeHtml(s.title);
      b.onclick = () => { const el = body.children[i]; if (el) { el.open = true; el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } };
      nav.appendChild(b);
    });
    if (!secs.length) body.innerHTML = `<div class="panel">${t('loading')}</div>`;
  }
  function renderFood() { const secs = guideSections().filter(s => s.food); const body = $('#foodBody'); body.innerHTML = ''; secs.forEach((s, i) => body.appendChild(sectionEl(s, i === 0))); if (!secs.length) body.innerHTML = `<div class="panel">${t('loading')}</div>`; }

  // ---------- overview (concept + flights + hotel + agenda) ----------
  function renderConcept() {
    const box = $('#conceptPanel'); const c = data().concept; if (!box) return; if (!c) { box.innerHTML = ''; return; }
    box.innerHTML = `<div class="panel concept"><svg class="sg-borj" viewBox="-50 -50 100 100" aria-hidden="true"><use href="#borjgali"/></svg>` +
      `<div class="cp-ka" lang="ka">${escapeHtml(c.ka || '')}</div><h2 dir="auto">${escapeHtml(c.title)}</h2>${md(c.body)}` +
      `<div class="cp-pillars">${(c.pillars || []).map(p => `<div class="cp-pillar"><i lang="ka">${escapeHtml(p.ka || '')}</i><b dir="auto">${escapeHtml(p.t)}</b><span dir="auto">${escapeHtml(p.d)}</span></div>`).join('')}</div></div>`;
  }
  function renderFlights() {
    const f = TD().flights; const box = $('#flightsPanel'); if (!f) { box.innerHTML = ''; return; }
    const leg = (l) => `<div class="fl-leg"><div class="fl-code">${escapeHtml(l.flight)}</div><div class="fl-route"><b>${escapeHtml(pick(l.from))}</b> → <b>${escapeHtml(pick(l.to))}</b><div class="fl-times">🛫 ${escapeHtml(l.dep)} · 🛬 ${escapeHtml(l.arr)}</div>${l.note ? `<div class="fl-note" dir="auto">${escapeHtml(pick(l.note))}</div>` : ''}</div></div>`;
    box.innerHTML = `<div class="panel flights"><h2>${t('flights')}</h2><div class="fl-meta" dir="auto">${escapeHtml(pick(f.meta))}</div>` +
      `<div class="fl-dir">🛫 ${t('outbound')}</div>${f.outbound.map(leg).join('')}<div class="fl-dir">🛬 ${t('ret')}</div>${f.ret.map(leg).join('')}` +
      (f.warn ? `<div class="fl-warn" dir="auto">${md(pick(f.warn))}</div>` : '') + `</div>`;
  }
  function renderStay() {
    const s = TD().stay; const box = $('#stayPanel'); if (!box) return; if (!s) { box.innerHTML = ''; return; }
    const H = trip().hotel || {};
    box.innerHTML = `<div class="panel"><h2>${t('stayTitle')} · <span dir="ltr">${escapeHtml(s.name)}</span> <a class="dh-maplink" href="${placeUrl(H.query || s.name)}" target="_blank" rel="noopener">🗺️</a></h2>` +
      `<dl class="stay-rows">${(s.rows || []).map(r => `<dt>${escapeHtml(pick(r.k))}</dt><dd>${tx(pick(r.v))}</dd>`).join('')}</dl></div>`;
  }
  function renderAgenda() {
    const box = $('#agenda'); box.innerHTML = '';
    state.days.forEach((d, i) => {
      const evs = sortEvents(d.events || []);
      const card = document.createElement('div'); card.className = 'ag-day';
      card.innerHTML = `<div class="ag-head"><span class="ag-n">${t('day')} ${i + 1}</span><span class="ag-date">${fmtDate(d.date)} · ${dowT(d.dow)}</span><span class="ag-city" dir="auto">${escapeHtml(d.chip || '')}</span><span class="ag-title" dir="auto">${escapeHtml(d.title || '')}</span></div>` +
        `<ul class="ag-list">${evs.map(e => `<li class="t-${e.type || 'sightseeing'}"><span class="ag-t">${escapeHtml(e.start || '')}</span><span class="ag-ic">${TYPE_ICON[e.type] || '📍'}</span><span class="ag-name${e.done ? ' done' : ''}" dir="auto">${escapeHtml(e.title || '')}</span></li>`).join('')}</ul>` +
        `<button class="ag-jump" data-i="${i}">${t('day')} ${i + 1} ↗</button>`;
      const go = () => { curDay = i; showView('itinerary'); renderRail(); renderDay(); };
      card.querySelector('.ag-jump').onclick = go; card.querySelector('.ag-head').onclick = go;
      box.appendChild(card);
    });
  }
  function renderOverview() { renderConcept(); renderFlights(); renderStay(); renderAgenda(); }

  // ---------- restaurants / experiences (filter by category) ----------
  let restCat = 'all', expCat = 'all';
  const money = (s) => (/[₾$₪€]/.test(s) || !/[0-9]/.test(s)) ? s : '₾ ' + s;
  function cardGrid(list, filtEl, bodyEl, cats, cur, setCur, kind) {
    const present = Object.keys(cats).filter(c => list.some(r => r.cat === c));
    filtEl.innerHTML = [`<button class="rchip${cur === 'all' ? ' active' : ''}" data-c="all">${t('restAll')}</button>`].concat(present.map(c => `<button class="rchip${cur === c ? ' active' : ''}" data-c="${escapeAttr(c)}">${escapeHtml(cats[c])}</button>`)).join('');
    $$('.rchip', filtEl).forEach(b => b.onclick = () => setCur(b.dataset.c));
    const shown = list.filter(r => cur === 'all' || r.cat === cur);
    bodyEl.innerHTML = shown.map(r => {
      const mu = r.map ? stopMapUrl(r.map) : placeUrl(r.q ? r.q + ', Georgia' : r.name + ', ' + where());
      const tags = (r.tags || []).map(tg => `<span class="chip">${escapeHtml(tg)}</span>`).join('');
      return `<div class="rcard${r.plan ? ' inplan' : ''}"><div class="rc-top"><span class="rc-name" dir="auto">${escapeHtml(r.name)}</span><a class="rc-map" href="${mu}" target="_blank" rel="noopener" title="${escapeAttr(t('mapsOpen'))}">🗺️</a></div>` +
        `<div class="rc-sub" dir="auto">${escapeHtml(cats[r.cat] || '')}${r.area ? ' · ' + escapeHtml(r.area) : ''}${r.plan ? ` <span class="rc-plan">📌 ${t('inPlan')} ${escapeHtml(r.plan)}</span>` : ''}</div>` +
        (r.cuisine ? `<div class="rc-cuisine" dir="auto">${escapeHtml(r.cuisine)}</div>` : '') +
        (r.why ? `<div class="rc-why" dir="auto">${tx(r.why)}</div>` : '') +
        (r.dish ? `<div class="rc-dish" dir="auto"><b>${t('rDish')}:</b> ${escapeHtml(r.dish)}</div>` : '') +
        `<div class="rc-meta">${r.price ? `<span class="chip cost" dir="auto">${escapeHtml(money(r.price))}</span>` : ''}${r.duration ? `<span class="chip dur">⏱ ${escapeHtml(r.duration)}</span>` : ''}${r.hours ? `<span class="chip">🕐 ${escapeHtml(r.hours)}</span>` : ''}${r.booking ? `<span class="chip book" dir="auto">${tx(r.booking)}</span>` : ''}</div>` +
        (tags ? `<div class="rc-meta">${tags}</div>` : '') + `</div>`;
    }).join('');
    if (!shown.length) bodyEl.innerHTML = `<div class="panel">${t('loading')}</div>`;
  }
  function renderRestaurants() { cardGrid(data().restaurants || [], $('#restFilter'), $('#restBody'), T[lang].rcat, restCat, (c) => { restCat = c; renderRestaurants(); }); }
  function renderExperiences() { cardGrid(data().attractions || [], $('#expFilter'), $('#expBody'), T[lang].acat, expCat, (c) => { expCat = c; renderExperiences(); }); }

  // ---------- trip map (all days + curated layers) ----------
  let _map = null, _dayLayers = [], _visible = null, _layerCtl = null, _spotLayers = [];
  function ensureMap() {
    if (_map) return _map;
    const c = trip().center || [41.6938, 44.8015];
    _map = L.map('tripMap', { scrollWheelZoom: true }).setView(c, 14);
    const gOpts = { subdomains: ['0', '1', '2', '3'], maxZoom: 20, attribution: '© Google' };
    const road = L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&hl=en&x={x}&y={y}&z={z}', gOpts).addTo(_map);
    const sat = L.tileLayer('https://mt{s}.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}', gOpts);
    _map._base = {}; _map._base[t('mapRoad')] = road; _map._base[t('mapSat')] = sat;
    return _map;
  }
  function buildSpotLayers(map) {
    _spotLayers.forEach(g => map.removeLayer(g)); _spotLayers = [];
    if (_layerCtl) { map.removeControl(_layerCtl); _layerCtl = null; }
    const overlays = {};
    const pin = (emoji, hex) => L.divIcon({ className: 'spot-pin', html: `<span style="background:${hex}">${emoji}</span>`, iconSize: [26, 26], iconAnchor: [13, 13] });
    const popup = (r, sub) => `<b dir="auto">${escapeHtml(r.name)}</b><br><span dir="auto" style="color:#6f575c">${escapeHtml(sub || '')}</span>` + (r.why ? `<br><span dir="auto">${escapeHtml(r.why.length > 150 ? r.why.slice(0, 150) + '…' : r.why)}</span>` : '') +
      `<br><a href="${stopMapUrl(r.map)}" target="_blank" rel="noopener">🗺️ ${escapeHtml(t('mapsOpen'))}</a>`;
    const groups = [
      ['🍷', '#8e1f35', (data().restaurants || []).filter(r => ['wine', 'bar'].includes(r.cat)), T[lang].rcat.wine.replace(/^\S+\s/, '') + ' · ' + T[lang].rcat.bar.replace(/^\S+\s/, '')],
      ['🥟', '#b8492f', (data().restaurants || []).filter(r => !['wine', 'bar', 'night'].includes(r.cat)), t('tab.restaurants')],
      ['✨', '#d99a2b', (data().attractions || []).filter(r => r.cat !== 'night'), t('tab.experiences')],
      ['🪩', '#7d5aa6', (data().restaurants || []).concat(data().attractions || []).filter(r => r.cat === 'night'), T[lang].types.nightlife],
    ];
    groups.forEach(([emoji, hex, list, label]) => {
      const g = L.layerGroup();
      list.forEach(r => { const ll = toLL(r.map); if (!ll) return; L.marker(ll, { icon: pin(emoji, hex) }).bindPopup(popup(r, (T[lang].rcat[r.cat] || T[lang].acat[r.cat] || '') + (r.area ? ' · ' + r.area : '')), { autoPan: false }).addTo(g); });
      overlays[emoji + ' ' + label] = g; _spotLayers.push(g);
    });
    const H = trip().hotel;
    if (H && H.map) { const g = L.layerGroup(); L.marker(H.map, { icon: pin('🏨', '#1f7f92'), zIndexOffset: 500 }).bindPopup(`<b dir="ltr">${escapeHtml(H.name)}</b>`).addTo(g); g.addTo(map); overlays['🏨 ' + t('mapHotel')] = g; _spotLayers.push(g); }
    _layerCtl = L.control.layers(map._base, overlays, { position: 'topright', collapsed: true }).addTo(map);
  }
  function buildDayLayer(d, di) {
    const evs = sortEvents(d.events || []); const pts = [], seen = {};
    evs.forEach(e => {
      let ll = toLL(e.map); if (!ll) return;
      const key = ll[0].toFixed(4) + ',' + ll[1].toFixed(4);
      if (seen[key] != null) { const n = ++seen[key]; ll = [ll[0] + 0.00022 * n, ll[1] + 0.00028 * n]; } else seen[key] = 0;
      pts.push({ ll, e });
    });
    if (!pts.length) return null;
    const color = DAY_COLORS[di % DAY_COLORS.length];
    const group = L.layerGroup();
    if (pts.length > 1) L.polyline(pts.map(p => p.ll), { color, weight: 3, opacity: .75, dashArray: '2 7', lineCap: 'round' }).addTo(group);
    pts.forEach((p, idx) => {
      L.marker(p.ll, { icon: L.divIcon({ className: 'day-pin', html: `<span style="background:${color}">${idx + 1}</span>`, iconSize: [22, 22], iconAnchor: [11, 11] }) })
        .bindPopup(`<b>${t('day')} ${di + 1} · ${fmtDate(d.date)}</b><br>${escapeHtml(p.e.start || '')} <b dir="auto">${escapeHtml(p.e.title || '')}</b>` +
          (p.e.area ? `<br><span style="color:#6f575c" dir="auto">📍 ${escapeHtml(p.e.area)}</span>` : '') +
          `<br><a href="${evMapUrl(p.e)}" target="_blank" rel="noopener">🗺️ ${escapeHtml(t('mapsOpen'))}</a>`, { autoPan: false }).addTo(group);
    });
    const c = trip().center || pts[0].ll; const near = pts.filter(p => Math.abs(p.ll[0] - c[0]) < 0.06 && Math.abs(p.ll[1] - c[1]) < 0.08);
    return { group, color, bounds: L.latLngBounds(pts.map(p => p.ll)), city: L.latLngBounds((near.length ? near : pts).map(p => p.ll)) };
  }
  function applyMapVisibility() {
    const map = ensureMap(), b = L.latLngBounds([]);
    _dayLayers.forEach((ly, di) => {
      if (!ly) return;
      if (_visible.has(di)) { ly.group.addTo(map); const bb = _visible.size === 1 ? ly.bounds : ly.city; if (bb.isValid()) b.extend(bb); } else map.removeLayer(ly.group);
    });
    if (b.isValid()) map.fitBounds(b.pad(0.12), { maxZoom: 16 });
  }
  function renderMapLegend() {
    const box = $('#mapLegend'); if (!box) return;
    const ctrl = `<span class="mlchip mlctrl" data-act="all">${t('mapAll')}</span><span class="mlchip mlctrl" data-act="none">${t('mapNone')}</span>`;
    box.innerHTML = ctrl + state.days.map((d, i) => {
      if (!_dayLayers[i]) return '';
      return `<span class="mlchip${_visible.has(i) ? '' : ' off'}" data-day="${i}"><span class="mldot" style="background:${DAY_COLORS[i % DAY_COLORS.length]}"></span>${t('day')} ${i + 1} · <span dir="auto">${escapeHtml(d.chip || '')}</span></span>`;
    }).join('');
    $$('.mlchip[data-day]', box).forEach(c => c.onclick = () => { const i = +c.dataset.day; if (_visible.has(i)) _visible.delete(i); else _visible.add(i); renderMapLegend(); applyMapVisibility(); });
    $$('.mlctrl', box).forEach(c => c.onclick = () => { _visible = c.dataset.act === 'all' ? new Set(state.days.map((_, i) => i)) : new Set(); renderMapLegend(); applyMapVisibility(); });
  }
  function renderMap() {
    if (typeof L === 'undefined') { $('#tripMap').innerHTML = '<div class="panel">🗺️ ' + t('loading') + '</div>'; return; }
    const map = ensureMap();
    _dayLayers.forEach(ly => ly && map.removeLayer(ly.group));
    _dayLayers = state.days.map((d, di) => buildDayLayer(d, di));
    if (_visible == null) _visible = new Set(state.days.map((_, i) => i));
    buildSpotLayers(map); renderMapLegend(); applyMapVisibility();
    setTimeout(() => { map.invalidateSize(); applyMapVisibility(); }, 80);
  }

  // ---------- booked: what is closed + what is still open ----------
  const loadBooked = () => safeParse(localStorage.getItem(LS_BOOKED)) || {};
  const saveBooked = (b) => localStorage.setItem(LS_BOOKED, JSON.stringify(b));
  const bookItems = () => data().book || [];
  const isDone = (it) => { const lb = loadBooked()[it.id] || {}; return lb.done !== undefined ? lb.done : !!it.done; };
  function deadlineChip(it, done) {
    if (!it.deadline) return '';
    const n = daysBetween(tbilisiNow().date, it.deadline);
    const lbl = n < 0 ? t('dlPassed') : n === 0 ? t('dlToday') : n === 1 ? t('dlTomorrow') : t('dlIn')(n);
    const cls = done ? 'open' : (n < 0 ? 'late' : n <= 10 ? 'late' : 'soon');
    return `<span class="bi-sales ${cls}" dir="auto">⏳ ${escapeHtml(it.deadlineLabel || '')} ${fmtDate(it.deadline)} · ${lbl}</span>`;
  }
  function renderBooked() {
    const box = $('#bookedBody'); box.innerHTML = '';
    const items = bookItems();
    const intro = document.createElement('div'); intro.className = 'panel';
    intro.innerHTML = `<h2>${t('bookedTitle')}</h2><div class="booked-hint" dir="auto">${t('bookedHint')}</div><div class="booked-prog" id="bookedProg"></div><div class="tk-vault" dir="auto">${t('vaultHint')}</div>`;
    box.appendChild(intro);
    const prog = () => { const el = $('#bookedProg'); if (el) el.textContent = t('bookedProgress')(items.filter(isDone).length, items.length); };
    const gmail = (q) => 'https://mail.google.com/mail/u/0/#search/' + encodeURIComponent(q);
    const card = (it) => {
      const lb = loadBooked()[it.id] || {}; const done = isDone(it);
      const el = document.createElement('div');
      el.className = 'panel bkitem ' + (it.kind === 'done' ? 'bkfixed' : 'bktodo') + (done ? ' bkdone' : '') + ((it.urgent && !done) ? ' bkurgent' : '');
      el.innerHTML =
        `<label class="bk-check bi-check"><input type="checkbox" ${done ? 'checked' : ''}></label><div class="bi-main">` +
        `<div class="bi-title" dir="auto">${it.icon || ''} ${escapeHtml(it.title)}${it.when ? ` <span class="bi-date" dir="auto">${escapeHtml(it.when)}</span>` : ''}</div>` +
        ((it.urgent && !done) ? `<div class="bi-urgent" dir="auto">${escapeHtml(it.urgent)}</div>` : '') +
        (it.note ? `<div class="bi-note" dir="auto">${md(it.note)}</div>` : '') +
        `<div class="bi-meta">${deadlineChip(it, done)}${it.cost ? `<span class="chip cost" dir="auto">${escapeHtml(it.cost)}</span>` : ''}` +
        (lb.link ? `<a class="bi-link bk-open" href="${escapeAttr(lb.link)}" target="_blank" rel="noopener">${t('bookedOpenLink')} ↗</a>` : '') +
        (it.url ? `<a class="bi-link" href="${escapeAttr(it.url)}" target="_blank" rel="noopener">${escapeHtml(it.urlLabel || '↗')} ↗</a>` : '') +
        (it.url2 ? `<a class="bi-link ghost" href="${escapeAttr(it.url2)}" target="_blank" rel="noopener">${escapeHtml(it.url2Label || '↗')} ↗</a>` : '') +
        (it.emailQuery ? `<a class="bi-link ghost" href="${escapeAttr(gmail(it.emailQuery))}" target="_blank" rel="noopener">${t('bookedEmail')} ↗</a>` : '') + `</div>` +
        `<input class="bi-note-in bk-note" type="text" placeholder="${escapeAttr(t('bookedNotePh'))}" value="${escapeAttr(lb.userNote || '')}">` +
        (it.kind === 'done' ? `<input class="bi-note-in bk-link" type="url" inputmode="url" placeholder="${escapeAttr(t('bookedLinkPh'))}" value="${escapeAttr(lb.link || '')}">` : '') + `</div>`;
      const put = (patch) => { const b = loadBooked(); b[it.id] = Object.assign({}, b[it.id], patch); saveBooked(b); };
      el.querySelector('.bk-note').addEventListener('input', (e) => put({ userNote: e.target.value }));
      const li = el.querySelector('.bk-link'); if (li) li.addEventListener('change', (e) => { put({ link: e.target.value.trim() }); renderBooked(); });
      el.querySelector('.bi-check input').addEventListener('change', (e) => { put({ done: e.target.checked }); toast(t('saved')); renderBooked(); });
      return el;
    };
    [['bookedTodoSec', items.filter(i => i.kind !== 'done')], ['bookedDoneSec', items.filter(i => i.kind === 'done')]].forEach(([key, list]) => {
      if (!list.length) return;
      const h = document.createElement('div'); h.className = 'bk-section';
      h.innerHTML = `<h3 class="bk-sec-title">${t(key)} <span class="bk-sec-count">${list.filter(isDone).length}/${list.length}</span></h3>`;
      box.appendChild(h);
      list.slice().sort((a, b) => (isDone(a) - isDone(b)) || (a.deadline || '9').localeCompare(b.deadline || '9')).forEach(i => box.appendChild(card(i)));
    });
    prog();
  }

  // ---------- prep checklist ----------
  const loadCheck = () => safeParse(localStorage.getItem(LS_CHECK)) || { done: {}, custom: {} };
  const saveCheck = (c) => localStorage.setItem(LS_CHECK, JSON.stringify(c));
  function renderPrep() {
    const c = loadCheck(); const body = $('#prepBody'); body.innerHTML = '';
    const groups = (data().prep || []).map(g => ({ id: g.id, title: g.title, items: g.items.slice() }));
    const mine = (c.custom[lang] || []);
    if (mine.length) groups.push({ id: 'mine', title: '⭐ ' + t('prepMine'), items: mine.map((x, i) => ({ id: 'm' + i, x })) });
    groups.forEach(g => {
      const panel = document.createElement('div'); panel.className = 'panel';
      panel.innerHTML = `<h2 dir="auto">${escapeHtml(g.title)}</h2><ul class="check-list">${g.items.map(it => { const key = g.id + '::' + it.id; const done = !!c.done[key]; return `<li class="${done ? 'done' : ''}"><input type="checkbox" data-k="${escapeAttr(key)}" ${done ? 'checked' : ''}><span class="ct" dir="auto">${md(it.x).replace(/^<p[^>]*>|<\/p>$/g, '')}</span></li>`; }).join('')}</ul>`;
      body.appendChild(panel);
    });
    const add = document.createElement('div'); add.className = 'panel';
    add.innerHTML = `<h2>➕ ${t('prepAdd')}</h2><div class="addrow"><input id="newCheck" placeholder="${escapeAttr(t('prepPh'))}"><button class="btn btn-primary btn-sm" id="addCheckBtn">${t('prepAddBtn')}</button></div>`;
    body.appendChild(add);
    $$('.check-list input', body).forEach(inp => inp.onchange = () => { const cc = loadCheck(); cc.done[inp.dataset.k] = inp.checked; saveCheck(cc); inp.closest('li').classList.toggle('done', inp.checked); });
    $('#addCheckBtn').onclick = () => { const v = $('#newCheck').value.trim(); if (!v) return; const cc = loadCheck(); cc.custom[lang] = cc.custom[lang] || []; cc.custom[lang].push(v); saveCheck(cc); renderPrep(); };
    $('#newCheck').addEventListener('keydown', e => { if (e.key === 'Enter') $('#addCheckBtn').click(); });
  }

  // ---------- ❄️ winter plan B (data: <lang>.winter) ----------
  const winterHas = (date) => !!(data().winter && (data().winter.days || []).some(d => d.date === date));
  function renderWinter() {
    const box = $('#winterBody'); if (!box) return;
    const R = data().winter; if (!R) { box.innerHTML = `<div class="panel">${t('loading')}</div>`; return; }
    const days = (R.days || []).map(d => {
      const fixed = (d.fixed || []).map(f => `<span class="rain-fixed" dir="auto">${escapeHtml(f)}</span>`).join('');
      const plan = (d.plan || []).map(p => `<div class="rain-step"><span class="rain-t">${escapeHtml(p.t)}</span><div class="rain-x" dir="auto">${md(p.x)}</div></div>`).join('');
      const ideas = (d.ideas || []).length ? `<div class="rain-sub">${t('rainIdeas')}</div><ul class="rain-ideas">${d.ideas.map(i => `<li dir="auto">${md(i)}</li>`).join('')}</ul>` : '';
      return `<div class="rain-day"><div class="rain-head"><span class="rain-date">${fmtDate(d.date)} · ${escapeHtml(d.dow || '')}</span><span class="rain-title" dir="auto">${escapeHtml(d.title)}</span>${d.risk ? `<span class="rain-risk" dir="auto">${escapeHtml(d.risk)}</span>` : ''}</div>` +
        (fixed ? `<div class="rain-sub">${t('rainFixed')}</div><div class="rain-fixeds">${fixed}</div>` : '') +
        `<div class="rain-sub">${t('rainPlan')}</div><div class="rain-steps">${plan}</div>${ideas}</div>`;
    }).join('');
    const block = (b) => b ? `<div class="panel rain-panel"><h2 dir="auto">${escapeHtml(b.h)}</h2><div class="rain-md" dir="auto">${md(b.body)}</div></div>` : '';
    box.innerHTML = `<h2 class="section-h">${escapeHtml(R.title)}</h2><div class="intro-txt" dir="auto">${md(R.intro)}</div>` +
      (R.forecast ? `<div class="rain-fc" dir="auto">🌡️ ${md(R.forecast)}</div>` : '') +
      `<div class="rain-days">${days}</div>` + block(R.gear) + block(R.tips);
  }

  // ---------- views ----------
  const VIEWS = ['itinerary', 'routes', 'winter', 'overview', 'booked', 'costs', 'map', 'guide', 'food', 'restaurants', 'experiences', 'prep'];
  const RENDER = { routes: renderRoutes, winter: renderWinter, overview: renderOverview, booked: renderBooked, costs: renderCosts, map: renderMap, guide: renderGuide, food: renderFood, restaurants: renderRestaurants, experiences: renderExperiences, prep: renderPrep };
  function showView(v) {
    if (!VIEWS.includes(v)) v = 'itinerary';
    VIEWS.forEach(x => $('#view-' + x).classList.toggle('hidden', x !== v));
    $$('.tab').forEach(tb => { const on = tb.dataset.view === v; tb.classList.toggle('active', on); if (on && tb.scrollIntoView) tb.scrollIntoView({ inline: 'center', block: 'nearest' }); });
    if (RENDER[v]) RENDER[v]();
    window.scrollTo({ top: 0, behavior: 'smooth' }); savePrefs(v);
  }

  // ---------- prefs ----------
  const loadPrefs = () => safeParse(localStorage.getItem(LS_PREFS)) || {};
  function savePrefs(view) { const p = loadPrefs(); if (view) p.view = view; p.day = curDay; localStorage.setItem(LS_PREFS, JSON.stringify(p)); }
  function setPref(k, v) { const p = loadPrefs(); p[k] = v; localStorage.setItem(LS_PREFS, JSON.stringify(p)); }

  // ---------- countdown ----------
  function renderCountdown() {
    const el = $('#countdown'); if (!el) return; const tr = trip(); if (!tr.start) return;
    const today = tbilisiNow().date; const n = daysBetween(today, tr.start);
    if (n > 1) el.innerHTML = t('cdBefore')(n);
    else if (n === 1) el.innerHTML = t('cdTomorrow');
    else if (today <= tr.end) el.innerHTML = t('cdDuring')(daysBetween(tr.start, today) + 1);
    else el.innerHTML = t('cdAfter');
  }

  // ---------- snow / export / import ----------
  function buildSnow(on) {
    const box = $('#snow'); box.innerHTML = ''; if (!on) return;
    for (let i = 0; i < 26; i++) {
      const p = document.createElement('div'); p.className = 'flake';
      const s = 2.5 + Math.random() * 4.5;
      p.style.left = (Math.random() * 100) + '%'; p.style.width = p.style.height = s + 'px';
      p.style.animationDuration = (9 + Math.random() * 12) + 's'; p.style.animationDelay = (-Math.random() * 18) + 's';
      p.style.setProperty('--drift', (Math.random() * 70 - 35) + 'px'); p.style.opacity = (.45 + Math.random() * .5).toFixed(2);
      box.appendChild(p);
    }
  }
  function exportJSON() { const blob = new Blob([JSON.stringify({ lang, state, booked: loadBooked(), check: loadCheck() }, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'tbilisi-2027-' + lang + '.json'; a.click(); URL.revokeObjectURL(a.href); toast(t('backedup')); }
  function importJSON(file) { const r = new FileReader(); r.onload = () => { const d = safeParse(r.result); const st = d && d.state ? d.state : d; if (st && st.days) { state = st; save(); if (d.booked) saveBooked(d.booked); if (d.check) saveCheck(d.check); curDay = 0; renderRail(); renderDay(); toast(t('restored')); } else alert(t('badfile')); }; r.readAsText(file); }

  // ---------- theme: the page follows the real sun over Tbilisi ----------
  const THEME_ICON = { auto: '🌗', day: '☀️', night: '🌙' };
  function sunTheme() { const s = trip().sun || { rise: '08:05', set: '18:20' }; const now = tbilisiNow().time; return (now >= s.rise && now < s.set) ? 'day' : 'night'; }
  function applyTheme() {
    const forced = QS.get('theme'); const pref = (forced === 'day' || forced === 'night') ? forced : (loadPrefs().theme || 'auto');
    const th = pref === 'auto' ? sunTheme() : pref;
    document.documentElement.dataset.theme = th;
    const mc = document.querySelector('meta[name=theme-color]'); if (mc) mc.setAttribute('content', th === 'night' ? '#24101a' : '#bfd5e2');
    const b = $('#themeToggle'); if (b) { b.textContent = THEME_ICON[pref]; b.title = t('theme' + pref[0].toUpperCase() + pref.slice(1)); }
    lightWindows(th);
  }
  function cycleTheme() { const order = ['auto', 'day', 'night']; const cur = loadPrefs().theme || 'auto'; const nx = order[(order.indexOf(cur) + 1) % 3]; setPref('theme', nx); applyTheme(); toast(THEME_ICON[nx] + ' ' + t('theme' + nx[0].toUpperCase() + nx.slice(1))); }

  // ---------- hero scene: build the street (seeded so it never changes) ----------
  const SVGNS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs) => { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
  function buildHero() {
    const stars = $('#hsStars'); if (!stars || stars.childNodes.length) return;
    let r = rng(1958);
    for (let i = 0; i < 70; i++) stars.appendChild(svgEl('circle', { cx: (r() * 1200).toFixed(1), cy: (8 + r() * 330).toFixed(1), r: (0.5 + r() * 1.1).toFixed(2), class: 'hs-star' + (r() < .3 ? ' tw' : ''), style: 'animation-delay:' + (r() * 3.6).toFixed(1) + 's' }));
    // two rows of houses: carved balconies, snow on the roofs, windows that light up at dusk
    const row = (g, x0, x1, base, hMin, hMax, wMin, wMax, back) => {
      let x = x0; const tones = ['a', 'b', 'c', 'd', 'e'];
      while (x < x1) {
        const w = wMin + r() * (wMax - wMin), h = hMin + r() * (hMax - hMin), y0 = base(x) - h, tone = tones[Math.floor(r() * 5)];
        const grp = svgEl('g', {});
        grp.appendChild(svgEl('rect', { x: x.toFixed(1), y: y0.toFixed(1), width: (w + .6).toFixed(1), height: (h + 110).toFixed(1), class: 'hs-house ' + tone }));
        const pitched = r() < .62;
        if (pitched) {
          const ph = 7 + r() * 8;
          grp.appendChild(svgEl('path', { d: `M${(x - 2).toFixed(1)},${y0.toFixed(1)} ${(x + w / 2).toFixed(1)},${(y0 - ph).toFixed(1)} ${(x + w + 2).toFixed(1)},${y0.toFixed(1)}Z`, class: 'hs-rf' }));
          grp.appendChild(svgEl('path', { d: `M${(x - 1).toFixed(1)},${(y0 - .6).toFixed(1)} ${(x + w / 2).toFixed(1)},${(y0 - ph - .4).toFixed(1)} ${(x + w + 1).toFixed(1)},${(y0 - .6).toFixed(1)}`, class: 'hs-rs' }));
        } else {
          grp.appendChild(svgEl('rect', { x: (x - 1).toFixed(1), y: (y0 - 3).toFixed(1), width: (w + 2.6).toFixed(1), height: 3.6, class: 'hs-rf' }));
          grp.appendChild(svgEl('path', { d: `M${x.toFixed(1)},${(y0 - 3.6).toFixed(1)}H${(x + w).toFixed(1)}`, class: 'hs-rs' }));
        }
        const cols = Math.max(2, Math.floor(w / 11)), rows = Math.max(1, Math.floor(h / 16)), gx = w / (cols + .4);
        const balcRow = (!back && rows >= 2 && r() < .7) ? 1 + Math.floor(r() * (rows - 1)) : -1;
        for (let ry = 0; ry < rows; ry++) for (let cx = 0; cx < cols; cx++) {
          const wx = x + gx * (cx + .45), wy = y0 + 6 + ry * 15;
          grp.appendChild(svgEl('rect', { x: wx.toFixed(1), y: wy.toFixed(1), width: back ? 3.4 : 4.4, height: back ? 5.4 : 7.4, rx: .6, class: 'hs-w', 'data-k': r().toFixed(3) }));
        }
        if (balcRow >= 0) {
          const by = y0 + 6 + balcRow * 15 + 8.6;
          grp.appendChild(svgEl('path', { d: `M${(x + 1.5).toFixed(1)},${(by + 1.4).toFixed(1)}H${(x + w - 1.5).toFixed(1)}`, class: 'hs-balc rail' }));
          grp.appendChild(svgEl('path', { d: `M${(x + 1).toFixed(1)},${(by - .4).toFixed(1)}H${(x + w - 1).toFixed(1)}M${(x + 1).toFixed(1)},${(by + 3.2).toFixed(1)}H${(x + w - 1).toFixed(1)}`, class: 'hs-balc' }));
        }
        g.appendChild(grp);
        x += w + (r() < .16 ? 3 + r() * 6 : 0);
      }
    };
    const back = $('#hsHousesBack'); back.setAttribute('class', 'hs-back');
    row(back, 392, 1010, (x) => 476 + 5 * Math.sin(x / 70), 26, 50, 28, 44, true);
    row($('#hsHouses'), 96, 1200, (x) => 512 + 6 * Math.sin(x / 90), 34, 66, 34, 58, false);
    // reflections of the lit windows in the Mtkvari
    const refl = $('#hsRefl'); for (let i = 0; i < 26; i++) { const x = 420 + r() * 760; refl.appendChild(svgEl('rect', { x: x.toFixed(1), y: (573 + r() * 22).toFixed(1), width: (5 + r() * 16).toFixed(1), height: 1.3, rx: .6, class: 'hs-refl', opacity: (.25 + r() * .5).toFixed(2) })); }
    // the brick domes of the sulphur baths + their steam
    const domes = $('#hsDomes'), steam = $('#hsSteam');
    [[488, 15], [526, 21], [574, 27], [624, 22], [672, 29], [719, 20], [752, 14]].forEach(([cx, rad], i) => {
      const ry = rad * .84;
      domes.appendChild(svgEl('path', { d: `M${cx - rad},534A${rad},${ry} 0 0 1 ${cx + rad},534Z`, class: 'hs-brick' }));
      domes.appendChild(svgEl('path', { d: `M${cx - rad * .72},534A${rad * .72},${ry * .74} 0 0 1 ${cx + rad * .72},534M${cx - rad * .4},534A${rad * .4},${ry * .46} 0 0 1 ${cx + rad * .4},534`, class: 'hs-course' }));
      domes.appendChild(svgEl('path', { d: `M${cx - rad * .82},${534 - ry * .56}A${rad},${ry} 0 0 1 ${cx + rad * .82},${534 - ry * .56}`, class: 'hs-rs', 'stroke-width': 1.6 }));
      domes.appendChild(svgEl('rect', { x: cx - 2.5, y: 534 - ry - 5, width: 5, height: 6, rx: 1, class: 'hs-brickd' }));
      if (i % 2 === 0 || i === 3) {
        const ty = 534 - ry - 6;
        steam.appendChild(svgEl('path', { d: `M${cx},${ty}c-7,-12 8,-20 0,-34c-8,-14 7,-22 0,-36`, class: 'hs-steam', style: `animation-delay:${(i * 1.3).toFixed(1)}s;transform-origin:${cx}px ${ty}px` }));
      }
    });
  }
  function lightWindows(th) {
    const ratio = th === 'night' ? .74 : .1;
    $$('.hs-w').forEach(w => w.classList.toggle('off', parseFloat(w.dataset.k) > ratio));
  }

  // ---------- i18n apply ----------
  function applyI18n() {
    document.documentElement.lang = lang; document.documentElement.dir = T[lang].dir; document.title = T[lang]._title;
    $$('[data-i18n]').forEach(el => { const k = el.getAttribute('data-i18n'); const v = t(k); if (v != null && typeof v === 'string') el.textContent = v; });
    $('#langToggle').textContent = t('langToggle');
  }
  function switchLang() {
    if (state) save();
    lang = lang === 'he' ? 'es' : 'he'; localStorage.setItem(LS_LANG, lang);
    applyI18n(); initState();
    curDay = Math.min(curDay, state.days.length - 1); if (curDay < 0) curDay = 0;
    if (_map) { _map.remove(); _map = null; _dayLayers = []; _layerCtl = null; _spotLayers = []; }
    renderCountdown(); renderRail(); renderDay(); renderLangWarn(); applyTheme();
    const cur = VIEWS.find(v => !$('#view-' + v).classList.contains('hidden')) || 'itinerary';
    showView(cur);
  }

  // ---------- weather (Open-Meteo, no key): live forecast inside 15 days, otherwise the February normal ----------
  async function fillWeather(d) {
    const el = document.getElementById('dhWeather'); if (!el) return;
    const paint = (w) => {
      if (!w) { el.textContent = ''; el.className = 'dh-weather'; el.style.display = 'none'; return; }
      el.style.display = ''; el.className = 'dh-weather wx-' + (w.risk || 'ok');
      el.innerHTML = `${w.icon} ${Math.round(w.tmax)}°/${Math.round(w.tmin)}°` + (w.rain != null ? ` · ☔${w.rain}%` : '') + ` <span class="wx-src">${w.normal ? t('wxNormal') : t('wxForecast')}</span>`;
    };
    const nrm = trip().wxNormal;
    const normal = nrm ? { tmax: nrm.tmax, tmin: nrm.tmin, rain: nrm.rain, icon: '⛅', risk: 'ok', normal: true } : null;
    const daysUntil = daysBetween(tbilisiNow().date, d.date);
    if (daysUntil < 0 || daysUntil > 15) { paint(normal); return; }
    const ll = trip().center || [41.6938, 44.8015];
    const cache = safeParse(localStorage.getItem(LS_WX)) || {};
    const hit = cache[d.date];
    if (hit && Date.now() - hit.ts < 3 * 3600e3) { paint(hit.w); return; }
    paint(normal);
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${ll[0]}&longitude=${ll[1]}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,snowfall_sum,wind_speed_10m_max&timezone=${encodeURIComponent(TZ())}&start_date=${d.date}&end_date=${d.date}`;
      const j = await (await fetch(url)).json(); const dd = j.daily;
      if (!dd || !dd.temperature_2m_max || dd.temperature_2m_max[0] == null) return;
      const tmax = dd.temperature_2m_max[0], tmin = dd.temperature_2m_min[0];
      const rain = dd.precipitation_probability_max ? (dd.precipitation_probability_max[0] || 0) : 0;
      const snow = dd.snowfall_sum ? (dd.snowfall_sum[0] || 0) : 0, wind = dd.wind_speed_10m_max ? dd.wind_speed_10m_max[0] : 0;
      let risk = 'ok', icon = '☀️';
      if (snow >= 1) { icon = '🌨️'; risk = snow >= 5 ? 'bad' : 'warn'; }
      else if (rain >= 60 || wind >= 45) { risk = 'bad'; icon = '🌧️'; }
      else if (rain >= 35) { risk = 'warn'; icon = '🌥️'; }
      else if (rain >= 15) icon = '⛅';
      if (tmax <= 1 && risk === 'ok') { risk = 'warn'; icon = '🥶'; }
      const w = { tmax, tmin, rain, risk, icon, normal: false };
      cache[d.date] = { ts: Date.now(), w }; localStorage.setItem(LS_WX, JSON.stringify(cache));
      if (state.days[curDay] && state.days[curDay].date === d.date) paint(w);
    } catch (e) { /* offline → the normal stays */ }
  }

  // ---------- boot ----------
  function bind() {
    $('#tabs').addEventListener('click', e => { const tb = e.target.closest('.tab'); if (tb) showView(tb.dataset.view); });
    $('#langToggle').onclick = switchLang;
    $('#themeToggle').onclick = cycleTheme;
    $('#addEventBtn').onclick = () => openModal(curDay, null);
    $('#modalSave').onclick = saveModal; $('#modalCancel').onclick = closeModal;
    $('#modalDelete').onclick = () => { if (editing.id && confirm(t('confirmDel')(''))) { deleteEvent(editing.day, editing.id); closeModal(); } };
    $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
    $('#resetBtn').onclick = () => { if (confirm(t('confirmReset'))) { localStorage.removeItem(tripKey(lang)); initState(); curDay = 0; renderRail(); renderDay(); toast(t('resetDone')); } };
    $('#exportBtn').onclick = exportJSON; $('#importBtn').onclick = () => $('#importFile').click();
    $('#importFile').onchange = e => { if (e.target.files[0]) importJSON(e.target.files[0]); };
    $('#printDayBtn').onclick = () => window.print();
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
    $('#langWarnX').onclick = () => { localStorage.setItem(LS_LANGWARN, '1'); $('#langWarn').hidden = true; };
    let snowOn = loadPrefs().snow !== false; buildSnow(snowOn);
    $('#snowBtn').onclick = () => { snowOn = !snowOn; buildSnow(snowOn); setPref('snow', snowOn); };
    setInterval(() => { applyTheme(); renderCountdown(); }, 5 * 60e3);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { applyTheme(); renderCountdown(); if (!$('#view-itinerary').classList.contains('hidden')) { renderRail(); renderDay(); } } });
  }
  function boot() {
    buildHero(); applyI18n(); initState();
    const prefs = loadPrefs(); const ti = todayIdx();
    curDay = ti >= 0 ? ti : Math.min(prefs.day || 0, state.days.length - 1); if (curDay < 0) curDay = 0;
    if (QS.get('day')) curDay = Math.max(0, Math.min(state.days.length - 1, parseInt(QS.get('day'), 10) - 1 || 0));
    bind(); applyTheme(); renderCountdown(); renderRail(); renderDay(); renderLangWarn();
    if (QS.get('route')) openRoute(QS.get('route'));
    else if (QS.get('view')) showView(QS.get('view'));
    else if (prefs.view && prefs.view !== 'itinerary' && ti < 0) showView(prefs.view);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
