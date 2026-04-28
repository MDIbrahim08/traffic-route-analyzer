"use client"

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { mockClusterData } from '@/lib/mockData';

export function ClusterScatterPlot() {
  const getFill = (cluster: string) => {
    switch(cluster) {
      case 'Congested': return '#EF4444';
      case 'Moderate': return '#F59E0B';
      case 'Free Flow': return '#10B981';
      default: return '#3B82F6';
    }
  };

  return (
    <div className="h-[400px] w-full bg-transparent border-0">
      <ResponsiveContainer width="100%" height="100%" minHeight={400}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }} style={{ background: 'transparent' }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" opacity={0.1} />
          <XAxis type="number" dataKey="speed" name="Speed" unit=" km/h" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis type="number" dataKey="volume" name="Volume" unit=" veh/day" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val/1000}k`} />
          <Tooltip 
            cursor={{ strokeDasharray: '3 3', stroke: 'rgba(255,255,255,0.2)' }} 
            contentStyle={{ backgroundColor: '#1E293B', borderColor: 'rgba(255,255,255,0.12)', borderRadius: '10px', color: '#F8FAFC' }}
            itemStyle={{ color: '#F8FAFC' }}
          />
          <Scatter name="Traffic Clusters" data={mockClusterData} fill="#3B82F6">
            {mockClusterData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getFill(entry.cluster)} opacity={0.85} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
