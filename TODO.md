# PARKER-RIG // Web-OS Build Checklist

## Project Scaffolding
- [x] package.json (React, Vite, Leaflet)
- [x] vite.config.js (base './' for GitHub Pages)
- [x] .github/workflows/deploy.yml (CI/CD auto-deploy)
- [x] index.html (root shell + fonts + favicon)
- [x] public/ (favicon.svg, .nojekyll)

## Core Modules
- [x] Module A: CrimeMap.jsx (Leaflet map, pulse nodes, scanner ticker, dispatch audio)
- [x] Module B: WebFluidLab.jsx (4 sliders, formula status, presets)
- [x] Module C: SuitDiagnostics.jsx (SVG suit, telemetry, ammo, modes)
- [x] Module D: TracerRadar.jsx (rotating radar sweep + target telemetry)
- [x] Module E: PanicScreen.jsx (dummy homework PDF + lo-fi player, Esc hotkey)

## Header & Shell
- [x] HeaderHUD.jsx (clock, power, CRT toggle, panic button)
- [x] App.jsx (tab navigation, background FX, Esc handler)

## Styling
- [x] globals.css (reset, design tokens, fonts)
- [x] hud.css (glass panels, animations, micro-interactions, responsive)

## Build & Deploy
- [x] npm install
- [x] npm run build (verified — dist/ produced)
- [ ] Push to GitHub → GitHub Pages auto-deploy
- [ ] Confirm live site
