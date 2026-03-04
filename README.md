# ✈ SPX Smart Airport Guide
### Sphinx International Airport — Smart Digital Guide

---

## 🚀 How to Launch in VS Code

### Option 1 — Live Server (Recommended)
1. Open VS Code
2. Install the **Live Server** extension by Ritwick Dey (if not installed)
   - Press `Ctrl+Shift+X` → Search "Live Server" → Install
3. Open the project folder in VS Code
4. Right-click `index.html` → **"Open with Live Server"**
5. Browser opens at `http://127.0.0.1:5500`

### Option 2 — Open Directly
- Simply double-click `index.html` to open in your browser
- ⚠️ Map tiles require an internet connection
- All other features (navigation, AI, 3D, QR) work offline

---

## 📁 Project Structure

```
spx-airport/
├── index.html              ← Main HTML (entry point)
├── css/
│   └── style.css           ← All styles, responsive design
├── js/
│   ├── data.js             ← Airport nodes, graph, translations, services data
│   ├── map.js              ← Leaflet interactive map module
│   ├── navigation.js       ← Dijkstra indoor navigation
│   ├── qr.js               ← QR code scanner & generator
│   ├── search.js           ← Airport-wide search
│   ├── ai.js               ← AI assistant knowledge base
│   ├── three-map.js        ← Three.js 3D airport model
│   ├── ui.js               ← Hero, directory, services, i18n
│   └── app.js              ← Main initializer
├── spx-airport.code-workspace
└── README.md
```

---

## ✅ Features

| Feature | Status |
|---|---|
| Hero slider (SPX / Global toggle) | ✅ |
| Quick access panel (8 cards) | ✅ |
| Airport directory (36 locations, filters) | ✅ |
| Interactive Leaflet map (floor switcher) | ✅ |
| Indoor navigation (Dijkstra algorithm) | ✅ |
| QR code scanner + generator | ✅ |
| Airport-wide search | ✅ |
| AI airport assistant | ✅ |
| 3D airport model (Three.js) | ✅ |
| Multi-language (EN/AR/RU/ZH) | ✅ |
| Responsive / mobile friendly | ✅ |
| Offline detection banner | ✅ |
| Airport services section (12 services) | ✅ |

---

## 🗺️ Airport Data

- **Location:** Giza, Egypt — 30.1094°N, 30.8954°E
- **IATA:** SPX · **ICAO:** HESX
- **36 mapped locations** across 3 floors
- **Dijkstra routing** with 40+ graph edges
- **12 gates** (A1–A3, B1–B3, C1–C2)

---

## 🌐 Languages Supported
- 🇬🇧 English
- 🇪🇬 Arabic (RTL)
- 🇷🇺 Russian
- 🇨🇳 Chinese

---

## 🔧 Technologies Used
- HTML5 / CSS3 / Vanilla JavaScript (ES6+)
- [Leaflet.js](https://leafletjs.com/) v1.9.4 — Interactive map
- [Three.js](https://threejs.org/) r128 — 3D visualization
- [QRCode.js](https://github.com/davidshimjs/qrcodejs) — QR generation
- [Font Awesome](https://fontawesome.com/) 6.4 — Icons
- [CartoDB Dark Matter](https://carto.com/basemaps/) — Map tiles
- Google Fonts — Inter, Noto Sans Arabic, Noto Sans SC

---

*Built for Sphinx International Airport — Gateway to the Ancient World* ✈
