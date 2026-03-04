// ============================================================
//  SPX Airport Guide — App Entry Point
//  Initializes all modules in correct order
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // Core UI
  initHero();
  initDirectory();
  initServices();
  initNavForm();
  initQR();
  initFadeIn();
  initNavHighlight();
  initOffline();

  // Map — small delay to ensure container is sized
  setTimeout(() => {
    try {
      initMap();
    } catch (e) {
      console.error('Map init error:', e);
      document.getElementById('airport-map').innerHTML =
        '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text2);flex-direction:column;gap:12px;">' +
        '<i class="fas fa-map" style="font-size:48px;opacity:.3;"></i>' +
        '<p>Map requires an internet connection to load tiles</p></div>';
    }
  }, 200);

  // 3D map — after page settles
  setTimeout(() => {
    if (window.THREE) {
      try {
        init3D();
      } catch (e) {
        console.warn('3D init error:', e);
        document.getElementById('three-container').innerHTML =
          '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text2);flex-direction:column;gap:12px;">' +
          '<i class="fas fa-cube" style="font-size:48px;opacity:.3;"></i>' +
          '<p>3D view requires WebGL support</p></div>';
      }
    } else {
      console.warn('THREE.js not loaded');
    }
  }, 800);

  // Force map resize when tab/section becomes visible
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#map-section' && map) {
      setTimeout(() => { map.invalidateSize(); }, 100);
    }
  });

  // Recalculate map size on scroll near map
  const mapSection = document.getElementById('map-section');
  if (mapSection) {
    const mapObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && map) {
          setTimeout(() => map.invalidateSize(), 100);
        }
      });
    }, { threshold: 0.1 });
    mapObserver.observe(mapSection);
  }

  console.log('✈ SPX Smart Airport Guide initialized successfully');
});
