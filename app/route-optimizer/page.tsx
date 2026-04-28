"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Navigation, MapPin, Clock, Fuel,
  AlertTriangle, ChevronDown, ChevronUp, Loader2, RotateCcw, Route, Zap, Star,
} from "lucide-react";
import {
  BANGALORE_LOCATIONS,
  trafficLevelColor,
  trafficLevelBg,
  getSuggestedDepartureTimes,
  type Route as RouteType,
  type TrafficLevel,
} from "@/lib/mockRoutes";

// ─── Traffic Badge ─────────────────────────────────────────────────────────────
function TrafficBadge({ level }: { level: TrafficLevel }) {
  return (
    <span style={{
      fontSize: 11,
      fontWeight: 600,
      padding: '3px 10px',
      borderRadius: 100,
      background: trafficLevelBg(level),
      color: trafficLevelColor(level),
      border: '1px solid rgba(255,255,255,0.08)',
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
    }}>
      {level}
    </span>
  );
}

// ─── Congestion Bar ────────────────────────────────────────────────────────────
function CongestionBar({ score, color }: { score: number; color: string }) {
  return (
    <div style={{ width: '100%', height: 5, background: 'rgba(255,255,255,0.06)', borderRadius: 99, overflow: 'hidden' }}>
      <div style={{ width: `${score}%`, height: '100%', background: color, borderRadius: 99, transition: 'width 1s ease' }} />
    </div>
  );
}

// ─── Route Card ────────────────────────────────────────────────────────────────
function RouteCard({ route, rank }: { route: RouteType; rank: number }) {
  const [expanded, setExpanded] = useState(false);
  const congColor = trafficLevelColor(route.trafficLevel);

  const metrics = [
    { label: "ETA", value: `${route.estimatedMinutes} min`, icon: Clock },
    { label: "Distance", value: `${route.totalDistanceKm} km`, icon: MapPin },
    { label: "Delay", value: `+${route.delayMinutes} min`, icon: AlertTriangle },
    { label: "Efficiency", value: `${route.fuelEfficiencyScore}%`, icon: Fuel },
  ];

  return (
    <div style={{
      background: route.isRecommended ? 'rgba(255,255,255,0.04)' : '#111',
      border: `1px solid ${route.isRecommended ? 'rgba(0,113,227,0.3)' : 'rgba(255,255,255,0.08)'}`,
      borderRadius: 20,
      overflow: 'hidden',
    }}>
      <div style={{ padding: '28px 32px' }}>
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20, gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: `${route.color}22`,
              border: `1px solid ${route.color}44`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, fontWeight: 700, color: route.color, flexShrink: 0
            }}>
              {rank}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: '#f5f5f7', margin: 0, letterSpacing: '-0.01em' }}>{route.name}</h3>
                {route.isRecommended && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 10, fontWeight: 600, color: '#0071e3', background: 'rgba(0,113,227,0.1)', border: '1px solid rgba(0,113,227,0.2)', padding: '2px 8px', borderRadius: 100, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    <Star style={{ width: 10, height: 10 }} /> Best
                  </span>
                )}
              </div>
              <p style={{ fontSize: 12, color: '#86868b', marginTop: 3 }}>{route.description}</p>
            </div>
          </div>
          <TrafficBadge level={route.trafficLevel} />
        </div>

        {/* Via */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '8px 14px', marginBottom: 20, border: '1px solid rgba(255,255,255,0.06)' }}>
          <Route style={{ width: 13, height: 13, color: '#86868b', flexShrink: 0 }} />
          <span style={{ fontSize: 13, color: '#86868b' }}>{route.via}</span>
        </div>

        {/* Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
          {metrics.map(({ label, value, icon: Icon }) => (
            <div key={label} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '12px 14px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p style={{ fontSize: 10, color: '#86868b', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 500 }}>{label}</p>
              <p style={{ fontSize: 17, fontWeight: 600, color: '#f5f5f7' }}>{value}</p>
            </div>
          ))}
        </div>

        {/* Congestion */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 12, color: '#86868b' }}>Congestion Score</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: congColor }}>{route.congestionScore}%</span>
          </div>
          <CongestionBar score={route.congestionScore} color={congColor} />
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Zap style={{ width: 13, height: 13, color: '#86868b' }} />
            <span style={{ fontSize: 12, color: '#86868b' }}>ML Confidence: {route.mlConfidence}%</span>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#0071e3', background: 'transparent', border: 'none', cursor: 'pointer', padding: '6px 0' }}
          >
            {expanded ? 'Hide Details' : 'View Breakdown'}
            {expanded ? <ChevronUp style={{ width: 13, height: 13 }} /> : <ChevronDown style={{ width: 13, height: 13 }} />}
          </button>
        </div>

        {/* Expandable Segments */}
        {expanded && (
          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {route.segments.map((seg, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: '12px 16px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: trafficLevelColor(seg.trafficLevel), flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 500, color: '#f5f5f7' }}>{seg.name}</p>
                    <p style={{ fontSize: 11, color: '#86868b' }}>{seg.distance} km</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#f5f5f7' }}>{seg.speedKmh} km/h</p>
                    <p style={{ fontSize: 10, color: '#86868b' }}>avg speed</p>
                  </div>
                  <TrafficBadge level={seg.trafficLevel} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function RouteOptimizerPage() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [preference, setPreference] = useState<"fastest" | "least-traffic" | "shortest">("fastest");
  const [loading, setLoading] = useState(false);
  const [routes, setRoutes] = useState<RouteType[]>([]);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const suggestedTimes = getSuggestedDepartureTimes();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!source || !destination) { setError("Please select both locations."); return; }
    if (source === destination) { setError("Source and destination must differ."); return; }
    setError(""); setLoading(true); setRoutes([]); setSearched(false);
    try {
      const res = await fetch("/api/route-optimizer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source, destination, departureTime, preference }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Optimization failed");
      setRoutes(data.routes);
      setSearched(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 12,
    color: '#f5f5f7',
    fontSize: 15,
    padding: '11px 16px',
    outline: 'none',
    fontFamily: 'inherit',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: 11,
    fontWeight: 500,
    color: '#86868b',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    marginBottom: 8,
  };

  return (
    <div style={{ background: '#000', minHeight: '100vh', paddingTop: '44px', fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif' }}>
      <div style={{ maxWidth: 880, margin: '0 auto', padding: '56px 24px 80px' }}>

        {/* Page Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,113,227,0.1)', border: '1px solid rgba(0,113,227,0.2)', borderRadius: 100, padding: '5px 14px', marginBottom: 16 }}>
            <Navigation style={{ width: 13, height: 13, color: '#0071e3' }} />
            <span style={{ fontSize: 12, color: '#0071e3', fontWeight: 500 }}>AI-Powered Routing</span>
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.025em', marginBottom: 8 }}>Route Optimizer</h1>
          <p style={{ fontSize: 15, color: '#86868b', maxWidth: 520, lineHeight: 1.6 }}>
            ML models analyze real-time traffic segments across Bangalore to rank and compare optimal routes for your journey.
          </p>
        </div>

        {/* Form Card */}
        <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '32px', marginBottom: 40 }}>
          <form onSubmit={handleSubmit}>
            {/* Locations row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
              <div>
                <label style={labelStyle}>From</label>
                <input
                  list="source-list"
                  value={source}
                  onChange={e => setSource(e.target.value)}
                  placeholder="e.g. Silk Board"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>To</label>
                <input
                  list="dest-list"
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  placeholder="e.g. Whitefield"
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Time & Preference row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
              <div>
                <label style={labelStyle}>Departure Time</label>
                <input
                  type="time"
                  value={departureTime}
                  onChange={e => setDepartureTime(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Optimize For</label>
                <select
                  value={preference}
                  onChange={e => setPreference(e.target.value as any)}
                  style={{ ...inputStyle, appearance: 'none' }}
                >
                  <option value="fastest">Fastest Route</option>
                  <option value="least-traffic">Least Traffic</option>
                  <option value="shortest">Shortest Distance</option>
                </select>
              </div>
            </div>

            {/* Suggested times */}
            <div style={{ marginBottom: 28 }}>
              <label style={labelStyle}>Suggested Departure Windows</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {suggestedTimes.map(t => (
                  <button
                    key={t.time}
                    type="button"
                    onClick={() => setDepartureTime(t.time)}
                    style={{
                      fontSize: 12,
                      padding: '6px 14px',
                      borderRadius: 100,
                      border: '1px solid',
                      borderColor: departureTime === t.time ? '#0071e3' : 'rgba(255,255,255,0.1)',
                      background: departureTime === t.time ? 'rgba(0,113,227,0.15)' : 'rgba(255,255,255,0.04)',
                      color: departureTime === t.time ? '#0071e3' : '#86868b',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    {t.time} · {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit row */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, gap: 16 }}>
              {error && <p style={{ fontSize: 13, color: '#ff453a', flex: 1 }}>⚠ {error}</p>}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' }}>
                {searched && (
                  <button type="button" onClick={() => { setSearched(false); setRoutes([]); }}
                    style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: '#86868b', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, padding: '10px 16px', cursor: 'pointer', fontFamily: 'inherit' }}>
                    <RotateCcw style={{ width: 14, height: 14 }} /> Reset
                  </button>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#0071e3', color: '#fff', fontSize: 15, fontWeight: 500, padding: '10px 28px', borderRadius: 12, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, fontFamily: 'inherit' }}
                >
                  {loading ? <><Loader2 style={{ width: 16, height: 16 }} /> Calculating…</> : 'Find Best Routes'}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Results */}
        {searched && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 600, color: '#f5f5f7', letterSpacing: '-0.02em' }}>Route Options</h2>
                <p style={{ fontSize: 13, color: '#86868b', marginTop: 4 }}>{source} → {destination} · {routes.length} routes analyzed</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#34d399' }} />
                <span style={{ fontSize: 12, color: '#86868b' }}>ML computation complete</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {routes.map((route, i) => (
                <RouteCard key={route.id} route={route} rank={i + 1} />
              ))}
            </div>
          </div>
        )}

        <datalist id="source-list">{BANGALORE_LOCATIONS.map(l => <option key={l} value={l} />)}</datalist>
        <datalist id="dest-list">{BANGALORE_LOCATIONS.map(l => <option key={l} value={l} />)}</datalist>
      </div>
    </div>
  );
}
