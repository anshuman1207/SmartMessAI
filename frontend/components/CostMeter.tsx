import React from 'react';
import { IndianRupee, TrendingDown, TrendingUp, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface CostMeterProps {
  current: number;
  predicted: number;
  costPerMeal?: number;
}

export default function CostMeter({ current, predicted, costPerMeal = 80 }: CostMeterProps) {
  const waste = current - predicted;
  const cost = Math.abs(waste * costPerMeal);
  const isWaste = waste > 0;

  return (
    <div className="glass-card shadow-glass rounded-[2rem] p-10 flex flex-col justify-between transition-all duration-500 hover:shadow-2xl w-full h-full relative overflow-hidden group">
      {/* Decorative accent glow */}
      <div className={`absolute bottom-0 left-0 w-32 h-32 blur-[80px] opacity-10 -ml-16 -mb-16 transition-colors ${isWaste ? 'bg-orange-500' : 'bg-emerald-500'}`}></div>
      
      <div className="space-y-8 relative z-10">
        <div className="flex items-center justify-between border-b border-base-text/5 pb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-base-text/5 rounded-2xl text-base-text/60">
              <Wallet size={20} />
            </div>
            <h3 className="text-xl font-serif font-bold tracking-tight text-base-text">
              Financial Impact
            </h3>
          </div>
          <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${
            isWaste ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
          }`}>
             {isWaste ? 'Efficiency Loss' : 'Capital Saved'}
          </div>
        </div>
        
        <div className="space-y-2">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-base-text/30 block ml-1">
            {isWaste ? 'Daily Waste Cost' : 'Daily Optimization Gain'}
          </span>
          <div className="flex items-baseline gap-2">
            <span className={`text-5xl font-serif font-black tracking-tighter transition-colors ${isWaste ? 'text-orange-500' : 'text-emerald-500'}`}>
              ₹{cost.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex items-center justify-between text-[11px] font-bold py-4 px-6 rounded-2xl bg-base-text/5 border border-base-text/5 relative z-10 overflow-hidden">
        <div className="flex flex-col gap-0.5">
          <span className="text-base-text/30 uppercase tracking-[0.1em] text-[9px]">Scaled Pricing</span>
          <span className="text-base-text/70">₹{costPerMeal} / meal</span>
        </div>
        
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
          isWaste ? 'bg-orange-500/10 text-orange-600' : 'bg-emerald-500/10 text-emerald-500 px-4'
        }`}>
          {isWaste ? <ArrowUpRight size={14} className="animate-pulse" /> : <ArrowDownRight size={14} />}
          <span className="uppercase tracking-widest text-[10px] font-black">
            {isWaste ? 'High Waste' : 'Controlled'}
          </span>
        </div>
      </div>
    </div>
  );
}
