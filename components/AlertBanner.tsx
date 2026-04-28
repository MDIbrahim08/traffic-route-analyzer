"use client"

import { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AlertBannerProps {
  message: string;
  variant?: 'info' | 'warning' | 'danger' | 'success';
}

export function AlertBanner({ message, variant = 'info' }: AlertBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  let bgColor = "rgba(59,130,246,0.12)";
  let borderColor = "rgba(59,130,246,0.3)";
  let textColor = "#60A5FA";
  let icon = <Info className="h-5 w-5" style={{ color: '#60A5FA' }} />;

  if (variant === 'warning') {
    bgColor = "rgba(245,158,11,0.12)";
    borderColor = "rgba(245,158,11,0.3)";
    textColor = "#F59E0B";
    icon = <AlertCircle className="h-5 w-5" style={{ color: '#F59E0B' }} />;
  } else if (variant === 'danger') {
    bgColor = "rgba(239,68,68,0.1)";
    borderColor = "rgba(239,68,68,0.25)";
    textColor = "#EF4444";
    icon = <AlertCircle className="h-5 w-5" style={{ color: '#EF4444' }} />;
  } else if (variant === 'success') {
    bgColor = "rgba(16,185,129,0.1)";
    borderColor = "rgba(16,185,129,0.25)";
    textColor = "#10B981";
    icon = <CheckCircle2 className="h-5 w-5" style={{ color: '#10B981' }} />;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20, height: 0 }}
        animate={{ opacity: 1, y: 0, height: 'auto' }}
        exit={{ opacity: 0, y: -20, height: 0 }}
        className="overflow-hidden"
      >
        <div style={{ background: bgColor, border: `1px solid ${borderColor}`, borderRadius: '10px', color: textColor }} className="flex items-center justify-between p-4 mb-4">
          <div className="flex items-center gap-3">
            {icon}
            <p className="text-[14px] font-medium leading-snug">{message}</p>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            style={{ color: textColor }}
            className="p-1 hover:brightness-125 transition-all rounded-md"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
