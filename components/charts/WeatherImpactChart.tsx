"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { mockWeatherData } from "@/lib/mockData"

export function WeatherImpactChart() {
  return (
    <div className="h-[300px] w-full bg-transparent border-0">
      <ResponsiveContainer width="100%" height="100%" minHeight={300}>
        <BarChart data={mockWeatherData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }} style={{ background: 'transparent' }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" opacity={0.1} />
          <XAxis dataKey="weather" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val/1000}k`} />
          <Tooltip 
            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
            contentStyle={{ backgroundColor: '#1E293B', borderColor: 'rgba(255,255,255,0.12)', borderRadius: '10px', color: '#F8FAFC' }}
            itemStyle={{ color: '#F8FAFC' }}
          />
          <Legend wrapperStyle={{ fontSize: '12px', color: '#94A3B8' }} />
          <Bar dataKey="Silk Board" fill="#3B82F6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="KR Puram" fill="#10B981" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Hebbal" fill="#F59E0B" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
