"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { mockTrendData } from "@/lib/mockData"

export function TrendChart() {
  return (
    <div className="h-[300px] w-full bg-transparent border-0">
      <ResponsiveContainer width="100%" height="100%" minHeight={300}>
        <LineChart data={mockTrendData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }} style={{ background: 'transparent' }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" opacity={0.1} />
          <XAxis dataKey="date" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val/1000}k`} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1E293B', borderColor: 'rgba(255,255,255,0.12)', borderRadius: '10px', color: '#F8FAFC' }}
            itemStyle={{ color: '#F8FAFC' }}
          />
          <Legend wrapperStyle={{ fontSize: '12px', color: '#94A3B8' }} />
          <Line name="Volume" type="monotone" dataKey="volume" stroke="#3B82F6" strokeWidth={2} activeDot={{ r: 6, fill: '#3B82F6' }} dot={{ fill: '#3B82F6', r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
