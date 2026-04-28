"use client"

import { motion } from "framer-motion"

export default function About() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <div className="max-w-[800px] mx-auto px-6 py-12 space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-[42px] font-bold text-[#F8FAFC] text-center leading-tight mb-4">About TrafficAI</h1>
          <p className="text-[#64748B] text-center text-[18px]">
            Technical documentation and model architecture overview for the Bangalore Smart City initiative.
          </p>
        </motion.div>

        <section className="space-y-6">
          <h2 className="text-[#F8FAFC] text-[22px] font-semibold border-b border-[rgba(255,255,255,0.08)] pb-2">Platform Overview</h2>
          <p className="text-[#94A3B8] text-[16px] leading-relaxed">
            TrafficAI leverages machine learning to predict, categorize, and forecast traffic flow across critical junctions in Bangalore. Built specifically to mitigate congestion through data-driven insights.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-[#F8FAFC] text-[22px] font-semibold border-b border-[rgba(255,255,255,0.08)] pb-2">Dataset Features</h2>
          <div className="flex flex-wrap gap-3">
            {['Location Area', 'Road Name', 'Weather Condition', 'Incident Reports', 'Public Transport Usage', 'Parking Usage', 'Day of Week', 'Month', 'Is Weekend', 'Speed'].map((feature) => (
              <span key={feature} className="bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] text-[#93C5FD] rounded-lg px-4 py-1.5 text-[13px] font-medium">
                {feature}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-[#F8FAFC] text-[22px] font-semibold border-b border-[rgba(255,255,255,0.08)] pb-2">Model Architectures & Results</h2>
          
          <div className="bg-[#1E293B] rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#0F172A]">
                  <tr>
                    <th className="px-6 py-4 text-[#94A3B8] text-[12px] uppercase font-semibold">Model Name</th>
                    <th className="px-6 py-4 text-[#94A3B8] text-[12px] uppercase font-semibold">Purpose</th>
                    <th className="px-6 py-4 text-[#94A3B8] text-[12px] uppercase font-semibold">Key Metric</th>
                    <th className="px-6 py-4 text-[#94A3B8] text-[12px] uppercase font-semibold">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(255,255,255,0.05)]">
                  <tr className="hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                    <td className="px-6 py-4 text-[#F8FAFC] font-medium">Random Forest Regressor</td>
                    <td className="px-6 py-4 text-[#94A3B8]">Traffic Volume Prediction (Absolute Vehicles)</td>
                    <td className="px-6 py-4 text-[#94A3B8]">R² Score</td>
                    <td className="px-6 py-4 text-[#10B981] font-semibold">0.92</td>
                  </tr>
                  <tr className="hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                    <td className="px-6 py-4 text-[#F8FAFC] font-medium">Artificial Neural Network (ANN)</td>
                    <td className="px-6 py-4 text-[#94A3B8]">Traffic Category Classification (Low/Medium/High)</td>
                    <td className="px-6 py-4 text-[#94A3B8]">Accuracy</td>
                    <td className="px-6 py-4 text-[#10B981] font-semibold">89%</td>
                  </tr>
                  <tr className="hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                    <td className="px-6 py-4 text-[#F8FAFC] font-medium">K-Means Clustering</td>
                    <td className="px-6 py-4 text-[#94A3B8]">Spatial Pattern Discovery (Speed vs Volume)</td>
                    <td className="px-6 py-4 text-[#94A3B8]">Silhouette Score</td>
                    <td className="px-6 py-4 text-[#10B981] font-semibold">0.65</td>
                  </tr>
                  <tr className="hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                    <td className="px-6 py-4 text-[#F8FAFC] font-medium">LSTM Recurrent Network</td>
                    <td className="px-6 py-4 text-[#94A3B8]">Time-Series Forecasting (7-day ahead tracking)</td>
                    <td className="px-6 py-4 text-[#94A3B8]">MAPE</td>
                    <td className="px-6 py-4 text-[#10B981] font-semibold">8.4%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
