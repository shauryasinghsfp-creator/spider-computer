import { useState, useEffect } from 'react';

const MODES = {
  classic: { label: 'STANDARD CLASSIC', color: 'var(--spider-red)', glow: 'rgba(230,36,41,0.5)' },
  stealth: { label: 'STEALTH MODE', color: '#3a3f4a', glow: 'rgba(90,100,120,0.5)' },
  iron: { label: 'STARK TECH / IRON SPIDER', color: 'var(--cyber-blue)', glow: 'rgba(0,240,255,0.5)' },
};

export default function SuitDiagnostics() {
  const [mode, setMode] = useState('classic');
  const [kevlar, setKevlar] = useState(96);
  const [thermal, setThermal] = useState(72);
  const [lens, setLens] = useState('AUTO-FOCUS');
  const [ammo, setAmmo] = useState({ left: 42, right: 38 });

  // Simulated telemetry drift
  useEffect(() => {
    const id = setInterval(() => {
      setKevlar((k) => Math.max(60, Math.min(100, k + (Math.random() - 0.5) * 0.6)));
      setThermal((t) => Math.max(55, Math.min(95, t + (Math.random() - 0.5) * 1.2)));
    }, 700);
    return () => clearInterval(id);
  }, []);

  const lenseModes = ['AUTO-FOCUS', 'WIDE-ANGLE', 'NIGHT-VISION', 'HOLO-UI'];
  const cycleLens = () => {
    setLens((l) => lenseModes[(lenseModes.indexOf(l) + 1) % lenseModes.length]);
  };

  const active = MODES[mode];

  return (
    <>
      <div className="suit-layout">
        <div className="panel">
          <div className="panel-title">
            <span className="corner" /> SPIDER-SUIT TELEMETRY — {active.label}
          </div>
          <div className="suit-stage">
            <svg className="suit-svg" viewBox="0 0 220 420" fill="none">
              {/* Head */}
              <ellipse
                className="suit-part"
                cx="110"
                cy="40"
                rx="42"
                ry="48"
                fill={active.color}
                style={{ filter: `drop-shadow(0 0 12px ${active.glow})` }}
              />
              {/* Eyes */}
              <path className="suit-part" d="M78 30 Q110 50 142 30 Q130 66 110 66 Q90 66 78 30Z" fill="var(--web-white)" />
              {/* Torso */}
              <path
                className="suit-part"
                d="M110 95 L150 140 L150 200 L70 200 L70 140 Z"
                fill={active.color}
                style={{ filter: `drop-shadow(0 0 12px ${active.glow})` }}
              />
              {/* Spider emblem */}
              <path
                className="suit-part"
                d="M110 120 L104 116 L110 112 L116 116 Z M110 112 L110 150 M110 130 L96 138 M110 130 L124 138 M110 140 L98 150 M110 140 L122 150"
                stroke="var(--web-white)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              {/* Arms */}
              <path className="suit-part" d="M150 140 L186 120 L186 220 L150 200 Z" fill={active.color} />
              <path className="suit-part" d="M70 140 L34 120 L34 220 L70 200 Z" fill={active.color} />
              {/* Legs */}
              <path className="suit-part" d="M110 200 L130 300 L98 300 L110 200 Z" fill={active.color} />
              <path className="suit-part" d="M110 200 L150 300 L135 300 L110 200 Z" fill={active.color} />
              <path className="suit-part" d="M110 200 L70 300 L85 300 L110 200 Z" fill={active.color} />
              {/* Web lines on torso */}
              <path
                className="suit-part"
                d="M110 100 L110 95 M90 130 L70 130 M130 130 L150 130 M95 160 L78 160 M125 160 L142 160"
                stroke="var(--web-white)"
                strokeWidth="2"
                opacity="0.5"
              />
            </svg>
          </div>
        </div>

        <div>
          <div className="panel">
            <div className="panel-title">
              <span className="corner" /> DIAGNOSTIC READOUTS
            </div>
            <div className="telemetry-list">
              <div className="tele-row">
                <span className="k">KEVLAR WEAVE INTEGRITY</span>
                <span className={`v ${kevlar < 80 ? 'warn' : ''} ${kevlar < 70 ? 'crit' : ''}`}>
                  {kevlar.toFixed(1)}%
                </span>
              </div>
              <div className="tele-row">
                <span className="k">THERMAL REGULATION</span>
                <span className={`v ${thermal < 60 ? 'warn' : ''}`}>{thermal.toFixed(1)}°C</span>
              </div>
              <div className="tele-row">
                <span className="k">LENS APERTURE MODE</span>
                <span className="v" style={{ cursor: 'pointer' }} onClick={cycleLens} title="Click to cycle">
                  {lens} ⟳
                </span>
              </div>
              <div className="tele-row">
                <span className="k">NANO-OS</span>
                <span className="v">v2.4.1</span>
              </div>
            </div>
          </div>

          <div className="panel" style={{ marginTop: 20 }}>
            <div className="panel-title">
              <span className="corner" /> WEB-SHOOTER AMMO
            </div>
            <div style={{ padding: 16 }}>
              <div className="ammo">
                <div className="ammo-cell">
                  <div className="n">{ammo.left}</div>
                  <div className="l">LEFT CARTRIDGE</div>
                </div>
                <div className="ammo-cell">
                  <div className="n">{ammo.right}</div>
                  <div className="l">RIGHT CARTRIDGE</div>
                </div>
              </div>
              <div style={{ marginTop: 12, fontFamily: 'var(--font-tech)', fontSize: 11, opacity: 0.5, textAlign: 'center' }}>
                CARTRIDGES: NON-LETHAL • IMPACT • TASER
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="panel" style={{ marginTop: 20 }}>
        <div className="panel-title">
          <span className="corner" /> SUIT MODE SELECTOR
        </div>
        <div className="mode-row">
          {Object.entries(MODES).map(([key, m]) => (
            <button
              key={key}
              className={`mode-btn ${mode === key ? 'active' : ''}`}
              onClick={() => setMode(key)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
