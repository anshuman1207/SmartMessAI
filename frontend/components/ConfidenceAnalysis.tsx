import React from 'react';
import { ShieldAlert, ShieldCheck, HelpCircle } from 'lucide-react';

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
 if (score >= 0.8) return { label: 'High Confidence', color: 'text-green-600 ', bg: 'bg-[#607D8B]', icon: <ShieldCheck className="w-5 h-5"/> };
 if (score >= 0.5) return { label: 'Moderate Confidence', color: 'text-yellow-600 ', bg: 'bg-yellow-500', icon: <HelpCircle className="w-5 h-5"/> };
 return { label: 'Low Confidence', color: 'text-red-600 ', bg: 'bg-[#C26738]', icon: <ShieldAlert className="w-5 h-5"/> };
 };

 const level = getConfidenceLevel(confidenceScore);
 const percentScore = Math.round(confidenceScore * 100);

 return (
 <div className="bg-card-bg backdrop-blur-xl border border-base-text/20 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-2xl p-8 transition-all duration-300 w-full mb-6 relative overflow-hidden">
 <h3 className="text-xl font-serif font-bold tracking-tight text-base-text/70 mb-4">Confidence Analysis</h3>
 
 <div className="flex flex-wrap gap-8 md:gap-8">
 
 {/* Scenario Details Output */}
 <div className="flex-1 min-w-[220px] space-y-3 p-8 rounded-2xl bg-base-bg border border-base-text/20">
 <h4 className="text-sm font-semibold text-base-text/70 uppercase tracking-wider">Active Scenario</h4>
 <div className="grid grid-cols-2 gap-2 text-sm text-base-text/70">
 <div><span className="text-base-text/70">Weather:</span> <span className="font-medium capitalize">{scenario.weather}</span></div>
 <div><span className="text-base-text/70">Event:</span> <span className="font-medium capitalize">{scenario.event}</span></div>
 <div><span className="text-base-text/70">Menu:</span> <span className="font-medium capitalize">{scenario.menu_type}</span></div>
 <div><span className="text-base-text/70">Variation:</span> <span className="font-medium">{scenario.attendance_variation_percent > 0 ? '+' : ''}{scenario.attendance_variation_percent}%</span></div>
 </div>
 </div>

 {/* Prediction Results & Interval */}
 <div className="flex-1 min-w-[220px] space-y-3 p-8 rounded-2xl bg-badge-bg border border-accent/20">
 <h4 className="text-sm font-semibold text-accent uppercase tracking-wider">Prediction Target</h4>
 <div className="flex flex-col gap-2">
 <div className="flex justify-between items-end">
 <span className="text-3xl font-serif font-extrabold text-accent">{prediction.attendance}</span>
 <span className="text-sm text-accent font-medium mb-1">Expected Meals</span>
 </div>
 
 <div>
 <div className="flex justify-between text-xs text-accent mb-1">
 <span>Min: {interval.min}</span>
 <span>Max: {interval.max}</span>
 </div>
 {/* Range band visualization */}
 <div className="w-full h-2 rounded-full bg-badge-bg overflow-hidden relative">
 <div 
 className="absolute h-full bg-accent rounded-full"
 style={{ 
 left: `${Math.max(0, (interval.min / (prediction.attendance * 1.5)) * 100)}%`, 
 right: `${100 - Math.min(100, (interval.max / (prediction.attendance * 1.5)) * 100)}%` 
 }}
 />
 <div 
 className="absolute h-full w-1.5 bg-card-bg inset-y-0"
 style={{ left: `${(prediction.attendance / (prediction.attendance * 1.5)) * 100}%`, marginLeft: '-3px' }}
 />
 </div>
 <div className="text-[10px] text-center text-accent mt-1 uppercase tracking-wide">Prediction Interval Range</div>
 </div>
 </div>
 </div>

 {/* Confidence Score */}
 <div className="flex-1 min-w-[220px] flex flex-col justify-center p-8 rounded-2xl bg-base-bg border border-base-text/20">
 <div className="flex items-center gap-2 mb-2">
 <div className={level.color}>{level.icon}</div>
 <span className={`font-bold text-lg ${level.color}`}>{level.label}</span>
 </div>
 <div className="flex items-end gap-2 mb-2">
 <span className="text-4xl font-serif font-extrabold text-base-text/70 leading-none">{percentScore}%</span>
 <span className="text-sm text-base-text/70 font-medium pb-1">Certainty</span>
 </div>
 <div className="w-full bg-base-bg rounded-full h-2">
 <div className={`${level.bg} h-2 rounded-full transition-all duration-500`} style={{ width: `${percentScore}%` }}></div>
 </div>
 <p className="text-xs text-base-text/70 mt-2">
 Confidence drops with extreme weather, unexpected events, or high variance.
 </p>
 </div>
 
 </div>
 </div>
 );
}
