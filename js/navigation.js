// ============================================================
//  SPX Airport Guide — Indoor Navigation Module
// ============================================================

function initNavForm() {
  const startSel = document.getElementById('nav-start');
  const destSel  = document.getElementById('nav-dest');

  AIRPORT_NODES.forEach(n => {
    const label = `${n.icon} ${n.name} (${FLOOR_NAMES[n.floor]})`;
    [startSel, destSel].forEach(sel => {
      const opt = document.createElement('option');
      opt.value = n.id;
      opt.textContent = label;
      sel.appendChild(opt);
    });
  });
}

function calculateRoute() {
  const s = document.getElementById('nav-start').value;
  const d = document.getElementById('nav-dest').value;

  if (!s || !d) { showToast('⚠️ Please select both start and destination'); return; }
  if (s === d)  { showToast('ℹ️ Start and destination are the same'); return; }

  const { path, dist } = dijkstra(s, d);

  if (!path.length || dist === Infinity) {
    showToast('❌ No route found between these locations');
    return;
  }

  const startNode = AIRPORT_NODES.find(n => n.id === s);
  const destNode  = AIRPORT_NODES.find(n => n.id === d);

  // Show result panel
  const result = document.getElementById('nav-result');
  result.classList.add('show');

  document.getElementById('route-title').textContent =
    `${startNode.icon} ${startNode.name}  →  ${destNode.icon} ${destNode.name}`;
  document.getElementById('route-subtitle').textContent =
    `Optimal route calculated via Dijkstra algorithm`;

  const walkMin = Math.ceil(dist * 1.5);
  const meters  = Math.round(dist * 80);

  document.getElementById('nav-stats').innerHTML = `
    <div class="nav-stat"><div class="nav-stat-val">${path.length}</div><div class="nav-stat-label">Waypoints</div></div>
    <div class="nav-stat"><div class="nav-stat-val">${walkMin}</div><div class="nav-stat-label">Min Walk</div></div>
    <div class="nav-stat"><div class="nav-stat-val">${meters}m</div><div class="nav-stat-label">Distance</div></div>
    <div class="nav-stat"><div class="nav-stat-val">${path.length - 1}</div><div class="nav-stat-label">Segments</div></div>
  `;

  const steps = document.getElementById('nav-steps');
  steps.innerHTML = '';
  path.forEach((id, i) => {
    const n = AIRPORT_NODES.find(n => n.id === id);
    const tag = i === 0 ? '· <span style="color:var(--green);">Start</span>'
              : i === path.length - 1 ? '· <span style="color:var(--gold);">Destination</span>'
              : '';
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="step-num">${i + 1}</div>
      <div>
        <strong>${n.icon} ${n.name}</strong>
        <br><span style="color:var(--text2);font-size:12px;">${FLOOR_NAMES[n.floor]} ${tag}</span>
      </div>`;
    steps.appendChild(li);
  });

  // Draw on map
  if (map) drawRouteOnMap(path);

  result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  showToast(`✅ Route found — ${walkMin} min walk, ${meters}m`);
}

function navigateTo(destId) {
  const dest = AIRPORT_NODES.find(n => n.id === destId);
  if (!dest) return;

  const navDest = document.getElementById('nav-dest');
  navDest.value = destId;

  // Auto-set entrance as start if nothing selected
  const navStart = document.getElementById('nav-start');
  if (!navStart.value) navStart.value = 'entrance';

  window.location.hash = '#navigation';
  showToast(`📍 Destination set: ${dest.icon} ${dest.name}`);

  setTimeout(calculateRoute, 400);
}
