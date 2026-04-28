"use client"

import { useEffect, useState } from "react"
import { AlertBanner } from "@/components/AlertBanner"
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { CalendarDays, Clock, TrendingUp, AlertTriangle } from "lucide-react"
import { motion } from "framer-motion"

export default function Forecast() {
  const [data, setData] = useState<{day: string, predicted: number, average: number}[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch mock forecast data from API
    fetch('/api/predict/forecast')
      .then(res => res.json())
      .then(res => {
        const formattedData = res.dates.map((d: string, i: number) => ({
          day: d,
          predicted: res.forecast[i],
          average: 50000 + (Math.sin(i) * 5000) // mock historical
        }));
        setData(formattedData);
        setIsLoading(false);
      });
  }, []);

  const nextDay = data.length > 0 ? data[0].predicted : 0;
  const lastDay = data.length > 0 ? data[data.length - 1].predicted : 0;
  const isHighAlert = lastDay > 60000;

  return (
    <div className="flex-1 p-4 md:p-8 pt-6 max-w-7xl mx-auto space-y-8">
      {isHighAlert && (
        <AlertBanner message="High congestion forecasted this week — plan alternate routes" variant="danger" />
      )}
      
      <div className="space-y-2">
        <h1 className="text-[32px] font-bold text-[#F8FAFC] tracking-tight">Future Forecast</h1>
        <p className="text-[#94A3B8] text-[15px]">
          7-day traffic volume prediction using LSTM (Long Short-Term Memory) neural networks.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Next Day */}
        <div className="bg-[#1E293B] border-l-[3px] border-l-[#3B82F6] rounded-2xl p-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', borderRight: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-start flex-col gap-4">
            <div className="bg-[#3B82F6]/20 p-2 rounded-xl">
              <CalendarDays className="h-5 w-5 text-[#3B82F6]" />
            </div>
            <div>
              <p className="text-[13px] text-[#94A3B8] font-medium tracking-[0.05em] uppercase mb-1">Next Day Estimate</p>
              <h3 className="text-[32px] font-bold text-[#F8FAFC] leading-none mb-1">{isLoading ? "---" : nextDay.toLocaleString()}</h3>
              <p className="text-[13px] text-[#64748B]">vehicles</p>
            </div>
          </div>
        </div>

        {/* Peak Hour */}
        <div className="bg-[#1E293B] border-l-[3px] border-l-[#10B981] rounded-2xl p-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', borderRight: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-start flex-col gap-4">
            <div className="bg-[#10B981]/20 p-2 rounded-xl">
              <Clock className="h-5 w-5 text-[#10B981]" />
            </div>
            <div>
              <p className="text-[13px] text-[#94A3B8] font-medium tracking-[0.05em] uppercase mb-1">Peak Hour</p>
              <h3 className="text-[32px] font-bold text-[#F8FAFC] leading-none mb-1">8–10 <span className="text-[18px]">AM</span></h3>
              <p className="text-[13px] text-[#64748B]">Tomorrow morning</p>
            </div>
          </div>
        </div>

        {/* Trend */}
        <div className="bg-[#1E293B] border-l-[3px] border-l-[#F59E0B] rounded-2xl p-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', borderRight: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-start flex-col gap-4">
            <div className="bg-[#F59E0B]/20 p-2 rounded-xl">
              <TrendingUp className="h-5 w-5 text-[#F59E0B]" />
            </div>
            <div>
              <p className="text-[13px] text-[#94A3B8] font-medium tracking-[0.05em] uppercase mb-1">Overall Trend</p>
              <h3 className="text-[32px] font-bold text-[#F59E0B] leading-none mb-1">Increasing</h3>
              <p className="text-[13px] text-[#64748B]">over the next 7 days</p>
            </div>
          </div>
        </div>

        {/* Alert Card */}
        <div className={`bg-[#1E293B] border-l-[3px] rounded-2xl p-6 transition-colors ${isHighAlert ? "border-l-[#EF4444] bg-[#EF4444]/10 border border-[#EF4444]/30" : "border-l-[#3B82F6] border border-[rgba(255,255,255,0.08)]"}`}>
          <div className="flex items-start flex-col gap-4">
            <div className={`p-2 rounded-xl ${isHighAlert ? "bg-[#EF4444]/20" : "bg-[#334155]"}`}>
              <AlertTriangle className={`h-5 w-5 ${isHighAlert ? "text-[#EF4444]" : "text-[#94A3B8]"}`} />
            </div>
            <div>
              <p className="text-[13px] text-[#94A3B8] font-medium tracking-[0.05em] uppercase mb-1">Busy Alert</p>
              <h3 className={`text-[32px] font-bold leading-none mb-1 ${isHighAlert ? "text-[#EF4444]" : "text-[#F8FAFC]"}`}>{isHighAlert ? "HIGH" : "NORMAL"}</h3>
              <p className="text-[13px] text-[#64748B]">Forecast severity</p>
            </div>
          </div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
        <div className="bg-[#1E293B] rounded-[16px] p-6" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
          <h2 className="text-[18px] font-semibold text-[#F8FAFC]">7-Day Traffic Volume Forecast</h2>
          <p className="text-[14px] text-[#64748B] mb-8">Predicted values vs Historical Averages</p>
          
          <div className="h-[400px]">
            {isLoading ? (
              <div className="w-full h-full flex justify-center items-center">
                <div className="animate-pulse flex space-x-4">
                  <div className="h-12 w-12 bg-[#334155] rounded-full"></div>
                  <div className="space-y-3">
                    <div className="h-4 w-48 bg-[#334155] rounded"></div>
                    <div className="h-4 w-32 bg-[#334155] rounded"></div>
                  </div>
                </div>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%" minHeight={400}>
                <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }} style={{ background: 'transparent' }}>
                  <defs>
                    <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(59,130,246,0.2)" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" opacity={0.1} />
                  <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E293B', borderColor: 'rgba(255,255,255,0.12)', borderRadius: '10px', color: '#F8FAFC' }}
                    itemStyle={{ color: '#F8FAFC' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', color: '#94A3B8' }} />
                  <Line type="monotone" name="Predicted" dataKey="predicted" stroke="#3B82F6" strokeWidth={2.5} activeDot={{ r: 8, fill: '#3B82F6' }} dot={{ r: 4, fill: '#3B82F6' }} fill="url(#blueGrad)" />
                  <Line type="monotone" name="Historical Average" dataKey="average" stroke="#94A3B8" strokeDasharray="6 4" strokeWidth={1.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
