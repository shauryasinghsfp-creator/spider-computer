import { useState, useEffect } from 'react';

const TARGETS = [
  { id: 1, name: 'Tracer #04 — Stolen Delivery Truck', dist: 320, sig: -58, angle: 30 },
  { id: 2, name: 'Tracer #11 — Oscorp Asset Move', dist: 540, sig: -72, angle: 120 },
  { id: 3, name: 'Tracer #07 — Purple Gang Vehicle', dist: 780, sig: -81, angle: 200 },
  { id: 4, name: 'Tracer #19 — Rooftop Contact', dist: 150, sig: -44, angle: 300 },
];

export default function TracerRadar() {
  const [targets, setTargets] = useState(TARGETS);

  // Simulate drifting telemetry
  useEffect(() => {
    const id = setInterval(() => {
      setTargets((prev) =>
        prev.map((t) => ({
          ...t,
          dist: Math.max(40, Math.min(900, t.dist + (Math.random() - 0.5) * 12)),
          sig: Math.max(-90, Math.min(-35, t.sig + (Math.random() - 0.5) * 2)),
        }))
      );
    }, 1500);
    return () => clearInterval(id);
  }, []);

  // Convert polar to cartesian for radar blips
  const blips = targets.map((t) => {
    const radius = (t.dist / 900) * 130; // max 130px of 170 radius
    const rad = (t.angle * Math.PI) / 180;
    return {
      ...t,
      x: 170 + radius * Math.cos(rad),
      y: 170 + radius * Math.sin(rad),
    };
  });

  return (
    <div className="radar-layout">
      <div className="panel">
        <div className="panel-title">
          <span className="corner" /> SPIDER-TRACER RADAR — 360° SWEEP
        </div>
        <div className="radar-stage">
          <div className="radar-disc">
            <div className="radar-sweep" />
            <div className="radar-cross" />
            {blips.map((b) => (
              <div
                key={b.id}
                className="radar-blip"
                style={{ left: b.x, top: b.y }}
                title={`${b.name} — ${b.dist}m`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-title">
          <span className="corner" /> ACTIVE TARGET TELEMETRY
        </div>
        <div className="target-list">
          {targets
            .slice()
            .sort((a, b) => a.dist - b.dist)
            .map((t) => (
              <div key={t.id} className="target-row">
                <div className="dot" />
                <div className="info">
                  <div className="t">{t.name}</div>
                  <div className="d">
                    {t.dist.toFixed(0)} m • bearing {t.angle}°
                  </div>
                </div>
                <div className="sig">{t.sig.toFixed(0)} dBm</div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
