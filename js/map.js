// ============================================================
//  SPX Airport Guide — Map Module (Leaflet)
// ============================================================

let map = null;
let mapMarkers = [];
let routeLine = null;
let currentFloor = 0;

function initMap() {
  // SPX Airport coordinates: 30.1094°N, 30.8954°E
  const CENTER = [30.1094, 30.8954];

  map = L.map('airport-map', {
    center: CENTER,
    zoom: 17,
    zoomControl: true,
    attributionControl: true
  });

  // Dark tile layer - CartoDB Dark Matter (reliable, no API key needed)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
  }).addTo(map);

  // Terminal building outline
  const terminalBounds = [
    [30.1088, 30.8932],
    [30.1088, 30.8972],
    [30.1120, 30.8972],
    [30.1120, 30.8932]
  ];
  L.polygon(terminalBounds, {
    color: '#c9a84c',
    weight: 2,
    fillColor: '#c9a84c',
    fillOpacity: 0.06,
    dashArray: '6,4'
  }).addTo(map).bindPopup(
    '<div style="text-align:center;"><strong style="color:#c9a84c;font-size:15px;">✈ SPX Terminal</strong><br><span style="color:#a0a0c0;font-size:12px;">Sphinx International Airport</span></div>'
  );

  // Concourse A outline
  L.polygon([
    [30.1100, 30.8945], [30.1100, 30.8960],
    [30.1120, 30.8960], [30.1120, 30.8945]
  ], { color:'#1a6eff', weight:1.5, fillColor:'#1a6eff', fillOpacity:0.04, dashArray:'4,3' }).addTo(map);

  // Concourse B outline
  L.polygon([
    [30.1100, 30.8960], [30.1100, 30.8972],
    [30.1120, 30.8972], [30.1120, 30.8960]
  ], { color:'#1a6eff', weight:1.5, fillColor:'#1a6eff', fillOpacity:0.04, dashArray:'4,3' }).addTo(map);

  // Runway indicator
  L.polyline([
    [30.1060, 30.8900],
    [30.1060, 30.9000]
  ], { color:'#333355', weight:20, opacity:0.5 }).addTo(map);
  L.polyline([
    [30.1060, 30.8900],
    [30.1060, 30.9000]
  ], { color:'#c9a84c', weight:1, dashArray:'15,10', opacity:0.4 }).addTo(map);

  // Initial markers
  renderMapMarkers();

  // Fix tile loading issue - invalidate size after mount
  setTimeout(() => {
    map.invalidateSize();
    map.setView(CENTER, 17);
  }, 300);
}

function createMarkerIcon(color, icon) {
  return L.divIcon({
    html: `<div style="
      width:38px;height:38px;border-radius:50%;
      background:${color};
      display:flex;align-items:center;justify-content:center;
      font-size:17px;
      border:2.5px solid rgba(255,255,255,0.25);
      box-shadow:0 4px 14px rgba(0,0,0,0.5);
      cursor:pointer;
    ">${icon}</div>`,
    className: '',
    iconSize: [38, 38],
    iconAnchor: [19, 19]
  });
}

function renderMapMarkers() {
  // Remove existing markers
  mapMarkers.forEach(m => m.remove());
  mapMarkers = [];

  const nodesToShow = currentFloor === -1
    ? AIRPORT_NODES
    : AIRPORT_NODES.filter(n => n.floor === currentFloor);

  nodesToShow.forEach(n => {
    const color = CAT_COLORS[n.category] || '#1a6eff';
    const marker = L.marker([n.lat, n.lng], {
      icon: createMarkerIcon(color, n.icon)
    }).addTo(map);

    marker.bindPopup(`
      <div style="min-width:210px;">
        <div style="font-weight:700;font-size:15px;margin-bottom:6px;">${n.icon} ${n.name}</div>
        <div style="display:inline-block;padding:3px 10px;border-radius:50px;font-size:11px;font-weight:600;
          background:${color}22;color:${color};margin-bottom:10px;">
          ${CAT_LABELS[n.category] || n.category}
        </div>
        <div style="color:#a0a0c0;font-size:12px;margin-bottom:12px;">
          <i class="fas fa-layer-group" style="color:${color};margin-right:4px;"></i>${FLOOR_NAMES[n.floor]}
        </div>
        <button onclick="navigateTo('${n.id}')"
          style="background:#1a6eff;color:#fff;border:none;padding:9px 0;border-radius:10px;
          cursor:pointer;width:100%;font-weight:600;font-size:13px;">
          <i class='fas fa-route'></i> Navigate Here
        </button>
      </div>
    `, { maxWidth: 250 });

    mapMarkers.push(marker);
  });
}

function setFloor(f, btn) {
  currentFloor = f;
  renderMapMarkers();
  document.querySelectorAll('.floor-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function showAllMarkers() {
  currentFloor = -1;
  renderMapMarkers();
  document.querySelectorAll('.floor-btn').forEach(b => b.classList.remove('active'));
}

function recenterMap() {
  if (map) {
    map.setView([30.1094, 30.8954], 17);
    map.invalidateSize();
  }
}

function drawRouteOnMap(path) {
  if (routeLine) { routeLine.remove(); routeLine = null; }
  if (!path || path.length < 2) return;

  const latlngs = path.map(id => {
    const n = AIRPORT_NODES.find(n => n.id === id);
    return n ? [n.lat, n.lng] : null;
  }).filter(Boolean);

  if (latlngs.length < 2) return;

  // Route shadow
  L.polyline(latlngs, { color: '#000', weight: 8, opacity: 0.3 }).addTo(map);

  // Main route line
  routeLine = L.polyline(latlngs, {
    color: '#00e676',
    weight: 4,
    opacity: 0.9,
    dashArray: '10,5',
    lineCap: 'round'
  }).addTo(map);

  // Start/end markers
  const startNode = AIRPORT_NODES.find(n => n.id === path[0]);
  const endNode   = AIRPORT_NODES.find(n => n.id === path[path.length - 1]);

  if (startNode) {
    L.marker([startNode.lat, startNode.lng], {
      icon: L.divIcon({
        html: '<div style="width:18px;height:18px;border-radius:50%;background:#00e676;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.5);"></div>',
        className: '', iconSize: [18,18], iconAnchor: [9,9]
      })
    }).addTo(map);
  }
  if (endNode) {
    L.marker([endNode.lat, endNode.lng], {
      icon: L.divIcon({
        html: '<div style="width:20px;height:20px;border-radius:50%;background:#ff1744;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.5);"></div>',
        className: '', iconSize: [20,20], iconAnchor: [10,10]
      })
    }).addTo(map);
  }

  try {
    map.fitBounds(routeLine.getBounds(), { padding: [60, 60], maxZoom: 18 });
  } catch (e) { /* bounds error */ }
}
