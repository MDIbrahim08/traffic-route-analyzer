"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { mockCongestionData } from "@/lib/mockData"

export function AreaCongestionChart() {
  return (
    <div className="h-[300px] w-full bg-transparent border-0">
      <ResponsiveContainer width="100%" height="100%" minHeight={300}>
        <BarChart data={mockCongestionData} layout="vertical" margin={{ top: 5, right: 30, left: 50, bottom: 5 }} style={{ background: 'transparent' }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F3F4F6" opacity={0.1} />
          <XAxis type="number" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis dataKey="area" type="category" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} width={100} />
          <Tooltip 
            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
            contentStyle={{ backgroundColor: '#1E293B', borderColor: 'rgba(255,255,255,0.12)', borderRadius: '10px', color: '#F8FAFC' }}
            itemStyle={{ color: '#F8FAFC' }}
          />
          <Bar dataKey="volume" fill="#3B82F6" fillOpacity={0.85} radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
