// ============================================================
//  SPX Airport Guide — UI Module
// ============================================================

// ---- Hero Slider ----
const SPX_SLIDES = [
  { colors: ['#1a1a4a','#0d2050','#1a3060'], label: 'SPX Terminal — Sphinx International Airport' },
  { colors: ['#2a1a0a','#4a2a0a','#5a3000'], label: 'SPX Check-in Hall' },
  { colors: ['#0a1a3a','#0a3060','#0a2a50'], label: 'SPX Departures Lounge' },
  { colors: ['#1a0a3a','#2a0a5a','#1a1050'], label: 'SPX Gate Concourse' },
  { colors: ['#0a2a1a','#0a4a2a','#0a3a20'], label: 'SPX Arrivals Hall' },
];

const GLOBAL_SLIDES = [
  { colors: ['#0a0a2a','#1a1a4a','#0a1a3a'], label: 'Dubai International Airport — DXB' },
  { colors: ['#1a0a0a','#3a1a0a','#2a1000'], label: 'Hamad International Airport — DOH' },
  { colors: ['#001020','#002040','#001030'], label: 'Singapore Changi Airport — SIN' },
  { colors: ['#100020','#200040','#100030'], label: 'Amsterdam Schiphol Airport — AMS' },
  { colors: ['#001010','#003020','#002010'], label: 'Incheon International Airport — ICN' },
];

let currentMode = 'spx';
let currentSlide = 0;
let slideInterval = null;

function initHero() {
  const slider = document.getElementById('hero-slider');
  const dots   = document.getElementById('hero-dots');
  const slides = currentMode === 'spx' ? SPX_SLIDES : GLOBAL_SLIDES;

  slider.innerHTML = '';
  dots.innerHTML   = '';

  slides.forEach((s, i) => {
    const el = document.createElement('div');
    el.className = 'hero-slide' + (i === 0 ? ' active' : '');
    el.style.background = `linear-gradient(135deg, ${s.colors[0]} 0%, ${s.colors[1]} 50%, ${s.colors[2]} 100%)`;

    // Decorative rings
    el.innerHTML = `
      <div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;">
        <div style="position:absolute;width:700px;height:700px;border-radius:50%;
          border:1px solid rgba(255,255,255,0.04);right:-150px;top:-150px;"></div>
        <div style="position:absolute;width:450px;height:450px;border-radius:50%;
          border:1px solid rgba(201,168,76,0.07);right:80px;bottom:-80px;"></div>
        <div style="position:absolute;width:200px;height:200px;border-radius:50%;
          border:1px solid rgba(26,110,255,0.08);left:60px;top:60px;"></div>
        <div style="position:absolute;bottom:20%;right:15%;color:rgba(201,168,76,0.15);
          font-size:clamp(100px,18vw,220px);font-weight:900;line-height:1;pointer-events:none;
          user-select:none;">✈</div>
      </div>
      <div style="position:absolute;bottom:20px;right:24px;color:rgba(255,255,255,0.3);
        font-size:12px;letter-spacing:1px;">${s.label}</div>`;
    slider.appendChild(el);

    const dot = document.createElement('div');
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dots.appendChild(dot);
  });

  clearInterval(slideInterval);
  slideInterval = setInterval(() => goToSlide((currentSlide + 1) % slides.length), 5000);
}

function goToSlide(n) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  if (!slides[currentSlide] || !slides[n]) return;
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = n;
  slides[n].classList.add('active');
  dots[n].classList.add('active');
}

function setHeroMode(mode) {
  currentMode = mode;
  currentSlide = 0;
  document.getElementById('toggle-spx').classList.toggle('active', mode === 'spx');
  document.getElementById('toggle-global').classList.toggle('active', mode === 'global');
  initHero();
}

// ---- Directory ----
let activeFilter = 'All';

function initDirectory() {
  // Filters
  const filters = document.getElementById('dir-filters');
  DIR_CATEGORIES.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'dir-filter' + (c === 'All' ? ' active' : '');
    btn.textContent = c;
    btn.onclick = () => {
      activeFilter = c;
      renderDirectory();
      document.querySelectorAll('.dir-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    };
    filters.appendChild(btn);
  });
  renderDirectory();
}

function renderDirectory() {
  const grid = document.getElementById('dir-grid');
  const nodes = activeFilter === 'All'
    ? AIRPORT_NODES
    : AIRPORT_NODES.filter(n => {
        const cf = activeFilter.toLowerCase().replace('s','').replace('atm','atm');
        const cat = n.category.toLowerCase();
        const label = (CAT_LABELS[n.category] || '').toLowerCase();
        return cat.includes(cf) || label.includes(cf) ||
               cat === cf || label === cf ||
               n.name.toLowerCase().includes(cf);
      });

  grid.innerHTML = '';

  if (!nodes.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--text2);padding:48px;">No items in this category.</div>';
    return;
  }

  nodes.forEach(n => {
    const color = CAT_COLORS[n.category] || '#1a6eff';
    const card = document.createElement('div');
    card.className = 'dir-card';
    card.innerHTML = `
      <div class="dir-card-icon" style="background:${color}20;color:${color};">${n.icon}</div>
      <div class="dir-card-info">
        <div class="dir-card-badge" style="background:${color}18;color:${color};">
          ${CAT_LABELS[n.category] || n.category}
        </div>
        <div class="dir-card-name">${n.name}</div>
        <div class="dir-card-meta">
          <span><i class="fas fa-layer-group"></i> ${FLOOR_NAMES[n.floor]}</span>
        </div>
      </div>
      <button class="dir-nav-btn" onclick="navigateTo('${n.id}')">
        <i class="fas fa-route"></i> Go
      </button>`;
    grid.appendChild(card);
  });
}

// ---- Services ----
function initServices() {
  const grid = document.getElementById('services-grid');
  SERVICES_DATA.forEach(s => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.innerHTML = `
      <div class="service-card-icon">${s.icon}</div>
      <div class="service-card-title">${s.title}</div>
      <div class="service-card-desc">${s.desc}</div>
      <div class="service-card-info">
        ${s.info.map(i => `<span><i class="${i.i}" style="color:var(--gold);width:14px;"></i>${i.t}</span>`).join('')}
      </div>`;
    grid.appendChild(card);
  });
}

// ---- Language ----
let currentLang = 'en';

function changeLang(lang) {
  currentLang = lang;
  document.body.classList.toggle('rtl', lang === 'ar');
  document.body.classList.toggle('lang-zh', lang === 'zh');
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      if (el.tagName === 'INPUT') el.placeholder = t[key];
      else el.textContent = t[key];
    }
  });

  const names = { en:'English', ar:'العربية', ru:'Русский', zh:'中文' };
  showToast(`🌐 Language: ${names[lang]}`);
}

// ---- Mobile Menu ----
function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

// ---- Modal ----
function openModal(html) {
  document.getElementById('modal-content').innerHTML = html;
  document.getElementById('modal').classList.add('show');
}
function closeModal() {
  document.getElementById('modal').classList.remove('show');
}

// ---- Toast ----
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ---- Fade-in observer ----
function initFadeIn() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ---- Nav active highlight ----
function initNavHighlight() {
  const sectionIds = ['home','quick','search-section','directory','map-section','navigation','qr','assistant','three-map','services'];
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.25, rootMargin: '-64px 0px 0px 0px' });

  sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

// ---- Offline detection ----
function initOffline() {
  const banner = document.getElementById('offline-banner');
  window.addEventListener('offline', () => banner.classList.add('show'));
  window.addEventListener('online',  () => banner.classList.remove('show'));
}
