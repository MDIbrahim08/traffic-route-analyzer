"use client"

import { ClusterScatterPlot } from "@/components/charts/ClusterScatterPlot"
import { motion } from "framer-motion"
import { AlertCircle, Activity, CheckCircle2 } from "lucide-react"

const topRoads = [
  { area: "Silk Board", road: "Outer Ring Road", speed: 8.5, volume: 82000, cluster: "Congested", labelColor: "bg-[#EF4444]" },
  { area: "KR Puram", road: "Tin Factory Junction", speed: 12.2, volume: 75000, cluster: "Congested", labelColor: "bg-[#EF4444]" },
  { area: "Indiranagar", road: "100ft Road", speed: 22.4, volume: 45000, cluster: "Moderate", labelColor: "bg-[#F59E0B]" },
  { area: "MG Road", road: "Brigade Road Intersection", speed: 25.1, volume: 42000, cluster: "Moderate", labelColor: "bg-[#F59E0B]" },
  { area: "Airport Road", road: "KIAL Expressway", speed: 65.3, volume: 21000, cluster: "Free Flow", labelColor: "bg-[#10B981]" },
]

export default function Clusters() {
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-[32px] font-bold text-[#F8FAFC] tracking-tight">Cluster Insights</h1>
        <p className="text-[#94A3B8] text-[15px]">
          K-Means clustering analysis of road segments based on average speed and traffic volume.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="bg-[#1E293B] border-l-[3px] border-l-[#EF4444] rounded-[16px] p-6 h-full" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', borderRight: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#EF4444]/10 p-2 rounded-xl">
                <AlertCircle className="w-6 h-6 text-[#EF4444]" />
              </div>
              <div>
                <h3 className="text-[18px] font-bold text-[#EF4444] leading-tight">Cluster 0</h3>
                <p className="text-[14px] text-[#94A3B8]">Heavy Congestion</p>
              </div>
            </div>
            <p className="text-[14px] text-[#64748B] leading-relaxed">
              Characterized by very low average speeds (&lt;20 km/h) and high traffic volumes. These are critical bottlenecks requiring immediate intervention.
            </p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
          <div className="bg-[#1E293B] border-l-[3px] border-l-[#F59E0B] rounded-[16px] p-6 h-full" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', borderRight: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#F59E0B]/10 p-2 rounded-xl">
                <Activity className="w-6 h-6 text-[#F59E0B]" />
              </div>
              <div>
                <h3 className="text-[18px] font-bold text-[#F59E0B] leading-tight">Cluster 1</h3>
                <p className="text-[14px] text-[#94A3B8]">Moderate Traffic</p>
              </div>
            </div>
            <p className="text-[14px] text-[#64748B] leading-relaxed">
              Typical urban traffic conditions. Standard speeds (20-40 km/h) with manageable volumes. Flow is continuous but dense.
            </p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
          <div className="bg-[#1E293B] border-l-[3px] border-l-[#10B981] rounded-[16px] p-6 h-full" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', borderRight: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
             <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#10B981]/10 p-2 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
              </div>
              <div>
                <h3 className="text-[18px] font-bold text-[#10B981] leading-tight">Cluster 2</h3>
                <p className="text-[14px] text-[#94A3B8]">Free Flow</p>
              </div>
            </div>
            <p className="text-[14px] text-[#64748B] leading-relaxed">
              High average speeds (&gt;40 km/h) and lower relative volumes. Typically expressways or non-peak hour conditions.
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
        <div className="bg-[#1E293B] rounded-[16px] p-6" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
          <h2 className="text-[18px] font-semibold text-[#F8FAFC]">Speed vs Volume Clustering</h2>
          <p className="text-[14px] text-[#64748B] mb-6">Visual distribution of the 3 k-means clusters.</p>
          <ClusterScatterPlot />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
        <div className="bg-[#1E293B] rounded-[16px] p-6 overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
          <h2 className="text-[18px] font-semibold text-[#F8FAFC]">Representative Roads</h2>
          <p className="text-[14px] text-[#64748B] mb-6">Sample road segments distributed across clusters.</p>
          
          <div className="overflow-x-auto">
            <table className="w-full text-[14px] text-left">
              <thead className="text-[12px] text-[#94A3B8] uppercase bg-[#0F172A]">
                <tr>
                  <th className="px-6 py-4 font-semibold">Area Name</th>
                  <th className="px-6 py-4 font-semibold">Road Name</th>
                  <th className="px-6 py-4 font-semibold">Avg Speed</th>
                  <th className="px-6 py-4 font-semibold">Volume</th>
                  <th className="px-6 py-4 font-semibold">Cluster Label</th>
                </tr>
              </thead>
              <tbody>
                {topRoads.map((road, i) => (
                  <tr key={i} className="border-b border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                    <td className="px-6 py-4 font-medium text-[#F8FAFC]">{road.area}</td>
                    <td className="px-6 py-4 text-[#F8FAFC]">{road.road}</td>
                    <td className="px-6 py-4 text-[#F8FAFC]">{road.speed} km/h</td>
                    <td className="px-6 py-4 text-[#F8FAFC]">{road.volume.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[13px] font-medium bg-[#0F172A] border border-[rgba(255,255,255,0.1)] text-[#F8FAFC]">
                        <span className={`w-2 h-2 rounded-full ${road.labelColor}`}></span>
                        {road.cluster}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
