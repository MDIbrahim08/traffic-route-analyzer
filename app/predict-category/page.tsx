"use client"

import { useState } from 'react';
import { PredictionForm, PredictionInputs } from '@/components/PredictionForm';
import { CategoryCard } from '@/components/CategoryCard';
import { Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PredictCategory() {
  const [result, setResult] = useState<{ category: string, confidence: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: PredictionInputs) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/predict/category', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const resultData = await res.json();
      setResult({ category: resultData.category, confidence: resultData.confidence });
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-[32px] font-bold text-[#F8FAFC] tracking-tight">Traffic Category Prediction</h1>
        <p className="text-[#94A3B8] text-[15px]">
          Use the Artificial Neural Network (ANN) model to classify traffic conditions based on predictive parameters.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <div className="bg-[#1E293B] rounded-[16px] p-7" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="mb-6">
              <h2 className="text-[18px] font-semibold text-[#F8FAFC]">Input Features</h2>
              <p className="text-[14px] text-[#64748B]">Enter the conditions for classification.</p>
            </div>
            <PredictionForm onSubmit={handleSubmit} isLoading={isLoading} submitLabel="Classify Traffic" />
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
          <div className="bg-[#1E293B] rounded-[16px] p-7 h-full flex flex-col" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="mb-6">
              <h2 className="text-[18px] font-semibold text-[#F8FAFC]">Classification Output</h2>
              <p className="text-[14px] text-[#64748B]">Predicted category using ANN classifier.</p>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center p-2">
              {isLoading ? (
                <div className="flex flex-col items-center space-y-4 animate-pulse">
                  <div className="w-64 h-64 bg-[#334155]/50 rounded-[20px]"></div>
                  <p className="text-[#64748B] text-[14px]">Classifying traffic patterns...</p>
                </div>
              ) : result ? (
                <div className="w-full max-w-sm">
                  <CategoryCard category={result.category} confidence={result.confidence} />
                </div>
              ) : (
                <div className="text-center text-[#64748B] flex flex-col items-center space-y-4">
                  <Layers className="w-12 h-12 text-[#334155]" />
                  <p>Fill out the form and click Predict<br/>to see the classification.</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
