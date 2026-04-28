"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface TrafficGaugeProps {
  value: number;
  max?: number;
}

export function TrafficGauge({ value, max = 120000 }: TrafficGaugeProps) {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    setAnimatedValue(value);
  }, [value]);

  const percentage = Math.min(100, Math.max(0, (animatedValue / max) * 100));
  
  let strokeColor = "#10B981"; // success
  if (value >= 70000) {
    strokeColor = "#EF4444"; // danger
  } else if (value >= 30000) {
    strokeColor = "#F59E0B"; // warning
  }

  const radius = 80;
  const strokeWidth = 16;
  const circumference = radius * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className="relative w-48 h-28 overflow-hidden flex justify-center">
        {/* Background Arc */}
        <svg className="absolute w-48 h-48" viewBox="0 0 200 200">
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="currentColor"
            style={{ color: 'rgba(255,255,255,0.08)' }}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          {/* Foreground Arc */}
          <motion.path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
      </div>
      
      <div className="text-center mt-[-30px]">
        <motion.p 
          className="text-[48px] font-bold text-[#F8FAFC] leading-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {animatedValue.toLocaleString()}
        </motion.p>
        <p className="text-[14px] text-[#64748B] mt-2 font-medium tracking-wide uppercase">
          Vehicles / Day
        </p>
        <p className="text-[14px] text-[#94A3B8] mt-4">
          Confidence Range: ±{(animatedValue * 0.1).toFixed(0)} ({value > 0 ? "85-95" : "0"}%)
        </p>
      </div>
    </div>
  );
}
