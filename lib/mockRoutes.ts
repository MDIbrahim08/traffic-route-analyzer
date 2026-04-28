// 🗺️ Bangalore Smart Route Optimizer - Mock Data & ML Utilities

export type TrafficLevel = "Low" | "Medium" | "High" | "Critical";

export interface RouteSegment {
  name: string;
  distance: number; // km
  trafficLevel: TrafficLevel;
  speedKmh: number;
  incidents: number;
}

export interface Route {
  id: string;
  name: string;
  via: string;
  totalDistanceKm: number;
  estimatedMinutes: number;
  trafficLevel: TrafficLevel;
  congestionScore: number; // 0–100, higher = worse
  segments: RouteSegment[];
  isRecommended: boolean;
  delayMinutes: number;
  fuelEfficiencyScore: number; // 0–100, higher = better
  mlConfidence: number; // %
  color: string;
  description: string;
}

export interface RouteRequest {
  source: string;
  destination: string;
  departureTime?: string;
  preference: "fastest" | "least-traffic" | "shortest";
}

// ─── Known Bangalore Locations ────────────────────────────────────────────────
export const BANGALORE_LOCATIONS = [
  "Silk Board",
  "Electronic City",
  "Whitefield",
  "Hebbal",
  "KR Puram",
  "Marathahalli",
  "Koramangala",
  "Indiranagar",
  "MG Road",
  "Bannerghatta Road",
  "Jayanagar",
  "JP Nagar",
  "HSR Layout",
  "BTM Layout",
  "Yelahanka",
  "Peenya",
  "Rajajinagar",
  "Malleswaram",
  "Yeshwantpur",
  "Mysuru Road",
  "Tumkur Road",
  "Old Airport Road",
  "Outer Ring Road",
  "NICE Road",
  "Kanakapura Road",
  "Bannerghatta",
  "Sarjapur Road",
  "Nagawara",
  "Banaswadi",
  "Devanahalli",
];

// ─── Traffic Level Colors ──────────────────────────────────────────────────────
export function trafficLevelColor(level: TrafficLevel): string {
  const map: Record<TrafficLevel, string> = {
    Low: "#10B981",
    Medium: "#F59E0B",
    High: "#EF4444",
    Critical: "#DC2626",
  };
  return map[level];
}

export function trafficLevelBg(level: TrafficLevel): string {
  const map: Record<TrafficLevel, string> = {
    Low: "rgba(16,185,129,0.12)",
    Medium: "rgba(245,158,11,0.12)",
    High: "rgba(239,68,68,0.12)",
    Critical: "rgba(220,38,38,0.18)",
  };
  return map[level];
}

// ─── ML Simulation Engine ──────────────────────────────────────────────────────

function getHourFactor(hour: number): number {
  // Peak hours: 8–10 AM and 5–8 PM
  if ((hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 20)) return 1.6;
  if ((hour >= 7 && hour < 8) || (hour >= 10 && hour <= 11)) return 1.25;
  if (hour >= 23 || hour < 6) return 0.5;
  return 1.0;
}

function classifyTraffic(congestion: number): TrafficLevel {
  if (congestion < 25) return "Low";
  if (congestion < 55) return "Medium";
  if (congestion < 80) return "High";
  return "Critical";
}

function mlPredictCongestion(
  via: string,
  distance: number,
  hourFactor: number
): number {
  // Simulate RF regression output + ANN classification + K-Means cluster scoring
  const knownCongested = ["Silk Board", "KR Puram", "Hebbal", "Marathahalli", "Electronic City"];
  const baseScore = knownCongested.some((s) => via.includes(s)) ? 55 : 30;
  const noise = (Math.random() * 20) - 10;
  const distancePenalty = Math.min(distance * 1.2, 15);
  return Math.min(100, Math.max(0, baseScore * hourFactor * 0.7 + distancePenalty + noise));
}

// ─── Route Generation Engine ───────────────────────────────────────────────────

function generateSegments(
  via: string,
  totalKm: number,
  hourFactor: number
): RouteSegment[] {
  const parts = via.split(" → ");
  const segCount = Math.max(parts.length, 2);
  const segKm = totalKm / segCount;

  return parts.map((name) => {
    const cong = mlPredictCongestion(name, segKm, hourFactor);
    const speed = Math.max(8, 60 - cong * 0.5);
    return {
      name,
      distance: parseFloat(segKm.toFixed(1)),
      trafficLevel: classifyTraffic(cong),
      speedKmh: Math.round(speed),
      incidents: cong > 70 ? Math.floor(Math.random() * 2) + 1 : 0,
    };
  });
}

export function generateRoutes(req: RouteRequest): Route[] {
  const now = new Date();
  const hour = req.departureTime
    ? parseInt(req.departureTime.split(":")[0])
    : now.getHours();
  const hourFactor = getHourFactor(hour);

  // Generate 3 plausible routes between source and destination
  const routeTemplates = [
    {
      id: "route-a",
      name: "Route A – Outer Ring Road",
      via: `${req.source} → Outer Ring Road → ${req.destination}`,
      baseKm: 18.5,
      color: "#3B82F6",
      description: "Highway bypass via ORR, best for long distance travel",
    },
    {
      id: "route-b",
      name: "Route B – Inner City Direct",
      via: `${req.source} → MG Road → ${req.destination}`,
      baseKm: 14.2,
      color: "#8B5CF6",
      description: "Shorter city-center route through MG Road corridor",
    },
    {
      id: "route-c",
      name: "Route C – NICE Road Bypass",
      via: `${req.source} → NICE Road → Bannerghatta → ${req.destination}`,
      baseKm: 22.1,
      color: "#10B981",
      description: "Longer but typically traffic-free expressway option",
    },
  ];

  const routes: Route[] = routeTemplates.map((tmpl, idx) => {
    const distanceVariation = (Math.random() * 3) - 1;
    const km = parseFloat((tmpl.baseKm + distanceVariation).toFixed(1));
    const congestion = mlPredictCongestion(tmpl.via, km, hourFactor);
    const level = classifyTraffic(congestion);
    const avgSpeed = Math.max(8, 55 - congestion * 0.45);
    const travelHrs = km / avgSpeed;
    const travelMin = Math.round(travelHrs * 60);
    const segments = generateSegments(tmpl.via, km, hourFactor);
    const delayMin = Math.round((congestion / 100) * 15);
    const fuelScore = Math.round(100 - congestion * 0.6 - (km * 0.5));
    const confidence = Math.round(78 + Math.random() * 18);

    return {
      id: tmpl.id,
      name: tmpl.name,
      via: tmpl.via,
      totalDistanceKm: km,
      estimatedMinutes: travelMin,
      trafficLevel: level,
      congestionScore: Math.round(congestion),
      segments,
      isRecommended: false,
      delayMinutes: delayMin,
      fuelEfficiencyScore: Math.max(20, Math.min(100, fuelScore)),
      mlConfidence: confidence,
      color: tmpl.color,
      description: tmpl.description,
    };
  });

  // ML Ranking: score based on preference
  const ranked = routes
    .map((r) => {
      let score = 0;
      if (req.preference === "fastest") score = -r.estimatedMinutes;
      else if (req.preference === "least-traffic") score = -r.congestionScore;
      else score = -r.totalDistanceKm; // shortest
      return { ...r, _score: score };
    })
    .sort((a, b) => b._score - a._score);

  ranked[0].isRecommended = true;
  return ranked;
}

// ─── Suggested Departure Times ─────────────────────────────────────────────────
export function getSuggestedDepartureTimes(): { time: string; label: string; trafficLevel: TrafficLevel }[] {
  return [
    { time: "06:30", label: "Early Morning", trafficLevel: "Low" },
    { time: "08:00", label: "Morning Peak", trafficLevel: "Critical" },
    { time: "11:00", label: "Mid Morning", trafficLevel: "Medium" },
    { time: "13:30", label: "Afternoon", trafficLevel: "Low" },
    { time: "17:30", label: "Evening Peak", trafficLevel: "High" },
    { time: "20:30", label: "Late Evening", trafficLevel: "Medium" },
    { time: "22:30", label: "Night", trafficLevel: "Low" },
  ];
}
