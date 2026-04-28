"use client"

import { AlertBanner } from "@/components/AlertBanner"
import { TrendChart } from "@/components/charts/TrendChart"
import { AreaCongestionChart } from "@/components/charts/AreaCongestionChart"
import { WeatherImpactChart } from "@/components/charts/WeatherImpactChart"
import { ClusterDistributionChart } from "@/components/charts/ClusterDistributionChart"
import { Download, Activity, Map, Navigation, TrendingUp } from "lucide-react"
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useState } from "react";

export default function Dashboard() {
  const [downloading, setDownloading] = useState(false);

  const downloadPDF = async () => {
    const element = document.getElementById('dashboard-content');
    if (!element) return;
    
    setDownloading(true);
    try {
      const canvas = await html2canvas(element, { scale: 1.5 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save("traffic-dashboard-report.pdf");
    } finally {
      setDownloading(false);
    }
  };

  const cardStyle = {
    background: '#111',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '20px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '16px'
  };

  const iconWrapperStyle = (color: string) => ({
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    background: `${color}15`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '8px'
  });

  return (
    <div style={{ background: '#000', minHeight: '100vh', paddingTop: '44px', color: '#f5f5f7', fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
        
        {/* Header section */}
        <div style={{ marginBottom: '32px' }}>
          <AlertBanner message="High congestion detected at Silk Board junction — Avoid peak hours (8–10 AM, 5–8 PM)" variant="warning" />
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 700, color: '#f5f5f7', letterSpacing: '-0.02em', margin: 0 }}>Dashboard Overview</h2>
          <button 
            onClick={downloadPDF}
            disabled={downloading}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#0071e3', color: '#fff', fontSize: '14px', fontWeight: 500, padding: '10px 20px', borderRadius: '100px', border: 'none', cursor: downloading ? 'wait' : 'pointer', opacity: downloading ? 0.7 : 1 }}
          >
            <Download style={{ width: '16px', height: '16px' }} /> 
            {downloading ? 'Generating PDF...' : 'Download Report'}
          </button>
        </div>

        <div id="dashboard-content">
          {/* Top Metric Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '24px' }}>
            
            <div style={{ ...cardStyle, borderLeft: '3px solid #0071e3' }}>
              <div style={iconWrapperStyle('#0071e3')}>
                <Activity style={{ width: '20px', height: '20px', color: '#0071e3' }} />
              </div>
              <div>
                <p style={{ fontSize: '11px', fontWeight: 600, color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Average Traffic Volume</p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                  <h3 style={{ fontSize: '36px', fontWeight: 700, color: '#f5f5f7', margin: 0, letterSpacing: '-0.02em' }}>52,400</h3>
                </div>
                <p style={{ fontSize: '13px', color: '#86868b', marginTop: '4px' }}>vehicles/day</p>
              </div>
            </div>

            <div style={{ ...cardStyle, borderLeft: '3px solid #ff375f' }}>
              <div style={iconWrapperStyle('#ff375f')}>
                <Map style={{ width: '20px', height: '20px', color: '#ff375f' }} />
              </div>
              <div>
                <p style={{ fontSize: '11px', fontWeight: 600, color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>High Congestion Areas</p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                  <h3 style={{ fontSize: '36px', fontWeight: 700, color: '#f5f5f7', margin: 0, letterSpacing: '-0.02em' }}>7 zones</h3>
                </div>
                <p style={{ fontSize: '13px', color: '#ff375f', marginTop: '4px' }}>+2 from yesterday</p>
              </div>
            </div>

            <div style={{ ...cardStyle, borderLeft: '3px solid #30d158' }}>
              <div style={iconWrapperStyle('#30d158')}>
                <Navigation style={{ width: '20px', height: '20px', color: '#30d158' }} />
              </div>
              <div>
                <p style={{ fontSize: '11px', fontWeight: 600, color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Average Speed</p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                  <h3 style={{ fontSize: '36px', fontWeight: 700, color: '#f5f5f7', margin: 0, letterSpacing: '-0.02em' }}>28.4</h3>
                  <span style={{ fontSize: '16px', color: '#86868b', fontWeight: 500 }}>km/h</span>
                </div>
                <p style={{ fontSize: '13px', color: '#86868b', marginTop: '4px' }}>across all corridors</p>
              </div>
            </div>

            <div style={{ ...cardStyle, borderLeft: '3px solid #ffd60a' }}>
              <div style={iconWrapperStyle('#ffd60a')}>
                <TrendingUp style={{ width: '20px', height: '20px', color: '#ffd60a' }} />
              </div>
              <div>
                <p style={{ fontSize: '11px', fontWeight: 600, color: '#86868b', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Forecast Status</p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                  <h3 style={{ fontSize: '28px', fontWeight: 700, color: '#f5f5f7', margin: 0, letterSpacing: '-0.02em' }}>Increasing</h3>
                </div>
                <p style={{ fontSize: '13px', color: '#86868b', marginTop: '4px' }}>expected tomorrow</p>
              </div>
            </div>

          </div>

          {/* Charts Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
            
            <div style={{ background: '#111', borderRadius: '24px', padding: '24px', border: '1px solid rgba(255,255,255,0.08)', height: '450px' }}>
               <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#f5f5f7', marginBottom: '4px' }}>Traffic Volume Trend</h3>
               <p style={{ fontSize: '13px', color: '#86868b', marginBottom: '24px' }}>Last 30 days historical data</p>
               <TrendChart />
            </div>

            <div style={{ background: '#111', borderRadius: '24px', padding: '24px', border: '1px solid rgba(255,255,255,0.08)', height: '450px' }}>
               <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#f5f5f7', marginBottom: '4px' }}>Top 10 Congested Areas</h3>
               <p style={{ fontSize: '13px', color: '#86868b', marginBottom: '24px' }}>By highest daily volume</p>
               <AreaCongestionChart />
            </div>

            <div style={{ background: '#111', borderRadius: '24px', padding: '24px', border: '1px solid rgba(255,255,255,0.08)', height: '450px' }}>
               <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#f5f5f7', marginBottom: '4px' }}>Traffic Volume by Weather Condition</h3>
               <p style={{ fontSize: '13px', color: '#86868b', marginBottom: '24px' }}>Comparative impact metrics</p>
               <WeatherImpactChart />
            </div>

            <div style={{ background: '#111', borderRadius: '24px', padding: '24px', border: '1px solid rgba(255,255,255,0.08)', height: '450px' }}>
               <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#f5f5f7', marginBottom: '4px' }}>Road Cluster Distribution</h3>
               <p style={{ fontSize: '13px', color: '#86868b', marginBottom: '24px' }}>Total ratio across patterns</p>
               <ClusterDistributionChart />
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
