// ============================================================
//  SPX Airport Guide — Data Module
//  All airport nodes, graph edges, translations, services
// ============================================================

const AIRPORT_NODES = [
  { id:'entrance',   name:'Main Entrance',             category:'entrance',  floor:0, lat:30.10940, lng:30.89400, icon:'🚪', color:'#c9a84c' },
  { id:'checkin_a',  name:'Check-in Zone A',           category:'checkin',   floor:0, lat:30.10960, lng:30.89420, icon:'🛄', color:'#1a6eff' },
  { id:'checkin_b',  name:'Check-in Zone B',           category:'checkin',   floor:0, lat:30.10980, lng:30.89440, icon:'🛄', color:'#1a6eff' },
  { id:'security',   name:'Security Checkpoint',       category:'security',  floor:1, lat:30.11000, lng:30.89460, icon:'🔒', color:'#00c8ff' },
  { id:'immigration',name:'Immigration / Passport Control', category:'security', floor:1, lat:30.11020, lng:30.89480, icon:'🛂', color:'#00c8ff' },
  { id:'gate_a1',    name:'Gate A1',                   category:'gate',      floor:2, lat:30.11050, lng:30.89500, icon:'✈',  color:'#1a6eff' },
  { id:'gate_a2',    name:'Gate A2',                   category:'gate',      floor:2, lat:30.11070, lng:30.89520, icon:'✈',  color:'#1a6eff' },
  { id:'gate_a3',    name:'Gate A3',                   category:'gate',      floor:2, lat:30.11090, lng:30.89540, icon:'✈',  color:'#1a6eff' },
  { id:'gate_b1',    name:'Gate B1',                   category:'gate',      floor:2, lat:30.11110, lng:30.89560, icon:'✈',  color:'#1a6eff' },
  { id:'gate_b2',    name:'Gate B2',                   category:'gate',      floor:2, lat:30.11130, lng:30.89580, icon:'✈',  color:'#1a6eff' },
  { id:'gate_b3',    name:'Gate B3',                   category:'gate',      floor:2, lat:30.11150, lng:30.89600, icon:'✈',  color:'#1a6eff' },
  { id:'gate_c1',    name:'Gate C1',                   category:'gate',      floor:2, lat:30.11080, lng:30.89620, icon:'✈',  color:'#1a6eff' },
  { id:'gate_c2',    name:'Gate C2',                   category:'gate',      floor:2, lat:30.11100, lng:30.89640, icon:'✈',  color:'#1a6eff' },
  { id:'rest_nile',  name:'Nile View Restaurant',      category:'restaurant',floor:1, lat:30.10970, lng:30.89480, icon:'🍽️', color:'#ff9100' },
  { id:'rest_pharaoh',name:'Pharaoh\'s Grill',         category:'restaurant',floor:1, lat:30.10990, lng:30.89500, icon:'🍖', color:'#ff9100' },
  { id:'cafe_oasis', name:'Oasis Café',                category:'cafe',      floor:0, lat:30.10950, lng:30.89430, icon:'☕', color:'#ff9100' },
  { id:'cafe_sphinx',name:'Sphinx Espresso',           category:'cafe',      floor:1, lat:30.11010, lng:30.89450, icon:'☕', color:'#ff9100' },
  { id:'shop_egypt', name:'Egypt Gifts & Souvenirs',   category:'shop',      floor:1, lat:30.11030, lng:30.89470, icon:'🎁', color:'#c9a84c' },
  { id:'dutyfree',   name:'Duty Free World',           category:'dutyfree',  floor:1, lat:30.11050, lng:30.89430, icon:'🛍️', color:'#c9a84c' },
  { id:'atm_1',      name:'ATM — Entrance',            category:'atm',       floor:0, lat:30.10940, lng:30.89410, icon:'🏧', color:'#00e676' },
  { id:'atm_2',      name:'ATM — Departures',          category:'atm',       floor:1, lat:30.10980, lng:30.89460, icon:'🏧', color:'#00e676' },
  { id:'atm_3',      name:'ATM — Gate Area',           category:'atm',       floor:2, lat:30.11080, lng:30.89550, icon:'🏧', color:'#00e676' },
  { id:'lounge',     name:'Sphinx Executive Lounge',   category:'lounge',    floor:2, lat:30.11120, lng:30.89570, icon:'🛋️', color:'#aa88ff' },
  { id:'prayer',     name:'Prayer Room',               category:'prayer',    floor:1, lat:30.10960, lng:30.89490, icon:'🕌', color:'#60d060' },
  { id:'restroom_0', name:'Restrooms — Ground Floor',  category:'restroom',  floor:0, lat:30.10950, lng:30.89420, icon:'🚻', color:'#00c8ff' },
  { id:'restroom_1', name:'Restrooms — Departures',    category:'restroom',  floor:1, lat:30.11000, lng:30.89440, icon:'🚻', color:'#00c8ff' },
  { id:'restroom_2', name:'Restrooms — Gate Area',     category:'restroom',  floor:2, lat:30.11090, lng:30.89530, icon:'🚻', color:'#00c8ff' },
  { id:'info',       name:'Information Desk',          category:'info',      floor:0, lat:30.10940, lng:30.89430, icon:'ℹ️', color:'#1a6eff' },
  { id:'medical',    name:'Medical Centre',            category:'medical',   floor:0, lat:30.10930, lng:30.89410, icon:'🏥', color:'#ff1744' },
  { id:'pharmacy',   name:'Airport Pharmacy',          category:'medical',   floor:1, lat:30.10970, lng:30.89450, icon:'💊', color:'#ff1744' },
  { id:'baggage',    name:'Baggage Reclaim',           category:'baggage',   floor:0, lat:30.10920, lng:30.89400, icon:'🧳', color:'#c9a84c' },
  { id:'taxi',       name:'Taxi & Transport',          category:'transport', floor:0, lat:30.10900, lng:30.89380, icon:'🚕', color:'#ff9100' },
  { id:'exchange',   name:'Currency Exchange',         category:'exchange',  floor:0, lat:30.10930, lng:30.89420, icon:'💱', color:'#00e676' },
  { id:'wifi',       name:'Free WiFi Zone',            category:'info',      floor:1, lat:30.11010, lng:30.89470, icon:'📶', color:'#1a6eff' },
  { id:'shop_books', name:'Sky Books & Press',         category:'shop',      floor:1, lat:30.11030, lng:30.89480, icon:'📚', color:'#c9a84c' },
  { id:'kids_area',  name:"Children's Play Area",      category:'service',   floor:1, lat:30.11020, lng:30.89490, icon:'🎠', color:'#ff9100' },
];

const CAT_COLORS = {
  gate:'#1a6eff', restaurant:'#ff9100', cafe:'#ff9100', shop:'#c9a84c',
  dutyfree:'#c9a84c', atm:'#00e676', lounge:'#aa88ff', prayer:'#60d060',
  restroom:'#00c8ff', security:'#00c8ff', medical:'#ff1744', baggage:'#c9a84c',
  transport:'#ff9100', exchange:'#00e676', info:'#1a6eff', entrance:'#c9a84c',
  checkin:'#1a6eff', service:'#ff9100'
};

const CAT_LABELS = {
  gate:'Gate', restaurant:'Restaurant', cafe:'Café', shop:'Shop',
  dutyfree:'Duty Free', atm:'ATM', lounge:'Lounge', prayer:'Prayer Room',
  restroom:'Restroom', security:'Security', medical:'Medical', baggage:'Baggage',
  transport:'Transport', exchange:'Exchange', info:'Information',
  entrance:'Entrance', checkin:'Check-in', service:'Service'
};

const FLOOR_NAMES = ['Ground Floor', 'Departures (Floor 1)', 'Gate Area (Floor 2)'];

const DIR_CATEGORIES = [
  'All','Gates','Restaurants','Cafes','Shops','Duty Free',
  'ATMs','Lounges','Prayer','Restrooms','Medical','Security',
  'Baggage','Transport','Exchange','Info'
];

// ---- Graph for Dijkstra ----
const GRAPH = {};

function buildGraph() {
  AIRPORT_NODES.forEach(n => GRAPH[n.id] = {});
  const edges = [
    ['entrance','checkin_a',2],   ['entrance','checkin_b',3],
    ['entrance','info',1],        ['entrance','atm_1',1],
    ['entrance','medical',1],     ['entrance','baggage',2],
    ['entrance','taxi',3],        ['entrance','exchange',1],
    ['entrance','restroom_0',1],  ['entrance','cafe_oasis',1],
    ['checkin_a','security',3],   ['checkin_b','security',3],
    ['security','immigration',2], ['security','prayer',2],
    ['security','dutyfree',3],    ['security','rest_nile',3],
    ['security','rest_pharaoh',4],['security','cafe_sphinx',2],
    ['security','shop_egypt',3],  ['security','atm_2',2],
    ['security','restroom_1',2],  ['security','pharmacy',2],
    ['security','wifi',1],        ['security','shop_books',3],
    ['security','kids_area',3],   ['security','lounge',6],
    ['immigration','gate_a1',4],  ['immigration','gate_a2',5],
    ['immigration','gate_a3',6],  ['immigration','gate_b1',5],
    ['immigration','gate_b2',6],  ['immigration','gate_b3',7],
    ['immigration','gate_c1',5],  ['immigration','gate_c2',6],
    ['immigration','atm_3',3],    ['immigration','restroom_2',3],
    ['immigration','lounge',4],
    ['gate_a1','gate_a2',1],      ['gate_a2','gate_a3',1],
    ['gate_b1','gate_b2',1],      ['gate_b2','gate_b3',1],
    ['gate_c1','gate_c2',1],
  ];
  edges.forEach(([a, b, w]) => { GRAPH[a][b] = w; GRAPH[b][a] = w; });
}
buildGraph();

// ---- Dijkstra ----
function dijkstra(start, end) {
  const dist = {}, prev = {}, visited = new Set();
  AIRPORT_NODES.forEach(n => dist[n.id] = Infinity);
  dist[start] = 0;
  const pq = [{ id: start, d: 0 }];
  while (pq.length) {
    pq.sort((a, b) => a.d - b.d);
    const { id } = pq.shift();
    if (visited.has(id)) continue;
    visited.add(id);
    if (id === end) break;
    Object.entries(GRAPH[id] || {}).forEach(([nb, w]) => {
      const nd = dist[id] + w;
      if (nd < dist[nb]) { dist[nb] = nd; prev[nb] = id; pq.push({ id: nb, d: nd }); }
    });
  }
  const path = []; let cur = end;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return { path, dist: dist[end] };
}

// ---- Translations ----
const TRANSLATIONS = {
  en: {
    nav_home:'Home', nav_directory:'Directory', nav_map:'Map',
    nav_navigate:'Navigate', nav_assistant:'AI Guide', nav_services:'Services',
    hero_badge:'Smart Airport Navigation Platform',
    hero_title_pre:'Welcome to ', hero_title_post:'International Airport',
    hero_sub:'Your intelligent guide to SPX — navigate terminals, find gates, discover dining, and explore every corner of your airport experience.',
    btn_navigate:'Navigate Airport', btn_map:'Airport Map', btn_qr:'Scan QR', btn_ai:'AI Guide',
    toggle_spx:'SPX Images', toggle_global:'Global Airports',
  },
  ar: {
    nav_home:'الرئيسية', nav_directory:'الدليل', nav_map:'الخريطة',
    nav_navigate:'التنقل', nav_assistant:'المساعد', nav_services:'الخدمات',
    hero_badge:'منصة الملاحة الذكية للمطار',
    hero_title_pre:'مرحباً بكم في ', hero_title_post:'مطار أبو الهول الدولي',
    hero_sub:'دليلك الذكي في مطار SPX — تنقل بين الصالات، اعثر على البوابات، اكتشف المطاعم.',
    btn_navigate:'التنقل في المطار', btn_map:'خريطة المطار', btn_qr:'مسح QR', btn_ai:'المساعد',
    toggle_spx:'صور SPX', toggle_global:'مطارات عالمية',
  },
  ru: {
    nav_home:'Главная', nav_directory:'Справочник', nav_map:'Карта',
    nav_navigate:'Навигация', nav_assistant:'ИИ-гид', nav_services:'Сервисы',
    hero_badge:'Умная навигация по аэропорту',
    hero_title_pre:'Добро пожаловать в ', hero_title_post:'Международный аэропорт Сфинкс',
    hero_sub:'Ваш интеллектуальный гид по SPX — навигация по терминалам, поиск выходов, рестораны.',
    btn_navigate:'Навигация', btn_map:'Карта аэропорта', btn_qr:'Сканировать QR', btn_ai:'ИИ-помощник',
    toggle_spx:'Фото SPX', toggle_global:'Мировые аэропорты',
  },
  zh: {
    nav_home:'首页', nav_directory:'目录', nav_map:'地图',
    nav_navigate:'导航', nav_assistant:'AI向导', nav_services:'服务',
    hero_badge:'智慧机场导航平台',
    hero_title_pre:'欢迎来到', hero_title_post:'狮身人面像国际机场',
    hero_sub:'您的SPX智能向导 — 终端导航、登机口查找、餐饮发现，探索机场每个角落。',
    btn_navigate:'机场导航', btn_map:'机场地图', btn_qr:'扫描二维码', btn_ai:'AI向导',
    toggle_spx:'SPX图片', toggle_global:'全球机场',
  }
};

// ---- Services ----
const SERVICES_DATA = [
  { icon:'🛋️', title:'Sphinx Executive Lounge', desc:'Premium lounge with panoramic views, buffet dining, showers and business facilities. Complimentary for Business class passengers.',
    info:[{i:'fas fa-clock',t:'24 hours'},{i:'fas fa-map-marker-alt',t:'Gate Area, Floor 2'}] },
  { icon:'💆', title:'Spa & Wellness', desc:'Relaxation services including massage, manicure and beauty treatments to rejuvenate before your flight.',
    info:[{i:'fas fa-clock',t:'06:00 – 22:00'},{i:'fas fa-map-marker-alt',t:'Departures, Floor 1'}] },
  { icon:'🏧', title:'ATMs & Banking', desc:'Multiple ATMs accept all international cards. Currency exchange available at 3 locations throughout the terminal.',
    info:[{i:'fas fa-clock',t:'24 hours'},{i:'fas fa-map-marker-alt',t:'Entrance, Departures, Gate Area'}] },
  { icon:'💊', title:'Medical Centre', desc:'Fully equipped medical centre with qualified doctors and nurses. Emergency services and airport pharmacy available 24/7.',
    info:[{i:'fas fa-clock',t:'24 hours'},{i:'fas fa-map-marker-alt',t:'Ground Floor'}] },
  { icon:'🕌', title:'Prayer Rooms', desc:'Separate prayer facilities for men and women, with Qibla direction, prayer mats and ablution areas.',
    info:[{i:'fas fa-clock',t:'Always Open'},{i:'fas fa-map-marker-alt',t:'Departures Hall, Floor 1'}] },
  { icon:'🧳', title:'Baggage Services', desc:'Baggage wrapping, storage, lost & found and delivery services. Trolleys available throughout the terminal.',
    info:[{i:'fas fa-clock',t:'24 hours'},{i:'fas fa-map-marker-alt',t:'Ground Floor & Arrivals'}] },
  { icon:'📶', title:'Free High-Speed WiFi', desc:"Complimentary high-speed internet throughout the entire terminal. Connect to 'SPX-Free-WiFi' — no password required.",
    info:[{i:'fas fa-wifi',t:'SPX-Free-WiFi'},{i:'fas fa-map-marker-alt',t:'Entire Terminal'}] },
  { icon:'🚿', title:'Showers & Changing Rooms', desc:'Premium shower facilities near the lounge. Fresh towels and toiletries provided. Advance booking recommended.',
    info:[{i:'fas fa-clock',t:'06:00 – 23:00'},{i:'fas fa-map-marker-alt',t:'Near Lounge, Floor 2'}] },
  { icon:'♿', title:'Accessibility Services', desc:'Wheelchair assistance, accessible routes, hearing loops and visual guides throughout the terminal. Contact our team at any info desk.',
    info:[{i:'fas fa-phone',t:'+20 2 3576 0001'},{i:'fas fa-map-marker-alt',t:'All Floors'}] },
  { icon:'🚕', title:'Transport & Transfers', desc:'Official airport taxis, buses, and private transfers available 24/7. Hotel shuttle coordination at the transport desk.',
    info:[{i:'fas fa-clock',t:'24 hours'},{i:'fas fa-map-marker-alt',t:'Ground Floor Exit'}] },
  { icon:'🅿️', title:'Car Parking', desc:'Short and long-term covered and open-air parking. VIP valet parking available at the main entrance.',
    info:[{i:'fas fa-clock',t:'24 hours'},{i:'fas fa-map-marker-alt',t:'Airport Perimeter'}] },
  { icon:'👶', title:'Family & Baby Care', desc:'Dedicated baby care rooms, play areas and family rest zones for a comfortable family travel experience.',
    info:[{i:'fas fa-clock',t:'24 hours'},{i:'fas fa-map-marker-alt',t:'Departures, Floor 1'}] },
];
