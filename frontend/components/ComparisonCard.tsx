import React from 'react';
import { ArrowDown, Zap, ShieldCheck, History } from 'lucide-react';

interface ComparisonCardProps {
  title?: string;
  beforeWaste: number;
  beforeCost: number;
  afterWaste: number;
  afterCost: number;
}

export default function ComparisonCard({ title, beforeWaste, beforeCost, afterWaste, afterCost }: ComparisonCardProps) {
  const wasteReduction = Math.round(((beforeWaste - afterWaste) / (beforeWaste || 1)) * 100);
  const costReduction = beforeCost - afterCost;

  return (
    <div className="glass-card shadow-glass rounded-[2rem] p-8 transition-all duration-500 h-full flex flex-col group relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-[80px] -mr-16 -mt-16 group-hover:bg-accent/10 transition-colors"></div>
      
      <div className="flex items-center justify-between mb-8 border-b border-base-text/5 pb-5">
        <div className="flex items-center gap-3">
           <div className="p-2.5 bg-base-text/5 rounded-2xl text-base-text/60">
             <History size={20} />
           </div>
           <h3 className="text-xl font-serif font-black tracking-tight text-base-text">{title || 'Efficiency Impact'}</h3>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-accent text-[9px] font-black text-white uppercase tracking-widest shadow-lg shadow-accent/20">
           Visual Comparison
        </div>
      </div>
      
      <div className="flex flex-col xl:flex-row items-center justify-between gap-6 flex-1">
        
        {/* Before Section */}
        <div className="flex-1 w-full p-7 rounded-[1.5rem] bg-orange-500/5 border border-orange-500/10 relative group/before h-full flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-orange-600/60 font-black mb-6 text-[10px] uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span> Legacy Method
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-baseline border-b border-orange-500/5 pb-3">
                <span className="text-orange-900/40 text-[10px] font-black uppercase tracking-widest">Waste</span>
                <span className="text-orange-700 font-serif font-black text-2xl tracking-tighter">{beforeWaste}%</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-orange-900/40 text-[10px] font-black uppercase tracking-widest">Loss</span>
                <span className="text-orange-700 font-serif font-black text-2xl tracking-tighter">₹{beforeCost}</span>
              </div>
            </div>
          </div>
        </div>

        {/* VS Badge */}
        <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-full glass-card border-white/10 text-base-text/40 font-black shadow-lg z-10 text-[10px] tracking-widest">
          VS
        </div>

        {/* After Section */}
        <div className="flex-1 w-full p-7 rounded-[1.5rem] bg-emerald-500/5 border border-emerald-500/10 relative group/after h-full flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-emerald-600 font-black mb-6 text-[10px] uppercase tracking-[0.2em] flex items-center gap-2">
              <ShieldCheck size={14} /> SmartMess AI
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-baseline border-b border-emerald-500/5 pb-3">
                <span className="text-emerald-900/40 text-[10px] font-black uppercase tracking-widest">Waste</span>
                <span className="text-emerald-500 font-serif font-black text-2xl tracking-tighter">{afterWaste}%</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-emerald-900/40 text-[10px] font-black uppercase tracking-widest">Loss</span>
                <span className="text-emerald-500 font-serif font-black text-2xl tracking-tighter">₹{afterCost}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Summary Footer */}
      <div className="mt-8 pt-5 border-t border-base-text/5 flex items-center justify-center gap-3 relative z-10">
        <div className="p-2 rounded-full bg-emerald-500/10 text-emerald-500 shadow-glass">
          <ArrowDown size={14} strokeWidth={3} className="animate-bounce"/>
        </div>
        <p className="text-[11px] font-bold text-base-text/60 uppercase tracking-widest">
           Saved <span className="text-emerald-600 font-black">₹{costReduction}</span> every cycle — Efficiency up <span className="text-emerald-600 font-black">{wasteReduction}%</span>
        </p>
      </div>
    </div>
  );
}
