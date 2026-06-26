// Тестовые данные (ручной ввод) — раздел 6.3 PRD
const PERIOD_LABELS = {
  "h1-2026": "Янв–Июн 2026",
  "q1-2026": "I квартал 2026",
  "q2-2026": "II квартал 2026",
  "y-2025": "Весь 2025 год"
};

const DYNAMICS_DATA = {
  labels: ["Янв", "Фев", "Мар", "Апр", "Май", "Июн"],
  incidents2026: [6, 7, 8, 6, 9, 6],
  incidents2025: [5, 6, 7, 7, 8, 7],
  crossings2026: [2, 3, 2, 3, 4, 2]
};

const REGIONS_DATA = [
  { name: "Карагандинская", count: 11, delta: 12, up: true },
  { name: "Туркестанская", count: 9, delta: 4, up: true },
  { name: "Атырауская", count: 7, delta: -6, up: false },
  { name: "Павлодарская", count: 6, delta: 2, up: true },
  { name: "Акмолинская", count: 5, delta: -3, up: false },
  { name: "Прочие", count: 4, delta: 0, up: false }
];

const REASONS_DATA = [
  { name: "Нарушение ПДД водителями", color: "red", percent: 38 },
  { name: "Человеческий фактор (персонал)", color: "amber", percent: 24 },
  { name: "Неисправность подвижного состава", color: "blue", percent: 18 },
  { name: "Износ инфраструктуры / пути", color: "purple", percent: 12 },
  { name: "Несанкционированное проникновение", color: "green", percent: 5 },
  { name: "Прочее / погодные условия", color: "grey", percent: 3 }
];

const TYPES_DATA = [
  { name: "ДТП на переездах", color: "#E84040", count: 16, percent: 38 },
  { name: "Наезды на людей", color: "#F5A623", count: 12, percent: 29 },
  { name: "Сход с рельсов", color: "#2E86DE", count: 8, percent: 19 },
  { name: "Столкновение составов", color: "#8E44AD", count: 3, percent: 7 },
  { name: "Прочее", color: "#8A99A8", count: 3, percent: 7 }
];

const INCIDENTS_DATA = [
  { date: "03.01.2026", place: "Перегон Шу–Бурное", region: "Туркестанская", type: "ДТП на переезде", badge: "red", dead: 1, injured: 2, reason: "Нарушение ПДД водителем", status: "Завершено", statusColor: "green" },
  { date: "07.01.2026", place: "ст. Аркалык", region: "Костанайская", type: "Прочие технические", badge: "blue", dead: "—", injured: "—", reason: "Сбой автоматики переезда", status: "Завершено", statusColor: "green" },
  { date: "11.01.2026", place: "ст. Шу", region: "Жамбылская", type: "Наезд на человека", badge: "red", dead: 1, injured: "—", reason: "Нарушение правил перехода путей", status: "Завершено", statusColor: "green" },
  { date: "19.01.2026", place: "Перегон Аксу–Ермак", region: "Павлодарская", type: "Сход вагонов", badge: "amber", dead: "—", injured: "—", reason: "Износ ходовых частей", status: "Расследование", statusColor: "amber" },
  { date: "02.02.2026", place: "ст. Қарағанды-Сортировочная", region: "Карагандинская", type: "Сход локомотива", badge: "blue", dead: "—", injured: 1, reason: "Техническая неисправность", status: "Завершено", statusColor: "green" },
  { date: "14.02.2026", place: "Переезд км 1452", region: "Атырауская", type: "ДТП на переезде", badge: "red", dead: 2, injured: 1, reason: "Нарушение ПДД водителем", status: "Завершено", statusColor: "green" },
  { date: "27.02.2026", place: "Перегон Қызылорда–Жосалы", region: "Кызылординская", type: "ДТП на переезде (лёгкое)", badge: "amber", dead: "—", injured: 1, reason: "Игнорирование сигнализации", status: "Расследование", statusColor: "amber" },
  { date: "06.03.2026", place: "ст. Атбасар", region: "Акмолинская", type: "Наезд на человека", badge: "red", dead: 1, injured: "—", reason: "Несанкционированный переход", status: "Завершено", statusColor: "green" },
  { date: "21.03.2026", place: "Перегон Балхаш–Сараньский", region: "Карагандинская", type: "Сход вагонов", badge: "amber", dead: "—", injured: "—", reason: "Износ пути", status: "Завершено", statusColor: "green" },
  { date: "04.04.2026", place: "Переезд км 980", region: "Туркестанская", type: "ДТП на переезде", badge: "red", dead: 1, injured: 3, reason: "Нарушение ПДД водителем", status: "Расследование", statusColor: "amber" },
  { date: "17.04.2026", place: "ст. Экибастуз", region: "Павлодарская", type: "Прочие технические", badge: "blue", dead: "—", injured: "—", reason: "Неисправность подвижного состава", status: "Завершено", statusColor: "green" },
  { date: "09.05.2026", place: "Перегон Мақат–Доссор", region: "Атырауская", type: "Наезд на человека", badge: "red", dead: 1, injured: 1, reason: "Нарушение правил перехода путей", status: "Завершено", statusColor: "green" },
  { date: "23.05.2026", place: "Переезд км 215", region: "Прочие", type: "ДТП на переезде", badge: "red", dead: "—", injured: 2, reason: "Погодные условия", status: "Расследование", statusColor: "amber" },
  { date: "02.06.2026", place: "ст. Жезказган", region: "Карагандинская", type: "Сход локомотива", badge: "blue", dead: "—", injured: "—", reason: "Техническая неисправность", status: "Завершено", statusColor: "green" },
  { date: "15.06.2026", place: "Перегон Шиели–Жулек", region: "Кызылординская", type: "ДТП на переезде (лёгкое)", badge: "amber", dead: "—", injured: 1, reason: "Нарушение ПДД водителем", status: "Расследование", statusColor: "amber" }
];
