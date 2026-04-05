import React from 'react';
import { Calendar, TrendingDown, TrendingUp, AlertTriangle } from 'lucide-react';

interface RecommendationCardProps {
 predicted: number;
 current: number;
 weather: string;
 menu: string;
}

export default function RecommendationCard({ predicted, current, weather, menu }: RecommendationCardProps) {
 const recommended = Math.round(predicted * 0.9);
 const change = current - recommended;
 const isReduction = change > 0;
 const changeAbs = Math.abs(change);

 const changePercent = (changeAbs / current) * 100;
  
 let confidence = 'High';
 let confidenceColor = 'text-accent bg-badge-bg/20 border-accent/20';
  
 if (changePercent < 10) {
 confidence = 'High';
 confidenceColor = 'text-accent bg-badge-bg/20 border-accent/30';
 } else if (changePercent < 20) {
 confidence = 'Medium';
 confidenceColor = 'text-amber-700 bg-amber-50 border-amber-200';
 } else {
 confidence = 'Low';
 confidenceColor = 'text-orange-700 bg-orange-50 border-orange-200';
 }

 const getExplanation = () => {
 const w = weather.toLowerCase();
 const m = menu.toLowerCase();
  
 if (w === 'rainy' || w === 'stormy') return '🌧 Rain reduces attendance';
 if (m === 'special' || m === 'biryani') return '🔥 Higher demand expected';
 return '📊 Trend based projection';
 };

 return (
 <div className="bg-card-bg backdrop-blur-xl rounded-2xl shadow-lg border border-accent/20 p-8 flex flex-col gap-5 transition-all duration-300 hover:shadow-xl w-full">
 <div className="flex items-center gap-2 border-b border-accent/20 pb-3">
 <Calendar className="text-accent"size={22} />
 <h3 className="text-lg font-serif font-bold text-base-text/70">Today's Recommendation</h3>
 </div>
  
 <div className="grid grid-cols-2 gap-8">
 <div className="flex flex-col gap-1 bg-base-bg p-3 rounded-2xl border border-accent/10">
 <span className="text-sm font-medium text-base-text/70">Target Serve</span>
 <span className="text-2xl font-serif font-bold text-base-text/70">{recommended} <span className="text-sm font-medium text-base-text/70">meals</span></span>
 </div>
  
 <div className="flex flex-col gap-1 bg-base-bg p-3 rounded-2xl border border-accent/10">
 <span className="text-sm font-medium text-base-text/70">
 {isReduction ? 'Reduce by' : 'Increase by'}
 </span>
 <div className="flex items-center gap-1.5">
 {isReduction ? (
 <TrendingDown className="text-orange-600"size={20} />
 ) : (
 <TrendingUp className="text-accent"size={20} />
 )}
 <span className="text-2xl font-serif font-bold text-base-text/70">{changeAbs} <span className="text-sm font-medium text-base-text/70">meals</span></span>
 </div>
 </div>
 </div>
  
 <div className="flex flex-col gap-3 pt-2">
 <div className="flex justify-between items-center">
 <span className="text-sm font-semibold text-base-text/70">Reason</span>
 <span className="text-sm font-medium text-base-text/70">{getExplanation()}</span>
 </div>
  
 <div className="flex justify-between items-center">
 <span className="text-sm font-semibold text-base-text/70">Confidence Level</span>
 <span className={`text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full border ${confidenceColor} flex items-center gap-1`}>
 {confidence === 'Low' && <AlertTriangle size={12} />}
 {confidence}
 </span>
 </div>
 </div>
 </div>
 );
}
