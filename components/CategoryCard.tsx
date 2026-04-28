"use client"

import { Activity, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface CategoryCardProps {
  category: string;
  confidence: number;
}

export function CategoryCard({ category, confidence }: CategoryCardProps) {
  let colors = "bg-green-100 text-[#10B981] border-[#10B981]";
  let icon = <CheckCircle className="w-10 h-10 text-[#10B981]" />;
  let desc = "Traffic is flowing smoothly. Expected delays are minimal.";
  let bgColor = "rgba(16,185,129,0.1)";

  if (category === "Medium Traffic") {
    colors = "bg-amber-100 text-[#F59E0B] border-[#F59E0B]";
    icon = <Activity className="w-10 h-10 text-[#F59E0B]" />;
    desc = "Moderate congestion expected. Standard travel times apply.";
    bgColor = "rgba(245,158,11,0.1)";
  } else if (category === "High Traffic") {
    colors = "text-[#EF4444] border-[#EF4444]";
    icon = <AlertTriangle className="w-10 h-10 text-[#EF4444]" />;
    desc = "Heavy congestion expected. Consider alternate routes.";
    bgColor = "rgba(239,68,68,0.1)";
  }

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`p-8 rounded-2xl flex flex-col items-center justify-center text-center`}
      style={{ background: bgColor, border: `1px solid ${colors.split(' ')[2].replace('border-[', '').replace(']', '')}` }}
    >
      <div className="p-4 bg-[#0F172A]/50 rounded-full mb-6">
        {icon}
      </div>
      <h2 className="text-[32px] font-bold mb-3" style={{ color: colors.split(' ')[1].replace('text-[', '').replace(']', '') }}>{category}</h2>
      <p className="max-w-xs text-[#94A3B8] text-[15px]">{desc}</p>
      
      <div className="w-full max-w-xs mt-10 space-y-3">
        <div className="flex justify-between text-[13px] font-medium text-[#F8FAFC]">
          <span>Confidence Score</span>
          <span>{confidence}%</span>
        </div>
        <div className="w-full bg-[#0F172A] rounded-full h-3" style={{ border: '1px solid rgba(255,255,255,0.05)' }}>
          <motion.div 
            className="h-full rounded-full" 
            style={{ background: colors.split(' ')[1].replace('text-[', '').replace(']', '') }}
            initial={{ width: 0 }}
            animate={{ width: `${confidence}%` }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
      </div>
    </motion.div>
  );
}
