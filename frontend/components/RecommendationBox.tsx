import React from 'react';
import { Sparkles } from 'lucide-react';

interface RecommendationBoxProps {
 recommendations: string[];
 explanation?: string;
}

export default function RecommendationBox({ recommendations, explanation }: RecommendationBoxProps) {
 if (!recommendations || recommendations.length === 0) return null;

 return (
 <div className="flex flex-col gap-8 bg-card-bg backdrop-blur-xl border border-base-text/20 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-2xl transition-all duration-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 p-8 h-full relative overflow-hidden">
 
 <div className="flex items-center justify-between pb-4 border-b border-base-text/20">
 <h3 className="text-2xl font-semibold tracking-tight text-base-text/70 flex items-center gap-3">
 <Sparkles className="text-accent"size={24} />
 AI Execution Plan
 </h3>
 </div>
 
 {explanation && (
 <div className="bg-gradient-to-r from-card-bg to-base-bg p-8 rounded-2xl border border-accent/20">
 <p className="text-sm font-medium text-accent leading-relaxed">
 <span className="font-bold mr-2">Reasoning:</span>
 {explanation}
 </p>
 </div>
 )}

 <ul className="space-y-4 pt-2">
 {recommendations.map((rec, i) => {
 const isCritical = rec.includes('CRITICAL');
 const isWarning = rec.includes('WARNING');
 const colorClass = isCritical ? 'text-red-600 bg-red-50 border-red-100 ' : 
 isWarning ? 'text-orange-600 bg-orange-50 border-orange-100 ' : 
 'text-base-text/70 bg-card-bg border-transparent hover:border-base-text/20 :border-base-text/20';
 
 return (
 <li key={i} className={`text-sm font-medium flex items-start p-3 rounded-2xl border transition-colors ${colorClass}`}>
 <span className="mr-3 mt-0.5 opacity-60">•</span>
 <span className="leading-relaxed">{rec}</span>
 </li>
 );
 })}
 </ul>
 </div>
 );
}
