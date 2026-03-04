// ============================================================
//  SPX Airport Guide — Three.js 3D Map Module
// ============================================================

let threeScene, threeCamera, threeRenderer, threeGroup;
let isRotating = true;
let mouseDown = false, mouseX = 0, mouseY = 0;
let targetRotY = 0, targetRotX = 0;

function init3D() {
  const container = document.getElementById('three-container');
  if (!container || !window.THREE) return;

  const W = container.clientWidth;
  const H = container.clientHeight;

  // Scene
  threeScene = new THREE.Scene();
  threeScene.background = new THREE.Color(0x07071a);
  threeScene.fog = new THREE.FogExp2(0x07071a, 0.008);

  // Camera
  threeCamera = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);
  threeCamera.position.set(0, 38, 65);
  threeCamera.lookAt(0, 0, 0);

  // Renderer
  threeRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  threeRenderer.setSize(W, H);
  threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  threeRenderer.shadowMap.enabled = true;
  threeRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(threeRenderer.domElement);

  // Lights
  threeScene.add(new THREE.AmbientLight(0x303060, 1.0));

  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(25, 50, 25);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 1024;
  sun.shadow.mapSize.height = 1024;
  threeScene.add(sun);

  threeScene.add(Object.assign(new THREE.PointLight(0xc9a84c, 1.8, 80), { position: { set: (x,y,z) => {} } }));
  const goldLight = new THREE.PointLight(0xc9a84c, 1.8, 80);
  goldLight.position.set(-15, 22, 0);
  threeScene.add(goldLight);

  const blueLight = new THREE.PointLight(0x1a6eff, 1.2, 60);
  blueLight.position.set(15, 18, 15);
  threeScene.add(blueLight);

  // Group to hold all airport objects
  threeGroup = new THREE.Group();
  threeScene.add(threeGroup);

  build3DAirport();

  // Grid floor
  const grid = new THREE.GridHelper(150, 40, 0x111130, 0x111130);
  grid.position.y = -0.1;
  threeGroup.add(grid);

  // Mouse events
  threeRenderer.domElement.addEventListener('mousedown', e => {
    mouseDown = true; mouseX = e.clientX; mouseY = e.clientY;
  });
  threeRenderer.domElement.addEventListener('mousemove', e => {
    if (!mouseDown) return;
    targetRotY += (e.clientX - mouseX) * 0.012;
    targetRotX += (e.clientY - mouseY) * 0.006;
    targetRotX = Math.max(-0.5, Math.min(0.5, targetRotX));
    mouseX = e.clientX; mouseY = e.clientY;
  });
  document.addEventListener('mouseup', () => { mouseDown = false; });
  threeRenderer.domElement.addEventListener('wheel', e => {
    threeCamera.position.z = Math.max(18, Math.min(130, threeCamera.position.z + e.deltaY * 0.06));
    e.preventDefault();
  }, { passive: false });

  // Touch events
  let lastTouchX = 0, lastTouchY = 0;
  threeRenderer.domElement.addEventListener('touchstart', e => {
    lastTouchX = e.touches[0].clientX; lastTouchY = e.touches[0].clientY;
  });
  threeRenderer.domElement.addEventListener('touchmove', e => {
    targetRotY += (e.touches[0].clientX - lastTouchX) * 0.012;
    lastTouchX = e.touches[0].clientX; lastTouchY = e.touches[0].clientY;
    e.preventDefault();
  }, { passive: false });

  // Resize
  window.addEventListener('resize', () => {
    const W2 = container.clientWidth, H2 = container.clientHeight;
    threeCamera.aspect = W2 / H2;
    threeCamera.updateProjectionMatrix();
    threeRenderer.setSize(W2, H2);
  });

  animate3D();
}

function makeBox(w, h, d, color, x, y, z, opacity = 1, emissive = 0x000000) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshPhongMaterial({
    color, transparent: opacity < 1, opacity,
    shininess: 40, emissive, emissiveIntensity: 0.05
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function build3DAirport() {
  // === GROUND FLOOR ===
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshPhongMaterial({ color: 0x0a0a1e, shininess: 5 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  threeGroup.add(ground);

  // Main terminal body
  threeGroup.add(makeBox(54, 7, 22, 0x12122e, 0, 3.5, 0));

  // Gold roof trim
  const roofTrim = makeBox(56, 0.6, 24, 0xc9a84c, 0, 7.3, 0);
  threeGroup.add(roofTrim);

  // Glass facade (front)
  const facade = makeBox(54, 6.5, 0.3, 0x4488cc, 0, 3.5, 11.2, 0.3);
  threeGroup.add(facade);

  // Check-in island counters
  [-12, 0, 12].forEach(x => {
    threeGroup.add(makeBox(8, 1.2, 3, 0x1a1a40, x, 0.6, 6));
    threeGroup.add(makeBox(8, 0.1, 3, 0xc9a84c, x, 1.25, 6));
  });

  // === CONCOURSE A (left wing) ===
  threeGroup.add(makeBox(9, 5, 56, 0x0e0e28, -32, 2.5, -18));
  threeGroup.add(makeBox(9.4, 0.3, 56.4, 0x1a6eff, -32, 5.15, -18, 0.7));
  // Connector bridge A
  threeGroup.add(makeBox(11, 2, 2.5, 0x0e0e28, -13.5, 5, -2));

  // === CONCOURSE B (right wing) ===
  threeGroup.add(makeBox(9, 5, 56, 0x0e0e28, 32, 2.5, -18));
  threeGroup.add(makeBox(9.4, 0.3, 56.4, 0x1a6eff, 32, 5.15, -18, 0.7));
  // Connector bridge B
  threeGroup.add(makeBox(11, 2, 2.5, 0x0e0e28, 13.5, 5, -2));

  // === FLOOR 1 - DEPARTURES (glass layer) ===
  const deptFloor = new THREE.Mesh(
    new THREE.BoxGeometry(54, 0.15, 22),
    new THREE.MeshPhongMaterial({ color: 0x3366cc, transparent: true, opacity: 0.15, shininess: 200 })
  );
  deptFloor.position.set(0, 3.6, 0);
  threeGroup.add(deptFloor);

  // Security belt visualization
  const secBelt = makeBox(44, 0.2, 3.5, 0x00c8ff, 0, 7.1, -1.5, 0.5);
  threeGroup.add(secBelt);
  // Security label light
  const secLight = new THREE.PointLight(0x00c8ff, 0.6, 20);
  secLight.position.set(0, 10, -1.5);
  threeGroup.add(secLight);

  // === GATE FINGERS (12 gates) ===
  const gatePositions = [
    [-36,-42], [-36,-36], [-36,-28],   // A1, A2, A3
    [-36,-18], [-36,-10], [-36,-2],    // A4, A5, A6
    [36,-42],  [36,-36],  [36,-28],    // B1, B2, B3
    [36,-18],  [36,-10],  [36,-2],     // B4, B5, B6
  ];
  gatePositions.forEach(([x, z], i) => {
    // Gate box
    const gate = makeBox(5, 4, 5, 0x00c8ff, x, 2, z, 0.9);
    threeGroup.add(gate);
    // Gate roof light
    const gl = new THREE.PointLight(0x00c8ff, 0.4, 12);
    gl.position.set(x, 6, z);
    threeGroup.add(gl);
    // Gate number plate
    threeGroup.add(makeBox(3, 1, 0.2, 0xc9a84c, x, 5, z + 2.6));
  });

  // === LOUNGE AREA (Floor 2, right wing top) ===
  threeGroup.add(makeBox(14, 3.5, 10, 0x1a0a2e, 32, 7.75, -46));
  threeGroup.add(makeBox(14.4, 0.2, 10.4, 0xaa88ff, 32, 9.55, -46, 0.8));
  const loungeLight = new THREE.PointLight(0xaa88ff, 1, 18);
  loungeLight.position.set(32, 12, -46);
  threeGroup.add(loungeLight);

  // === DINING AREA ===
  [[-10, 4, 3], [10, 4, 3], [0, 4, -4]].forEach(([x, y, z]) => {
    threeGroup.add(makeBox(7, 2.5, 5, 0x2a1200, x, y + 0.8, z));
    threeGroup.add(makeBox(7.2, 0.2, 5.2, 0xff9100, x, y + 2.1, z, 0.7));
    const dineLight = new THREE.PointLight(0xff9100, 0.5, 12);
    dineLight.position.set(x, y + 4, z);
    threeGroup.add(dineLight);
  });

  // === PRAYER ROOM (dome) ===
  threeGroup.add(makeBox(6, 3.5, 6, 0x0a1e0a, -20, 1.75, 5));
  const domeGeo = new THREE.SphereGeometry(3, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  const domeMesh = new THREE.Mesh(domeGeo, new THREE.MeshPhongMaterial({ color: 0x60d060, shininess: 60 }));
  domeMesh.position.set(-20, 5.5, 5);
  threeGroup.add(domeMesh);
  const prayerLight = new THREE.PointLight(0x60d060, 0.6, 15);
  prayerLight.position.set(-20, 8, 5);
  threeGroup.add(prayerLight);

  // === INFORMATION DESK ===
  threeGroup.add(makeBox(6, 1.5, 3, 0x0a1040, 0, 0.75, 9));
  threeGroup.add(makeBox(6.2, 0.15, 3.2, 0x1a6eff, 0, 1.58, 9, 0.8));

  // === RUNWAY ===
  const runwayGeo = new THREE.PlaneGeometry(110, 6);
  const runwayMesh = new THREE.Mesh(runwayGeo,
    new THREE.MeshPhongMaterial({ color: 0x0d0d1e, shininess: 2 })
  );
  runwayMesh.rotation.x = -Math.PI / 2;
  runwayMesh.position.set(0, 0.02, 60);
  threeGroup.add(runwayMesh);

  // Runway center line
  for (let i = -50; i < 51; i += 12) {
    const mark = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, 5),
      new THREE.MeshBasicMaterial({ color: 0xc9a84c })
    );
    mark.rotation.x = -Math.PI / 2;
    mark.position.set(i, 0.03, 60);
    threeGroup.add(mark);
  }

  // === AIRCRAFT (decorative) ===
  [[0, 0.8, 52], [-18, 0.8, 58], [18, 0.8, 56]].forEach(([x, y, z]) => {
    // Body
    threeGroup.add(makeBox(8, 1.4, 2, 0xe0e8ff, x, y, z));
    // Wings
    threeGroup.add(makeBox(1, 0.15, 10, 0xd0d8ee, x, y + 0.6, z));
    // Tail
    threeGroup.add(makeBox(0.3, 2, 1.5, 0xc0c8de, x + 3.5, y + 1.5, z));
  });

  // === STARS ===
  const starGeo = new THREE.BufferGeometry();
  const starVerts = [];
  for (let i = 0; i < 200; i++) {
    starVerts.push(
      (Math.random() - 0.5) * 250,
      Math.random() * 60 + 15,
      (Math.random() - 0.5) * 250
    );
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starVerts, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.4 }));
  threeScene.add(stars);
}

function animate3D() {
  requestAnimationFrame(animate3D);
  if (!threeGroup) return;

  if (isRotating && !mouseDown) {
    targetRotY += 0.003;
  }

  threeGroup.rotation.y += (targetRotY - threeGroup.rotation.y) * 0.06;
  threeGroup.rotation.x += (targetRotX - threeGroup.rotation.x) * 0.06;

  threeRenderer.render(threeScene, threeCamera);
}

function resetCamera() {
  threeCamera.position.set(0, 38, 65);
  threeCamera.lookAt(0, 0, 0);
  targetRotX = 0; targetRotY = 0;
  if (threeGroup) threeGroup.rotation.set(0, 0, 0);
}

function toggleRotate() {
  isRotating = !isRotating;
  const btn = document.getElementById('rotate-btn');
  if (btn) btn.style.color = isRotating ? 'var(--gold)' : 'var(--text2)';
}

function zoomIn3D()  { if (threeCamera) threeCamera.position.z = Math.max(18, threeCamera.position.z - 8); }
function zoomOut3D() { if (threeCamera) threeCamera.position.z = Math.min(130, threeCamera.position.z + 8); }

function topView() {
  if (!threeCamera) return;
  threeCamera.position.set(0, 90, 2);
  threeCamera.lookAt(0, 0, 0);
  targetRotX = 0; targetRotY = 0;
}
