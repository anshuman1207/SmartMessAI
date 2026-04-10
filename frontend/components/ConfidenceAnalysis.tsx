import React from 'react';
import { ShieldAlert, ShieldCheck, HelpCircle, Activity, Target, Zap } from 'lucide-react';

interface Scenario {
  weather: string;
  event: string;
  menu_type: string;
  weekday: string;
  attendance_variation_percent: number;
}

interface Prediction {
  attendance: number;
  food_kg: number;
}

interface PredictionInterval {
  min: number;
  max: number;
}

interface ConfidenceAnalysisProps {
  confidenceScore: number;
  interval: PredictionInterval;
  scenario: Scenario;
  prediction: Prediction;
}

export default function ConfidenceAnalysis({ confidenceScore, interval, scenario, prediction }: ConfidenceAnalysisProps) {
  if (confidenceScore === undefined) return null;

  const getConfidenceLevel = (score: number) => {
    if (score >= 0.8) return { label: 'High Confidence', color: 'text-emerald-500', bg: 'bg-emerald-500', icon: <ShieldCheck className="w-4 h-4"/> };
    if (score >= 0.5) return { label: 'Moderate', color: 'text-amber-500', bg: 'bg-amber-500', icon: <HelpCircle className="w-4 h-4"/> };
    return { label: 'Low Certainty', color: 'text-orange-600', bg: 'bg-orange-600', icon: <ShieldAlert className="w-4 h-4"/> };
  };

  const level = getConfidenceLevel(confidenceScore);
  const percentScore = Math.round(confidenceScore * 100);

  return (
    <div className="glass-card shadow-glass rounded-[2rem] p-10 transition-all duration-500 w-full mb-8 relative overflow-hidden group">
      {/* Decorative accent glow */}
      <div className={`absolute top-0 right-0 w-48 h-48 blur-[100px] opacity-10 -mr-20 -mt-20 transition-colors ${level.bg}`}></div>
      
      <div className="flex items-center justify-between mb-8 relative z-10 border-b border-base-text/5 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-base-text/5 rounded-2xl text-base-text/60">
            <Activity size={20} />
          </div>
          <h3 className="text-2xl font-serif font-bold tracking-tight text-base-text">Execution Intelligence</h3>
        </div>
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-base-text/5 border border-base-text/5 text-[10px] font-black uppercase tracking-[0.2em] text-base-text/40">
           {level.label}
        </div>
      </div>
      
      <div className="flex flex-wrap gap-8 relative z-10 w-full">
        
        {/* Scenario Details Output */}
        <div className="flex-1 min-w-[280px] space-y-5 p-7 rounded-[1.5rem] bg-white/5 border border-white/5 hover:border-white/10 transition-all">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-base-text/30">
            <Zap size={12} /> Live Scenario
          </div>
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-base-text/40 uppercase">Weather</span>
              <span className="text-xs font-bold text-base-text/70 capitalize">{scenario.weather}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-base-text/40 uppercase">Event</span>
              <span className="text-xs font-bold text-base-text/70 capitalize">{scenario.event}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-base-text/40 uppercase">Shift</span>
              <span className={`text-xs font-black ${scenario.attendance_variation_percent > 0 ? 'text-emerald-500' : 'text-orange-500'}`}>
                {scenario.attendance_variation_percent > 0 ? '+' : ''}{scenario.attendance_variation_percent}%
              </span>
            </div>
          </div>
        </div>

        {/* Prediction Results & Interval */}
        <div className="flex-1 min-w-[280px] space-y-5 p-7 rounded-[1.5rem] bg-accent/5 border border-accent/10 relative overflow-hidden group/target">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-accent/60">
            <Target size={12} /> Prediction Target
          </div>
          
          <div className="flex flex-col gap-6">
            <div className="flex flex-col">
              <span className="text-5xl font-serif font-black text-accent tracking-tighter leading-none">{prediction.attendance}</span>
              <span className="text-[10px] font-bold text-accent/50 uppercase tracking-widest mt-1 ml-1">Expected Meals</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-black text-accent/40 uppercase tracking-widest">
                <span>Min {interval.min}</span>
                <span>Max {interval.max}</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-accent/20 overflow-hidden relative">
                <div 
                  className="absolute h-full bg-accent rounded-full transition-all duration-1000"
                  style={{ 
                    left: `${Math.max(0, (interval.min / (prediction.attendance * 1.5)) * 100)}%`, 
                    right: `${100 - Math.min(100, (interval.max / (prediction.attendance * 1.5)) * 100)}%` 
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Confidence Score */}
        <div className="flex-1 min-w-[280px] space-y-5 p-7 rounded-[1.5rem] bg-white/5 border border-white/5 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-base-text/30">
            <Activity size={12} /> Logic Confidence
          </div>
          
          <div className="space-y-4">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-serif font-black text-base-text tracking-tighter leading-none">{percentScore}%</span>
              <span className="text-[10px] font-bold text-base-text/30 uppercase">Certainty</span>
            </div>
            <div className="w-full bg-base-text/10 rounded-full h-1.5 overflow-hidden">
              <div 
                className={`${level.bg} h-full rounded-full transition-all duration-[1500ms] ease-out shadow-[0_0_10px_rgba(0,0,0,0.1)]`} 
                style={{ width: `${percentScore}%` }}
              ></div>
            </div>
          </div>
          
          <p className="text-[9px] font-bold text-base-text/30 leading-relaxed uppercase tracking-wider">
            Patterns matched against current dataset.
          </p>
        </div>
        
      </div>
    </div>
  );
}
