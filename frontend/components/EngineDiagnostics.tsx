import React from 'react';
import { Target, ShieldCheck, Zap, Activity, Cpu } from 'lucide-react';

interface EngineDiagnosticsProps {
  forecastData?: any;
  optimizerData?: any;
  compact?: boolean;
}

export default function EngineDiagnostics({ forecastData, optimizerData, compact = false }: EngineDiagnosticsProps) {
  if (!forecastData || !optimizerData) return null;

  const stochastic = optimizerData.stochastic_model;
  const calibration = forecastData.probabilistic_forecast;
  const strategy = forecastData.adaptation_strategy;

  if (compact) {
    return (
      <div className="glass-card shadow-glass rounded-[2rem] p-7 transition-all duration-500 h-full flex flex-col group relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 blur-2xl -mr-8 -mt-8"></div>
        
        <div className="flex items-center gap-3 mb-6 relative z-10 border-b border-base-text/5 pb-4">
          <div className="p-2 bg-base-text/5 rounded-xl text-base-text/40">
            <Cpu size={16} />
          </div>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-base-text/50">Core Diagnostics</h3>
        </div>
        
        <div className="space-y-4 flex-1 relative z-10">
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5 group-hover:border-accent/10 transition-colors">
            <div className="flex items-center gap-2 mb-2 text-[9px] font-black text-accent uppercase tracking-widest">
              <Target size={12} /> Optimization
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-base-text/40 lowercase">Service Level</span>
              <span className="text-sm font-black text-base-text">{(stochastic?.target_service_level * 100).toFixed(0)}%</span>
            </div>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/5 group-hover:border-accent/10 transition-colors">
            <div className="flex items-center gap-2 mb-2 text-[9px] font-black text-emerald-500 uppercase tracking-widest">
              <ShieldCheck size={12} /> Calibration
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-base-text/40 lowercase">Entropy Target</span>
              <span className="text-sm font-black text-base-text">{calibration?.coverage_metric_target || '0.92'}</span>
            </div>
          </div>

          <div className="mt-auto pt-4 border-t border-base-text/5">
            <div className="flex items-center gap-2 text-[9px] text-accent font-black uppercase tracking-[0.2em]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
              </span>
              Stochastic Sync Active
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card shadow-glass rounded-[2.5rem] p-10 transition-all duration-500 col-span-full mb-10 group overflow-hidden relative">
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] -mr-32 -mb-32"></div>
      
      <div className="flex items-center gap-4 mb-10 border-b border-base-text/5 pb-6 relative z-10">
        <div className="p-3 bg-accent/10 rounded-2xl text-accent">
          <Activity size={24} />
        </div>
        <div className="space-y-1">
          <h3 className="text-3xl font-serif font-black tracking-tight text-base-text">Transparency Hub</h3>
          <p className="text-xs font-bold text-base-text/30 uppercase tracking-[0.2em]">Probabilistic Engine Diagnostics</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        
        {/* Panel 1: Stochastic Optimization */}
        <div className="bg-white/5 border border-white/5 rounded-[2rem] p-8 group/card transition-all hover:bg-white/10 hover:border-accent/20">
          <div className="flex items-center gap-2 mb-6 text-accent font-black uppercase text-[10px] tracking-[0.2em]">
            <Target size={16} /> Newsvendor Logic
          </div>
          <div className="space-y-4 text-xs">
            <div className="flex justify-between items-center p-3 rounded-xl bg-base-text/5">
              <span className="font-bold text-base-text/40 uppercase">Target Service</span>
              <span className="font-black text-base-text">{(stochastic?.target_service_level * 100).toFixed(0)}%</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-accent text-white shadow-lg shadow-accent/20">
              <span className="font-bold uppercase">Optimal Q</span>
              <span className="font-black text-xl">{stochastic?.optimal_production_quantity_Q}</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-base-text/5">
              <span className="font-bold text-base-text/40 uppercase">Standard Dev (σ)</span>
              <span className="font-black text-base-text">{stochastic?.demand_std_sigma}</span>
            </div>
            <div className="border-t border-base-text/5 mt-3 pt-3 space-y-2">
              <div className="flex justify-between items-center text-[10px]">
                <span className="font-bold text-base-text/20 uppercase tracking-widest">Marginal Waste Risk</span>
                <span className="font-black text-orange-500">{(stochastic?.marginal_waste_probability * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between items-center text-[10px]">
                <span className="font-bold text-base-text/20 uppercase tracking-widest">Cost Sensitivity</span>
                <span className="font-black text-orange-500">₹{stochastic?.cost_sensitivity_inr}/unit</span>
              </div>
            </div>
          </div>
        </div>

        {/* Panel 2: Calibration */}
        <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-[2rem] p-8 group/card transition-all hover:border-emerald-500/20">
          <div className="flex items-center gap-2 mb-6 text-emerald-500 font-black uppercase text-[10px] tracking-[0.2em]">
            <ShieldCheck size={16} /> Confidence Calibration
          </div>
          <div className="space-y-4 text-xs">
            <div className="flex justify-between items-center p-3 rounded-xl bg-white/10">
              <span className="font-bold text-emerald-500/60 uppercase">Coverage Target</span>
              <span className="font-black text-emerald-600">{calibration?.coverage_metric_target}</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-white/10">
              <span className="font-bold text-emerald-500/60 uppercase">Mean Estimate (μ)</span>
              <span className="font-black text-emerald-600">{calibration?.mean_attendance}</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20">
              <span className="font-bold uppercase">Interval P90</span>
              <span className="font-black">[{calibration?.prediction_interval_90?.lower_bound}, {calibration?.prediction_interval_90?.upper_bound}]</span>
            </div>
          </div>
        </div>

        {/* Panel 3: Adaptation */}
        <div className="bg-white/5 border border-white/5 rounded-[2rem] p-8 h-full flex flex-col justify-between group/card transition-all hover:bg-white/10 hover:border-accent/20">
          <div className="space-y-5">
            <div className="flex items-center gap-2 mb-2 text-accent/60 font-black uppercase text-[10px] tracking-[0.2em]">
              <Zap size={16} /> Adaptation Strategy
            </div>
            <p className="text-xs font-bold text-base-text/60 leading-relaxed italic">
              {strategy || "Feature weights dynamically adapt based on rolling tracking. System variance automatically scales with payload shifts."}
            </p>
          </div>
          <div className="mt-8 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2 text-[9px] text-accent font-black uppercase tracking-[0.2em]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Actively Learning Environment
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
