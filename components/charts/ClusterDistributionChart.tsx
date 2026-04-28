"use client"

import { Pie, PieChart, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts"

const data = [
  { name: 'Congested', value: 35 },
  { name: 'Moderate', value: 42 },
  { name: 'Free Flow', value: 23 },
]

const COLORS = ['#EF4444', '#F59E0B', '#10B981']

export function ClusterDistributionChart() {
  return (
    <div className="h-[300px] w-full bg-transparent border-0">
      <ResponsiveContainer width="100%" height="100%" minHeight={300}>
        <PieChart style={{ background: 'transparent' }}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value) => `${value}%`}
            contentStyle={{ backgroundColor: '#1E293B', borderColor: 'rgba(255,255,255,0.12)', borderRadius: '10px', color: '#F8FAFC' }}
            itemStyle={{ color: '#F8FAFC' }}
          />
          <Legend wrapperStyle={{ fontSize: '12px', color: '#94A3B8' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
