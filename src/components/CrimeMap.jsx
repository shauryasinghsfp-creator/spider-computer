import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';

const ALERTS = [
  {
    id: 1,
    title: 'Bank Robbery — Financial District',
    borough: 'Manhattan',
    level: 'high',
    coords: [40.7075, -74.0113],
    time: '00:42:11',
  },
  {
    id: 2,
    title: 'Oscorp Tech Heist — Midtown',
    borough: 'Manhattan',
    level: 'avengers',
    coords: [40.758, -73.9855],
    time: '00:38:04',
  },
  {
    id: 3,
    title: 'Stolen Delivery Truck — Brooklyn',
    borough: 'Brooklyn',
    level: 'moderate',
    coords: [40.6782, -73.9442],
    time: '00:31:27',
  },
  {
    id: 4,
    title: 'Purple-Gang Rooftop Chase — Queens',
    borough: 'Queens',
    level: 'high',
    coords: [40.7282, -73.7949],
    time: '00:25:55',
  },
  {
    id: 5,
    title: 'Vandalism / Bodega Break-In — Bronx',
    borough: 'Bronx',
    level: 'low',
    coords: [40.8448, -73.8648],
    time: '00:19:02',
  },
  {
    id: 6,
    title: 'Cargo Theft at Pier — Staten Island',
    borough: 'Staten Island',
    level: 'moderate',
    coords: [40.5795, -74.1502],
    time: '00:11:48',
  },
];

const DISPATCH_LINES = [
  'UNIT 7 RESPONDING TO BANK ROBBERY — FINANCIAL DISTRICT...',
  'OSCORP HEIST CONFIRMED — REQUIRES AVENGERS-LEVEL BACKUP...',
  'TRACER SIGNAL LOCKED ON STOLEN DELIVERY TRUCK...',
  'ROOFTOP CHASE EN-ROUTE TO QUEENS OVERPASS...',
  'ALL UNITS — BE ADVISED OF THREAT LEVEL 4 ACTIVITY...',
  'SPIDER-SENSE TRIGGERED — UNCERTAIN THREAT VECTOR...',
];

const LEVEL_ORDER = { low: 1, moderate: 2, high: 3, avengers: 4 };

export default function CrimeMap() {
  const mapRef = useRef(null);
  const mapEl = useRef(null);
  const markersRef = useRef({});
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [dispatch, setDispatch] = useState('');
  const lineIdx = useRef(0);

// Init map
  useEffect(() => {
    if (!mapRef.current) {
      const map = L.map(mapEl.current, {
        zoomControl: false,
        tap: true,
        tapTolerance: 15,
      }).setView([40.7128, -74.006], 10);
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      mapRef.current = map;
    }
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Add markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    ALERTS.forEach((a) => {
      const icon = L.divIcon({ className: 'alert-node-wrap', html: '<div class="alert-node"></div>', iconSize: [22, 22], iconAnchor: [11, 11] });
      const marker = L.marker(a.coords, { icon }).addTo(map);
      marker.bindTooltip(a.title, { className: 'hud-tooltip' });
      marker.on('click', () => setSelected(a));
      markersRef.current[a.id] = marker;
    });
    return () => {
      Object.values(markersRef.current).forEach((m) => map.removeLayer(m));
      markersRef.current = {};
    };
  }, []);

  // Typewriter dispatch log
  useEffect(() => {
    let interval;
    const type = () => {
      const line = DISPATCH_LINES[lineIdx.current % DISPATCH_LINES.length];
      lineIdx.current++;
      let i = 0;
      setDispatch('');
      interval = setInterval(() => {
        i++;
        setDispatch(line.slice(0, i));
        if (i >= line.length) clearInterval(interval);
      }, 24);
    };
    type();
    const cycle = setInterval(type, 5200);
    return () => {
      clearInterval(interval);
      clearInterval(cycle);
    };
  }, []);

  const goToAlert = (a) => {
    setSelected(a);
    const map = mapRef.current;
    if (map) map.flyTo(a.coords, 13, { duration: 0.8 });
  };

  const filtered = ALERTS.filter((a) => filter === 'all' || a.level === filter)
    .slice()
    .sort((x, y) => LEVEL_ORDER[y.level] - LEVEL_ORDER[x.level]);

  return (
    <>
      <div className="panel">
        <div className="panel-title">
          <span className="corner" /> NYC CRIME SCANNER & DISPATCH MAP
        </div>
        <div className="map-wrap" ref={mapEl} />
        <div className="dispatch-log">
<span>{'>'} {dispatch}</span>
          <span className="cursor" />
        </div>
      </div>

      <div className="crime-layout">
        <div className="panel">
          <div className="panel-title">
            <span className="corner" /> POLICE SCANNER — LIVE FEED
          </div>
          <div className="threat-filter">
            {['all', 'low', 'moderate', 'high', 'avengers'].map((lvl) => (
              <button
                key={lvl}
                className={`threat-chip ${filter === lvl ? 'active' : ''}`}
                onClick={() => setFilter(lvl)}
              >
                {lvl.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="scanner">
            {filtered.map((a) => (
              <div key={a.id} className="alert-card" onClick={() => goToAlert(a)}>
                <div className={`alert-level ${a.level}`}>{a.level.toUpperCase().slice(0, 4)}</div>
                <div className="alert-info">
                  <div className="t">{a.title}</div>
                  <div className="d">
                    {a.borough} • {a.time} • 40.7128N
                  </div>
                </div>
                <div className="dispatch-wave">
                  <span /><span /><span /><span /><span />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">
            <span className="corner" /> DISPATCH AUDIO — ACTIVE CASE
          </div>
          <div style={{ padding: 20, minHeight: 180 }}>
            {selected ? (
              <>
                <div style={{ fontFamily: 'var(--font-hud)', fontSize: 15, color: 'var(--spider-red)', marginBottom: 8 }}>
                  {selected.title}
                </div>
<div style={{ fontFamily: 'var(--font-tech)', fontSize: 13, opacity: 0.7, marginBottom: 16 }}>
                  Sector: {selected.borough} • Threat: {selected.level.toUpperCase()} • Logged {selected.time}
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 70 }}>
                  {Array.from({ length: 40 }).map((_, i) => (
                    <span
                      key={i}
                      style={{
                        width: 4,
                        background: 'var(--cyber-blue)',
                        height: `${8 + Math.abs(Math.sin(i * 0.7)) * 60}px`,
                        animation: `waveBar 0.9s ease-in-out ${i * 0.03}s infinite`,
                        transformOrigin: 'bottom',
                      }}
                    />
                  ))}
                </div>
                <div style={{ marginTop: 16, fontFamily: 'var(--font-tech)', fontSize: 12, color: 'var(--warning-gold)' }}>
                  [REC] DISPATCH AUDIO STREAMING — LIVE
                </div>
              </>
            ) : (
              <div style={{ fontFamily: 'var(--font-tech)', fontSize: 13, opacity: 0.6, textAlign: 'center', marginTop: 40 }}>
                SELECT AN ALERT CARD TO VIEW DISPATCH AUDIO
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
