import { useState, useEffect, useCallback } from 'react';
import HeaderHUD from './components/HeaderHUD.jsx';
import CrimeMap from './components/CrimeMap.jsx';
import WebFluidLab from './components/WebFluidLab.jsx';
import SuitDiagnostics from './components/SuitDiagnostics.jsx';
import TracerRadar from './components/TracerRadar.jsx';
import PanicScreen from './components/PanicScreen.jsx';

const TABS = [
  { id: 'map', label: 'CRIME SCANNER', icon: '◉' },
  { id: 'lab', label: 'WEB-FLUID LAB', icon: '⚗' },
  { id: 'suit', label: 'SUIT DIAGNOSTICS', icon: '🕸' },
  { id: 'radar', label: 'TRACER RADAR', icon: '◎' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [crtOn, setCrtOn] = useState(true);
  const [panic, setPanic] = useState(false);

  // Esc hotkey toggles panic mode
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setPanic((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('crt-effect', crtOn);
  }, [crtOn]);

  const renderTab = useCallback(() => {
    switch (activeTab) {
      case 'lab':
        return <WebFluidLab />;
      case 'suit':
        return <SuitDiagnostics />;
      case 'radar':
        return <TracerRadar />;
      case 'map':
      default:
        return <CrimeMap />;
    }
  }, [activeTab]);

  return (
    <div className="app">
      {/* Background FX */}
      <div className="bg-stage">
        <div className="bg-grid" />
        <div className="bg-radial" />
      </div>
      <div className="crt-vignette" />

      <HeaderHUD
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={TABS}
        crtOn={crtOn}
        setCrtOn={setCrtOn}
        onPanic={() => setPanic(true)}
      />

      <nav className="tabnav">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            <span style={{ marginRight: 6 }}>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>

      <main className="app-main">
        <div key={activeTab} className="tabview">
          {renderTab()}
        </div>
      </main>

      <footer className="footer">
        PARKER-RIG // WEB-OS • WITH GREAT POWER COMES GREAT RESPONSIBILITY
      </footer>

      {panic && <PanicScreen onClose={() => setPanic(false)} />}
    </div>
  );
}
