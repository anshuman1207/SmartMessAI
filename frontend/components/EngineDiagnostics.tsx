import React from 'react';
import { Target, ShieldCheck, Zap, Activity } from 'lucide-react';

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
     <div className="bg-card-bg/50 backdrop-blur-xl border border-accent/20 shadow-sm rounded-2xl p-6 transition-all duration-300 h-full flex flex-col">
       <div className="flex items-center gap-2 mb-4 border-b border-accent/20 pb-3">
         <Activity size={18} className="text-accent" />
         <h3 className="text-sm font-bold uppercase tracking-wider text-base-text/70">Engine Diagnostics</h3>
       </div>
       
       <div className="space-y-4 flex-1">
         <div className="bg-base-bg/50 p-3 rounded-xl border border-accent/10">
           <div className="flex items-center gap-2 mb-2 text-[10px] font-bold text-accent uppercase tracking-widest">
             <Target size={12} /> Optimization
           </div>
           <div className="flex justify-between text-xs">
             <span className="text-base-text/60">Service Level</span>
             <span className="font-bold text-base-text">{(stochastic?.target_service_level * 100).toFixed(0)}%</span>
           </div>
         </div>

         <div className="bg-base-bg/50 p-3 rounded-xl border border-accent/10">
           <div className="flex items-center gap-2 mb-2 text-[10px] font-bold text-icon-blue uppercase tracking-widest">
             <ShieldCheck size={12} /> Calibration
           </div>
           <div className="flex justify-between text-xs">
             <span className="text-base-text/60">Coverage</span>
             <span className="font-bold text-base-text">{calibration?.coverage_metric_target}</span>
           </div>
         </div>

         <div className="mt-auto pt-3 border-t border-accent/10">
           <div className="flex items-center gap-2 text-[10px] text-accent font-bold uppercase tracking-widest">
             <span className="relative flex h-1.5 w-1.5">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
               <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent"></span>
             </span>
             Learning Active
           </div>
         </div>
       </div>
     </div>
   );
 }

 return (
 <div className="bg-card-bg backdrop-blur-xl border border-accent/20 shadow-[0_8px_30px_rgba(139,69,19,0.08)] rounded-2xl p-8 lg:p-8 transition-all duration-300 col-span-full mb-8">
 <div className="flex items-center gap-3 mb-6 border-b border-accent/20 pb-4">
 <div className="p-2 bg-accent rounded-2xl text-accent">
 <Activity size={24} />
 </div>
 <h3 className="text-2xl font-serif font-bold tracking-tight text-base-text/70">AI Engine Diagnostics & Model Transparency</h3>
 </div>
 
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
 
  {/* Panel 1: Stochastic Optimization */}
  <div className="bg-gradient-to-br from-card-bg to-base-bg border border-accent/20 rounded-2xl p-8 relative overflow-hidden group">
  <div className="absolute top-0 right-0 w-32 h-32 bg-badge-bg rounded-full blur-2xl group-hover:bg-badge-bg transition-colors"></div>
  <div className="flex items-center gap-2 mb-4 text-accent font-semibold relative z-10 uppercase text-sm tracking-wider">
  <Target size={18} /> Optimization (Newsvendor)
  </div>
  <div className="space-y-3 relative z-10 text-sm">
  <div className="flex justify-between items-center bg-card-bg p-2 rounded-2xl">
  <span className="text-base-text/70">Target Service Level</span>
  <span className="font-bold text-base-text/70">{(stochastic?.target_service_level * 100).toFixed(0)}%</span>
  </div>
  <div className="flex justify-between items-center bg-card-bg p-2 rounded-2xl">
  <span className="text-base-text/70">Optimal Prep (Q)</span>
  <span className="font-bold text-accent bg-accent px-2 py-0.5 rounded">{stochastic?.optimal_production_quantity_Q}</span>
  </div>
  <div className="flex justify-between items-center bg-card-bg p-2 rounded-2xl">
  <span className="text-base-text/70">Demand Std Dev (σ)</span>
  <span className="font-bold text-base-text/70">{stochastic?.demand_std_sigma}</span>
  </div>
  <div className="border-t border-accent/20 mt-3 pt-3 flex justify-between items-center">
  <span className="text-base-text/70 text-xs">Expected Structural Waste</span>
  <span className="font-bold text-orange-500 text-xs">{stochastic?.expected_structural_waste_kg} kg</span>
  </div>
  </div>
  </div>

  {/* Panel 2: Kalibrated Intervals */}
  <div className="bg-gradient-to-br from-emerald-50/50 to-teal-50/50 border border-emerald-100 rounded-2xl p-8 relative overflow-hidden group">
  <div className="absolute top-0 right-0 w-32 h-32 bg-icon-blue/5 rounded-full blur-2xl group-hover:bg-icon-blue/10 transition-colors"></div>
  <div className="flex items-center gap-2 mb-4 text-icon-blue font-semibold relative z-10 uppercase text-sm tracking-wider">
  <ShieldCheck size={18} /> Uncertainty Calibration
  </div>
  <div className="space-y-3 relative z-10 text-sm">
  <div className="flex justify-between items-center bg-card-bg p-2 rounded-2xl">
  <span className="text-base-text/70">Coverage Target</span>
  <span className="font-bold text-base-text/70">{calibration?.coverage_metric_target}</span>
  </div>
  <div className="flex justify-between items-center bg-card-bg p-2 rounded-2xl">
  <span className="text-base-text/70">Mean Estimate (μ)</span>
  <span className="font-bold text-base-text/70">{calibration?.mean_attendance}</span>
  </div>
  <div className="flex justify-between items-center bg-card-bg p-2 rounded-2xl">
  <span className="text-base-text/70">Prediction Interval</span>
  <span className="font-bold text-icon-blue bg-icon-blue/10 px-2 py-0.5 rounded">[{calibration?.prediction_interval_90?.lower_bound}, {calibration?.prediction_interval_90?.upper_bound}]</span>
  </div>
  <div className="border-t border-emerald-200/50 mt-3 pt-3 flex justify-between items-center">
  <span className="text-base-text/70 text-xs">Status</span>
  <span className="font-bold text-emerald-500 text-xs flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-icon-blue animate-pulse"></span> {calibration?.calibration_status}</span>
  </div>
  </div>
  </div>

  {/* Panel 3: Adaptation Strategy */}
  <div className="bg-gradient-to-br from-card-bg to-base-bg border border-accent/20 rounded-2xl p-8 relative overflow-hidden group h-full">
  <div className="absolute top-0 right-0 w-32 h-32 bg-badge-bg rounded-full blur-2xl group-hover:bg-badge-bg transition-colors"></div>
  <div className="flex items-center gap-2 mb-4 text-accent font-semibold relative z-10 uppercase text-sm tracking-wider">
  <Zap size={18} /> Adaptation Strategy
  </div>
  <p className="text-base-text/70 text-sm leading-relaxed relative z-10">
  {strategy ||"Feature weights dynamically adapt based on rolling tracking. System variance automatically scales with payload shifts."}
  </p>
  <div className="mt-4 pt-4 border-t border-accent/20 relative z-10">
  <div className="flex items-center gap-2 text-xs text-accent font-medium">
  <span className="relative flex h-2 w-2">
  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-badge-bg opacity-75"></span>
  <span className="relative inline-flex rounded-full h-2 w-2 bg-badge-bg"></span>
  </span>
  Actively Learning
  </div>
  </div>
  </div>

 </div>
 </div>
 );
}
