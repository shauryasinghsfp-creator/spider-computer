import { useState, useMemo } from 'react';

const PRESETS = {
  'NON-LETHAL': { tensile: 62, viscosity: 40, dissolution: 10, elasticity: 72 },
  'IMPACT WEB': { tensile: 88, viscosity: 65, dissolution: 6, elasticity: 55 },
  'TASER WEB': { tensile: 45, viscosity: 30, dissolution: 4, elasticity: 90 },
  'RAPID SET': { tensile: 70, viscosity: 20, dissolution: 2, elasticity: 60 },
};

const SLIDERS = [
  { key: 'tensile', label: 'TENSILE STRENGTH', unit: 'MPa', min: 0, max: 100 },
  { key: 'viscosity', label: 'VISCOSITY', unit: 'cP', min: 0, max: 100 },
  { key: 'dissolution', label: 'DISSOLUTION RATE', unit: 'HR', min: 0, max: 100 },
  { key: 'elasticity', label: 'ELASTICITY INDEX', unit: '%', min: 0, max: 100 },
];

export default function WebFluidLab() {
  const [formula, setFormula] = useState({ tensile: 62, viscosity: 40, dissolution: 10, elasticity: 72 });

  const set = (key) => (e) => setFormula((f) => ({ ...f, [key]: Number(e.target.value) }));

  const status = useMemo(() => {
    const { tensile, viscosity, dissolution, elasticity } = formula;
    // Danger / instability detection
    if (dissolution > 85 || viscosity > 90 || (tensile > 90 && viscosity < 15) || elasticity > 95) {
      return { name: 'FORMULA INSTABILITY / EXPLOSION RISK!', cls: 'formula-danger', color: 'var(--danger)' };
    }
    if (elasticity > 70 && viscosity < 45) {
      return { name: 'TASER WEB', cls: 'formula-taser', color: 'var(--warning-gold)' };
    }
    if (tensile > 72 && viscosity > 55) {
      return { name: 'IMPACT WEB', cls: 'formula-impact', color: 'var(--cyber-blue)' };
    }
    return { name: 'NON-LETHAL WEBBING', cls: 'formula-stable', color: 'var(--ok)' };
  }, [formula]);

  const loadPreset = (name) => setFormula(PRESETS[name]);

  // gauge ring gradient
  const mid = (formula.tensile + formula.elasticity) / 2;
  const gaugeColor = status.color;

  return (
    <>
      <div className="lab-layout">
        <div className="panel">
          <div className="panel-title">
            <span className="corner" /> WEB-FLUID CHEMICAL SYNTHESIZER
          </div>
          <div className="slider-group">
            {SLIDERS.map((s) => (
              <div className="slider-row" key={s.key}>
                <div className="head">
                  <span>{s.label}</span>
                  <span className="uo">
                    {formula[s.key]} {s.unit}
                  </span>
                </div>
                <input type="range" min={s.min} max={s.max} value={formula[s.key]} onChange={set(s.key)} />
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">
            <span className="corner" /> FORMULA STATUS
          </div>
          <div className="formula-status">
            <div
              className="gauge"
              style={{ background: `conic-gradient(${gaugeColor} ${mid * 3.6}deg, rgba(255,255,255,0.08) 0deg)` }}
            >
              <div className="core" style={{ color: gaugeColor }}>
                {Math.round(mid)}
              </div>
            </div>
            <div className="formula-label">CURRENT FORMULA</div>
            <div className={`formula-name ${status.cls}`}>{status.name}</div>
          </div>
        </div>
      </div>

      <div className="panel" style={{ marginTop: 20 }}>
        <div className="panel-title">
          <span className="corner" /> QUICK PRESETS
        </div>
        <div className="presets">
          {Object.keys(PRESETS).map((name) => (
            <button key={name} className="preset-btn" onClick={() => loadPreset(name)}>
              LOAD: {name}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
