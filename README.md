# 🕷 PARKER-RIG // Web-OS

A fully interactive, production-ready **Spider-Man Computer Interface** — high-tech scavenged Stark-tech meets garage-hacker aesthetic. Built with React + Vite, GPU-accelerated animations, and configured for seamless GitHub Pages deployment.

## ✨ Features

### 🗺 Module A — NYC Crime Scanner & Dispatch Map
- Interactive Leaflet map of New York City's 5 boroughs
- Live pulse nodes on active crime spots
- Filterable police scanner ticker (Low / Moderate / High / Avengers-Level)
- Clickable alert cards that re-center the map + dispatch audio wave animation

### ⚗ Module B — Web-Fluid Chemical Synthesizer Lab
- Interactive sliders for Tensile Strength, Viscosity, Dissolution Rate, Elasticity Index
- Live formula status: *Non-Lethal Webbing*, *Impact Web*, *Taser Web*, or *Explosion Risk!*
- Quick-preset buttons for common formulas

### 🕸 Module C — Spider-Suit Diagnostics & Telemetry HUD
- Interactive SVG Spider-Suit outline
- Kevlar Weave Integrity, Lens Aperture Mode, Thermal Regulation, Web-Shooter Ammo
- Toggleable suit modes: Standard Classic, Stealth, Stark Tech / Iron Spider

### ◎ Module D — Spider-Tracer Radar & Signal Tracker
- Rotating 360° radar sweep
- Live target telemetry (distance, signal strength, identity)

### ⚠ Module E — Panic Protocol
- Top-bar button **or** `Esc` hotkey instantly hides the crime interface
- Replaces UI with a dummy "Empire State University — Advanced Quantum Mechanics" homework PDF + lo-fi study music player

### 🎨 Design System
- Colors: Spider-Red `#E62429`, Cyber-Blue `#00F0FF`, Web-White `#F4F4F9`, Warning Gold `#FFB703`, Void `#080C14`
- Dark mode default with toggleable CRT scanline effect
- Frosted glass panels, HUD reticles, animated grid background
- Monospace HUD typography (Orbitron, JetBrains Mono, Share Tech Mono)

### ⚡ Performance
- GPU-only animation properties (`transform`, `opacity`, `filter`) — no layout reflows
- `will-change` on active elements
- Snappy `cubic-bezier(0.16, 1, 0.3, 1)` micro-interactions
- Typewriter dispatch logs

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## ☁ GitHub Pages Deployment

This repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically builds and deploys to GitHub Pages on every push to `main`.

1. Push this project to a GitHub repository.
2. In the repo **Settings → Pages**, set source to **GitHub Actions**.
3. Push to `main` — the workflow builds and deploys automatically.

## 🧱 Tech Stack
- React 18 + Vite 5
- Leaflet.js (interactive map)
- Custom HUD design system (no UI framework)

## 📁 Structure
```
parker-rig-webos/
├── .github/workflows/deploy.yml
├── public/
├── src/
│   ├── components/
│   │   ├── HeaderHUD.jsx
│   │   ├── CrimeMap.jsx
│   │   ├── WebFluidLab.jsx
│   │   ├── SuitDiagnostics.jsx
│   │   ├── TracerRadar.jsx
│   │   └── PanicScreen.jsx
│   ├── styles/
│   │   ├── globals.css
│   │   └── hud.css
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

> 🕸 **With great power comes great responsibility.**
