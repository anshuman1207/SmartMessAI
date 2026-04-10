import React, { useState } from 'react';
import { Calendar, TrendingDown, TrendingUp, AlertTriangle, CheckCircle, Target, Sparkles } from 'lucide-react';

interface RecommendationCardProps {
  predicted: number;
  current: number;
  weather: string;
  menu: string;
}

export default function RecommendationCard({ predicted, current, weather, menu }: RecommendationCardProps) {
  const [isApplied, setIsApplied] = useState(false);
  const recommended = Math.round(predicted * 0.95);
  const change = current - recommended;
  const isReduction = change > 0;
  const changeAbs = Math.abs(change);

  const changePercent = (changeAbs / current) * 100;
  
  let confidence = 'High';
  let confidenceColor = 'text-accent bg-accent/10 border-accent/20';
  
  if (changePercent < 15) {
    confidence = 'High';
    confidenceColor = 'text-accent bg-accent/10 border-accent/20';
  } else if (changePercent < 30) {
    confidence = 'Medium';
    confidenceColor = 'text-orange-500 bg-orange-500/10 border-orange-500/20';
  } else {
    confidence = 'Low';
    confidenceColor = 'text-red-500 bg-red-500/10 border-red-500/20';
  }

  const getExplanation = () => {
    const w = weather.toLowerCase();
    const m = menu.toLowerCase();
    if (w === 'rainy' || w === 'stormy') return 'Weather impact detected';
    if (m === 'special' || m === 'biryani') return 'High demand menu detected';
    return 'Dataset pattern matching';
  };

  return (
    <div className="glass-card shadow-glass rounded-[2rem] p-8 flex flex-col gap-6 transition-all duration-500 hover:shadow-2xl relative overflow-hidden group w-full">
      {/* Decorative Gradient Background */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl -mr-16 -mt-16 group-hover:bg-accent/10 transition-colors"></div>
      
      <div className="flex items-center justify-between border-b border-base-text/5 pb-5 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-accent/10 rounded-2xl text-accent">
            <Target size={20} />
          </div>
          <h3 className="text-xl font-serif font-bold tracking-tight text-base-text">AI Recommendation</h3>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-base-text/5 text-base-text/50 text-[10px] font-bold uppercase tracking-widest">
           <Sparkles size={10} /> Smart Optimization
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-6 relative z-10">
        <div className="p-5 rounded-3xl bg-base-text/5 border border-base-text/5 group-hover:border-accent/10 transition-colors">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-base-text/40 block mb-2">Target Serve</span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-4xl font-serif font-black text-accent tracking-tighter">{recommended}</span>
            <span className="text-xs font-bold text-base-text/40 lowercase">meals</span>
          </div>
        </div>
        
        <div className="p-5 rounded-3xl bg-base-text/5 border border-base-text/5 group-hover:border-accent/10 transition-colors">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-base-text/40 block mb-2">
            Suggested {isReduction ? 'Reduction' : 'Addition'}
          </span>
          <div className="flex items-baseline gap-1.5">
            <div className={`flex items-center gap-1 font-serif font-black text-2xl tracking-tighter ${isReduction ? 'text-orange-500' : 'text-emerald-500'}`}>
              {isReduction ? '-' : '+'}
              {changeAbs}
            </div>
            <span className="text-xs font-bold text-base-text/40 lowercase">meals</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-4 pt-2 relative z-10">
        <div className="flex justify-between items-center px-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-base-text/40">Context Analysis</span>
            <span className="text-sm font-semibold text-base-text/70">{getExplanation()}</span>
          </div>
          <div className="flex flex-col items-end gap-0.5">
             <span className="text-[10px] font-bold uppercase tracking-widest text-base-text/40 text-right">Confidence</span>
             <span className={`text-[9px] uppercase tracking-[0.2em] font-black px-3 py-1 rounded-full border ${confidenceColor} flex items-center gap-1.5`}>
                {confidence === 'Low' && <AlertTriangle size={10} />}
                {confidence}
             </span>
          </div>
        </div>
        
        <button 
          onClick={() => setIsApplied(true)}
          disabled={isApplied}
          className={`w-full py-4 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] transition-all duration-500 flex items-center justify-center gap-2 group/btn
            ${isApplied 
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
              : 'bg-base-text/5 text-base-text/60 border border-base-text/5 hover:bg-accent hover:text-white hover:border-accent hover:shadow-xl hover:shadow-accent/20 hover:-translate-y-1'
            }`}
        >
          {isApplied ? (
            <>
              <CheckCircle size={14} className="animate-in zoom-in" />
              Recommendation Applied
            </>
          ) : (
            <>
              Accept AI Strategy
              <CheckCircle size={14} className="opacity-0 group-hover/btn:opacity-100 transition-opacity" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
