import React from 'react';
import { Sparkles, CheckCircle, Lightbulb, Zap } from 'lucide-react';

interface RecommendationBoxProps {
  recommendations: string[];
  explanation?: string;
}

export default function RecommendationBox({ recommendations, explanation }: RecommendationBoxProps) {
  if (!recommendations || recommendations.length === 0) return null;

  return (
    <div className="flex flex-col gap-8 glass-card shadow-glass rounded-[2rem] p-8 h-full transition-all duration-500 hover:shadow-2xl relative overflow-hidden group">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-[80px] -mr-16 -mt-16 group-hover:bg-accent/10 transition-colors"></div>
      
      <div className="flex items-center justify-between pb-5 border-b border-base-text/5 relative z-10">
        <h3 className="text-2xl font-serif font-black tracking-tight text-base-text flex items-center gap-3">
          <div className="p-2.5 bg-accent/10 rounded-2xl text-accent">
            <Lightbulb size={22} className="fill-accent/20" />
          </div>
          Execution Logic
        </h3>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent/50 flex items-center gap-1.5">
           <Zap size={10} className="fill-accent" /> AI Driven
        </span>
      </div>
      
      {explanation && (
        <div className="bg-base-text/5 p-6 rounded-2xl border border-base-text/5 group-hover:border-accent/10 transition-colors relative z-10">
          <p className="text-xs font-bold text-base-text/60 leading-relaxed italic">
            <span className="text-accent not-italic font-black mr-2 uppercase tracking-widest text-[9px]">AI Reasoning:</span>
            "{explanation}"
          </p>
        </div>
      )}

      <ul className="space-y-4 pt-2 relative z-10">
        {recommendations.map((rec, i) => {
          const isCritical = rec.includes('CRITICAL');
          const isWarning = rec.includes('WARNING');
          const isOptimal = rec.includes('optimal');
          
          const colorClass = isCritical ? 'text-orange-600 bg-orange-500/10 border-orange-500/20' : 
                            isWarning ? 'text-amber-600 bg-amber-500/10 border-amber-500/20' : 
                            isOptimal ? 'text-accent bg-accent/5 border-accent/10' :
                            'text-base-text/60 bg-white/5 border-white/5 hover:border-white/10';
          
          return (
            <li key={i} className={`text-xs font-bold flex items-start p-4 rounded-2xl border transition-all hover:scale-[1.01] ${colorClass}`}>
              <CheckCircle size={14} className="mr-3 shrink-0 mt-0.5 opacity-50" />
              <span className="leading-relaxed">{rec}</span>
            </li>
          );
        })}
      </ul>
      
      {/* Background Decorative Icon */}
      <div className="absolute left-4 bottom-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
         <Sparkles size={64} className="text-accent" />
      </div>
    </div>
  );
}
