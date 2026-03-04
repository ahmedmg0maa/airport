// ============================================================
//  SPX Airport Guide — Search Module
// ============================================================

function doSearch(q) {
  const results = document.getElementById('search-results');
  const query = (q || '').trim().toLowerCase();

  if (!query) {
    results.innerHTML = `
      <div class="search-no-results">
        <i class="fas fa-search" style="font-size:48px;opacity:.3;display:block;margin-bottom:16px;"></i>
        Type to search the entire airport directory
      </div>`;
    return;
  }

  const matches = AIRPORT_NODES.filter(n =>
    n.name.toLowerCase().includes(query) ||
    n.category.toLowerCase().includes(query) ||
    (CAT_LABELS[n.category] || '').toLowerCase().includes(query) ||
    FLOOR_NAMES[n.floor].toLowerCase().includes(query)
  );

  results.innerHTML = '';

  if (!matches.length) {
    results.innerHTML = `
      <div class="search-no-results">
        <i class="fas fa-exclamation-circle" style="font-size:48px;opacity:.3;display:block;margin-bottom:16px;"></i>
        No results for "<strong>${q}</strong>". Try a different term.
      </div>`;
    return;
  }

  matches.forEach(n => {
    const color = CAT_COLORS[n.category] || '#1a6eff';
    const div = document.createElement('div');
    div.className = 'search-result-item';
    div.style.cssText = `background:var(--card);border:1px solid var(--card-border);border-radius:14px;
      padding:14px 18px;display:flex;align-items:center;gap:14px;cursor:pointer;transition:all .2s;`;
    div.onmouseenter = () => div.style.borderColor = color;
    div.onmouseleave = () => div.style.borderColor = 'var(--card-border)';
    div.innerHTML = `
      <div style="width:48px;height:48px;border-radius:12px;background:${color}20;color:${color};
        display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">${n.icon}</div>
      <div style="flex:1;min-width:0;">
        <div style="font-weight:600;font-size:15px;margin-bottom:4px;">${n.name}</div>
        <div style="color:var(--text2);font-size:12px;display:flex;gap:10px;flex-wrap:wrap;">
          <span style="background:${color}15;color:${color};padding:2px 8px;border-radius:50px;font-size:11px;font-weight:600;">
            ${CAT_LABELS[n.category] || n.category}
          </span>
          <span><i class="fas fa-layer-group" style="margin-right:4px;"></i>${FLOOR_NAMES[n.floor]}</span>
        </div>
      </div>
      <button class="dir-nav-btn" onclick="navigateTo('${n.id}')">
        <i class="fas fa-route"></i> Go
      </button>`;
    results.appendChild(div);
  });
}
