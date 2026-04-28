"use client"

import { useState } from 'react';
import { PredictionForm, PredictionInputs } from '@/components/PredictionForm';
import { TrafficGauge } from '@/components/TrafficGauge';
import { Download, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PredictVolume() {
  const [result, setResult] = useState<{ volume: number, confidence: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: PredictionInputs) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/predict/volume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const resultData = await res.json();
      setResult({ volume: resultData.predictedVolume, confidence: resultData.confidence });
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const exportCSV = () => {
    if (!result) return;
    const csvContent = "data:text/csv;charset=utf-8,PredictedVolume,Confidence\n" + `${result.volume},${result.confidence}`;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "prediction_result.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-[32px] font-bold text-[#F8FAFC] tracking-tight">Traffic Volume Prediction</h1>
        <p className="text-[#94A3B8] text-[15px]">
          Use the Random Forest regression model to predict absolute vehicle counts based on environmental and structural inputs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <div className="bg-[#1E293B] rounded-[16px] p-7" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="mb-6">
              <h2 className="text-[18px] font-semibold text-[#F8FAFC]">Input Features</h2>
              <p className="text-[14px] text-[#64748B]">Enter the specific conditions for the traffic prediction simulation.</p>
            </div>
            <PredictionForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
          <div className="bg-[#1E293B] rounded-[16px] p-7 h-full flex flex-col" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="mb-6">
              <h2 className="text-[18px] font-semibold text-[#F8FAFC]">Model Output</h2>
              <p className="text-[14px] text-[#64748B]">Predicted traffic volume based on Random Forest regressor.</p>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center">
              {isLoading ? (
                <div className="flex flex-col items-center space-y-4 animate-pulse">
                  <div className="w-48 h-28 bg-[#334155]/50 rounded-t-full"></div>
                  <div className="h-8 w-32 bg-[#334155]/50 rounded"></div>
                  <p className="text-[#64748B] text-[14px]">Running inference...</p>
                </div>
              ) : result ? (
                <div className="w-full flex flex-col items-center">
                  <TrafficGauge value={result.volume} />
                  <div className="pt-12 w-full max-w-sm mt-auto">
                    <button 
                      onClick={exportCSV} 
                      className="w-full bg-transparent border border-[#3B82F6] text-[#3B82F6] font-semibold text-[15px] py-[12px] rounded-[10px] hover:bg-[#3B82F6]/10 transition-colors flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" /> Export Prediction
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center text-[#64748B] flex flex-col items-center space-y-4">
                  <Activity className="w-12 h-12 text-[#334155]" />
                  <p>Fill out the form and click Predict<br/>to see the output.</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
