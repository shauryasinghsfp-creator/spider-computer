import { useState, useEffect } from 'react';

export default function HeaderHUD({ activeTab, setActiveTab, tabs, crtOn, setCrtOn, onPanic }) {
  const [clock, setClock] = useState('');
  const [power, setPower] = useState(100);
  const [sysStatus, setSysStatus] = useState('ONLINE');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Simulated power drain
  useEffect(() => {
    const id = setInterval(() => {
      setPower((p) => {
        const next = p - 0.05;
        if (next <= 0) {
          setSysStatus('RECALIBRATING');
          return 100;
        }
        setSysStatus('ONLINE');
        return next;
      });
    }, 500);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="topbar">
      <div className="brand">
        <div className="badge">🕷</div>
        <div>
          PARKER-RIG <span className="accent">//</span> WEB-OS
          <div style={{ fontSize: 8, letterSpacing: 3, opacity: 0.5 }}>SCAVENGED STARK-TECH</div>
        </div>
      </div>

      <div className="topbar-stats">
        <div className="stat">
          <div className="lbl">CLOCK</div>
          <div className="val">{clock}</div>
        </div>
        <div className="stat">
          <div className="lbl">SECTOR</div>
          <div className="val">NYC-05</div>
        </div>
        <div className="stat">
          <div className="lbl">POWER</div>
          <div className="val">{power.toFixed(1)}%</div>
        </div>
        <div className="stat">
          <div className="lbl">SYSTEM</div>
          <div className="val" style={sysStatus !== 'ONLINE' ? { color: 'var(--warning-gold)' } : {}}>
            {sysStatus}
          </div>
        </div>
      </div>

      <div className="topbar-actions">
        <button
          className={`hud-btn ${crtOn ? 'active' : ''}`}
          onClick={() => setCrtOn((v) => !v)}
          title="Toggle scanline CRT effect"
        >
          CRT
        </button>
        <button
          className="panic-btn"
          onClick={onPanic}
          title="Panic Protocol — hide crime interface"
        >
          <span>⚠</span> PANIC
        </button>
      </div>
    </header>
  );
}
