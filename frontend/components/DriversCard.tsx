import React from 'react';
import { CloudRain, Utensils, CalendarDays, TrendingUp, TrendingDown, Info, Zap } from 'lucide-react';

interface DriversCardProps {
  shapData?: {
    method: string;
    base_value: number;
    feature_contributions: {
      weather: number;
      menu: number;
      weekday: number;
    };
  };
}

export default function DriversCard({ shapData }: DriversCardProps) {
  const drivers = shapData ? [
    { id: '1', label: 'Weather Context', icon: <CloudRain size={18} />, impact: Math.round(shapData.feature_contributions.weather) },
    { id: '2', label: 'Menu Profile', icon: <Utensils size={18} />, impact: Math.round(shapData.feature_contributions.menu) },
    { id: '3', label: 'Day of Week', icon: <CalendarDays size={18} />, impact: Math.round(shapData.feature_contributions.weekday) },
  ] : [
    { id: '1', label: 'Weather (Rain)', icon: <CloudRain size={18} />, impact: -20 },
    { id: '2', label: 'Menu (Biryani)', icon: <Utensils size={18} />, impact: 15 },
    { id: '3', label: 'Day (Sunday)', icon: <CalendarDays size={18} />, impact: -10 },
  ];

  const method = shapData?.method || "High Confidence";

  return (
    <div className="glass-card shadow-glass rounded-[2rem] p-8 transition-all duration-500 flex flex-col h-full group relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-[80px] -mr-16 -mt-16 group-hover:bg-accent/10 transition-colors"></div>
      
      <div className="flex items-center justify-between mb-2 border-b border-base-text/5 pb-5">
        <div className="flex items-center gap-3">
           <div className="p-2.5 bg-base-text/5 rounded-2xl text-base-text/60">
             <Info size={20} />
           </div>
           <h3 className="text-xl font-serif font-black tracking-tight text-base-text">SHAP Interpretabilty</h3>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-base-text/5 text-[9px] font-black uppercase tracking-widest text-base-text/40 border border-base-text/5">
           Deep Analysis
        </div>
      </div>
      
      <p className="text-[11px] font-bold text-base-text/40 mb-8 uppercase tracking-widest leading-relaxed">
        Quantifying how specific scenario modifiers shifted the AI baseline from historical averages.
      </p>

      <div className="space-y-4 flex-1 relative z-10">
        {drivers.map((driver) => {
          const isPositive = driver.impact > 0;
          return (
            <div key={driver.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-accent/10 transition-all group/item overflow-hidden relative">
               {/* Impact Glow */}
               <div className={`absolute left-0 top-0 w-1 h-full transition-all ${isPositive ? 'bg-emerald-500' : 'bg-orange-500'}`}></div>
               
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl transition-all duration-500 group-hover/item:scale-110 ${isPositive ? 'bg-emerald-500/10 text-emerald-500' : 'bg-orange-500/10 text-orange-500'}`}>
                  {driver.icon}
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-base-text/70">{driver.label}</span>
              </div>
              <div className={`flex items-center gap-2 font-serif font-black text-lg ${isPositive ? 'text-emerald-500' : 'text-orange-500'}`}>
                {isPositive ? <TrendingUp size={16} strokeWidth={3} /> : <TrendingDown size={16} strokeWidth={3} />}
                {isPositive ? '+' : ''}{driver.impact}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-8 pt-4 border-t border-base-text/5 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3 text-[10px] text-accent font-black uppercase tracking-[0.2em] italic">
          <Zap size={12} className="fill-accent/20" /> {method}
        </div>
        <span className="text-[9px] font-bold text-base-text/20 uppercase tracking-[0.1em]">Model v4.2.1-stable</span>
      </div>
    </div>
  );
}
