"use client"

import { BarChart3, Layers, Network, TrendingUp, Navigation, ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: BarChart3,
    title: "Traffic Volume Prediction",
    description: "Random Forest regression model trained on historical Bangalore traffic data to predict vehicle counts with high accuracy.",
    href: "/predict-volume",
    tag: "RF Regression",
  },
  {
    icon: Layers,
    title: "Congestion Classification",
    description: "ANN-based classification engine that categorizes road segments into Low, Medium, High, and Critical congestion levels.",
    href: "/predict-category",
    tag: "Neural Network",
  },
  {
    icon: Network,
    title: "Traffic Cluster Analysis",
    description: "K-Means clustering identifies spatial traffic patterns and groups similar road nodes for smarter urban planning.",
    href: "/clusters",
    tag: "K-Means",
  },
  {
    icon: TrendingUp,
    title: "7-Day Traffic Forecast",
    description: "LSTM sequence model forecasts daily traffic trends for the coming week using temporal patterns and seasonality.",
    href: "/forecast",
    tag: "LSTM",
  },
];

export default function Home() {
  return (
    <div style={{ background: '#000', minHeight: '100vh', paddingTop: '44px', color: '#f5f5f7', fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif' }}>

      {/* ─── Hero ─────────────────────────────────────────────────────── */}
      <section style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '80px 24px 80px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>

          {/* Badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 100, padding: '6px 16px', marginBottom: 32 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#34d399', display: 'inline-block' }} />
            <span style={{ fontSize: 12, color: '#86868b', fontWeight: 500, letterSpacing: '0.06em' }}>Bangalore Smart City Platform</span>
          </div>

          {/* Title */}
          <h1 style={{ fontSize: 44, fontWeight: 700, color: '#f5f5f7', lineHeight: 1.1, letterSpacing: '-0.025em', marginBottom: 18 }}>
            Smart Traffic Analytics
          </h1>

          {/* Subtitle */}
          <p style={{ fontSize: 17, color: '#86868b', maxWidth: 540, margin: '0 auto 36px', lineHeight: 1.65 }}>
            A unified machine learning platform to predict, classify, and optimize urban traffic flow across Bangalore's road network.
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            <Link href="/dashboard" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#0071e3', color: '#fff', fontSize: 15, fontWeight: 500, padding: '10px 24px', borderRadius: 100, textDecoration: 'none' }}>
              Open Dashboard
            </Link>
            <Link href="/route-optimizer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.06)', color: '#f5f5f7', border: '1px solid rgba(255,255,255,0.12)', fontSize: 15, fontWeight: 500, padding: '10px 24px', borderRadius: 100, textDecoration: 'none' }}>
              <Navigation style={{ width: 15, height: 15 }} /> Route Optimizer
            </Link>
          </div>

          {/* Highlights */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px 32px', marginTop: 40 }}>
            {["Real-time Bangalore traffic analysis", "4 integrated ML models", "ML-powered route optimization", "Interactive visualizations"].map(h => (
              <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: '#86868b' }}>
                <CheckCircle style={{ width: 13, height: 13, color: '#34d399', flexShrink: 0 }} />
                {h}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features Grid ────────────────────────────────────────────── */}
      <section style={{ padding: '72px 24px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          {/* Section header */}
          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 28, fontWeight: 600, color: '#f5f5f7', letterSpacing: '-0.02em', marginBottom: 8 }}>ML Model Suite</h2>
            <p style={{ fontSize: 15, color: '#86868b' }}>Four specialized ML models working together to deliver comprehensive traffic intelligence.</p>
          </div>

          {/* 2-column grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {features.map(({ icon: Icon, title, description, href, tag }) => (
              <Link
                key={href}
                href={href}
                style={{ textDecoration: 'none', background: '#111', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '32px', display: 'flex', flexDirection: 'column', gap: 12, transition: 'border-color 0.2s', color: 'inherit' }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon style={{ width: 18, height: 18, color: '#86868b' }} />
                  </div>
                  <span style={{ fontSize: 11, color: '#86868b', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '4px 10px', borderRadius: 100, fontWeight: 500 }}>
                    {tag}
                  </span>
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: '#f5f5f7', marginBottom: 8, letterSpacing: '-0.01em' }}>{title}</h3>
                  <p style={{ fontSize: 13, color: '#86868b', lineHeight: 1.6 }}>{description}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#0071e3', marginTop: 8 }}>
                  Open module <ArrowRight style={{ width: 13, height: 13 }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Route Optimizer Banner ───────────────────────────────────── */}
      <section style={{ padding: '0 24px 72px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 28, padding: '48px 52px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 40, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: '#0071e3', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>New Feature</p>
              <h2 style={{ fontSize: 30, fontWeight: 600, color: '#f5f5f7', letterSpacing: '-0.02em', marginBottom: 12, lineHeight: 1.2 }}>Smart Route Optimizer</h2>
              <p style={{ fontSize: 15, color: '#86868b', lineHeight: 1.65, marginBottom: 24, maxWidth: 400 }}>
                Combines RF, ANN and K-Means models to analyze traffic segments and rank the optimal routes between any two points in Bangalore.
              </p>
              <Link href="/route-optimizer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#0071e3', color: '#fff', fontSize: 15, fontWeight: 500, padding: '10px 24px', borderRadius: 100, textDecoration: 'none' }}>
                Get Directions <ArrowRight style={{ width: 15, height: 15 }} />
              </Link>
            </div>

            <div style={{ width: 120, height: 120, borderRadius: 28, background: 'rgba(0,113,227,0.08)', border: '1px solid rgba(0,113,227,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Navigation style={{ width: 52, height: 52, color: '#0071e3' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ───────────────────────────────────────────────────── */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '28px 24px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <p style={{ fontSize: 12, color: '#424245' }}>© 2026 Traffic AI — Bangalore Smart City Initiative</p>
          <div style={{ display: 'flex', gap: 24 }}>
            <Link href="/about" style={{ fontSize: 12, color: '#86868b', textDecoration: 'none' }}>About</Link>
            <Link href="/dashboard" style={{ fontSize: 12, color: '#86868b', textDecoration: 'none' }}>Dashboard</Link>
            <Link href="/route-optimizer" style={{ fontSize: 12, color: '#86868b', textDecoration: 'none' }}>Route Optimizer</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
