// ============================================================
//  SPX Airport Guide — QR Code Module
// ============================================================

let qrCurrentLoc = null;

function initQR() {
  const container = document.getElementById('qr-locations');
  AIRPORT_NODES.forEach(n => {
    const btn = document.createElement('button');
    btn.className = 'qr-loc-btn';
    btn.textContent = `${n.icon} ${n.name}`;
    btn.onclick = () => {
      document.querySelectorAll('.qr-loc-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      generateQR(n);
    };
    container.appendChild(btn);
  });
}

function generateQR(node) {
  const display = document.getElementById('qr-display');
  display.innerHTML = '';

  const wrapper = document.createElement('div');
  wrapper.style.cssText = 'padding:12px;background:#fff;border-radius:12px;display:inline-block;';
  display.appendChild(wrapper);

  try {
    new QRCode(wrapper, {
      text: `SPX-LOCATION:${node.id}:${node.name}:Floor${node.floor}`,
      width: 160,
      height: 160,
      colorDark: '#07071a',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  } catch (e) {
    wrapper.innerHTML = `<div style="width:160px;height:160px;background:#eee;display:flex;align-items:center;
      justify-content:center;border-radius:8px;font-size:12px;color:#333;text-align:center;padding:10px;">
      QR Code<br>${node.name}</div>`;
  }

  const label = document.getElementById('qr-label');
  label.style.display = 'block';
  label.textContent = `${node.icon} ${node.name} · ${FLOOR_NAMES[node.floor]}`;
  showToast(`QR generated for ${node.name}`);
}

function startQRScanner() {
  const btn = document.getElementById('qr-start-btn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scanning...';
  btn.disabled = true;

  // Simulate scan (browser camera access requires HTTPS + user permission)
  // In production, use html5-qrcode library: Html5QrcodeScanner
  setTimeout(() => {
    const randomNode = AIRPORT_NODES[Math.floor(Math.random() * AIRPORT_NODES.length)];
    qrCurrentLoc = randomNode.id;

    const nameEl = document.getElementById('qr-location-name');
    nameEl.textContent = `${randomNode.icon} ${randomNode.name} · ${FLOOR_NAMES[randomNode.floor]}`;

    const resultEl = document.getElementById('qr-result');
    resultEl.style.display = 'block';

    btn.innerHTML = '<i class="fas fa-qrcode"></i> Start Camera Scan';
    btn.disabled = false;

    showToast('📍 QR Code detected — location found!');
  }, 2200);
}

function startNavFromQR() {
  if (!qrCurrentLoc) return;
  document.getElementById('nav-start').value = qrCurrentLoc;
  window.location.hash = '#navigation';
  showToast('🧭 Start location set from QR scan!');
}
