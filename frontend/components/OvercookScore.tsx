import React from 'react';
import { Flame, Gauge, TrendingUp } from 'lucide-react';

interface OvercookScoreProps {
  current: number;
  predicted: number;
}

export default function OvercookScore({ current, predicted }: OvercookScoreProps) {
  // Handle edge case where predicted might be 0 to avoid division by zero
  const safePredicted = predicted > 0 ? predicted : 1;
  let score = 0;
  
  if (predicted > 0) {
    score = ((current - predicted) / predicted) * 100;
  }
  
  // If result < 0 -> treat as 0
  if (score < 0) {
    score = 0;
  }
  
  const formattedScore = Math.round(score);
  let statusText = "Optimized";
  let colorClass = "text-emerald-500";
  let bgClass = "bg-emerald-500/10 border-emerald-500/20";
  
  if (formattedScore >= 10 && formattedScore <= 20) {
    statusText = "Moderate";
    colorClass = "text-amber-500";
    bgClass = "bg-amber-500/10 border-amber-500/20";
  } else if (formattedScore > 20) {
    statusText = "Inefficient";
    colorClass = "text-orange-600";
    bgClass = "bg-orange-600/10 border-orange-600/20";
  }
  
  return (
    <div className="glass-card shadow-glass rounded-3xl p-8 transition-all duration-500 hover:shadow-2xl hover-glass flex flex-col justify-between h-full group relative overflow-hidden">
      {/* Dynamic Glow */}
      <div className={`absolute top-0 right-0 w-20 h-20 blur-2xl opacity-5 -mr-8 -mt-8 transition-colors ${colorClass}`}></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-base-text/40 flex items-center gap-2">
            <Gauge size={12} /> Overcook Rating
          </p>
          <div className={`p-3 rounded-2xl bg-base-text/5 ${colorClass} group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
            <Flame size={18} fill="currentColor" className="opacity-20" />
          </div>
        </div>
        
        <div className="space-y-3">
          <h2 className={`text-5xl font-serif font-black tracking-tighter leading-none ${colorClass}`}>
            {formattedScore}%
          </h2>
          <div className={`inline-flex items-center px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest border ${bgClass} ${colorClass}`}>
            {statusText}
          </div>
        </div>
      </div>
      
      <div className="relative z-10 mt-6 pt-4 border-t border-base-text/5">
         <p className="text-[10px] font-bold text-base-text/30 uppercase tracking-widest leading-relaxed flex items-center gap-1.5">
           <TrendingUp size={10} /> vs Dataset Baseline
         </p>
      </div>
    </div>
  );
}