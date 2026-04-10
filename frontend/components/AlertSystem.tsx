import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface AlertSystemProps {
  current: number;
  predicted: number;
}

export default function AlertSystem({ current, predicted }: AlertSystemProps) {
  if (!predicted) return null;

  const wastePercent = ((current - predicted) / predicted) * 100;
  
  let config = {
    icon: <ShieldCheck className="w-5 h-5 text-emerald-500"/>,
    title: "System Optimized",
    message: "Current plan aligns with AI baseline. Waste risk is minimal.",
    containerClass: "bg-emerald-500/5 border-emerald-500/10",
    textClass: "text-emerald-600",
    glow: "bg-emerald-500/10"
  };

  if (wastePercent > 20) {
    config = {
      icon: <AlertTriangle className="w-5 h-5 text-orange-600"/>,
      title: "Waste Anomaly Detected",
      message: "High variance between plan and prediction. Surplus reduction required.",
      containerClass: "bg-orange-500/5 border-orange-500/10",
      textClass: "text-orange-600",
      glow: "bg-orange-500/10"
    };
  } else if (wastePercent >= 10) {
    config = {
      icon: <AlertCircle className="w-5 h-5 text-amber-500"/>,
      title: "Minor Efficiency Drift",
      message: "Plan is slightly above target. Monitor turnout closely.",
      containerClass: "bg-amber-500/5 border-amber-500/10",
      textClass: "text-amber-600",
      glow: "bg-amber-500/10"
    };
  }

  return (
    <div className={`mt-6 glass-card p-8 rounded-[2rem] border-base-text/5 flex items-start gap-6 transition-all duration-500 overflow-hidden relative group animate-in fade-in slide-in-from-top-6 ${config.containerClass}`}>
      {/* Dynamic Glow */}
      <div className={`absolute top-0 left-0 w-32 h-32 blur-[80px] opacity-10 -ml-16 -mt-16 transition-colors ${config.glow}`}></div>
      
      <div className={`shrink-0 p-3.5 rounded-2xl bg-white/10 shadow-glass transition-transform duration-500 group-hover:scale-110 ${config.textClass}`}>
        {config.icon}
      </div>
      
      <div className="space-y-1 relative z-10">
        <h4 className={`text-sm font-black uppercase tracking-[0.2em] ${config.textClass}`}>
          {config.title}
        </h4>
        <p className="text-xs font-bold text-base-text/50 leading-relaxed max-w-lg">
          {config.message}
        </p>
      </div>
      
      <div className="ml-auto shrink-0 self-center">
         <div className="p-2 rounded-xl bg-white/5 border border-white/5 text-base-text/20">
            <Zap size={14} className="fill-current opacity-20" />
         </div>
      </div>
    </div>
  );
}
