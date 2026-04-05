import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle2 } from 'lucide-react';

interface AlertSystemProps {
 current: number;
 predicted: number;
}

export default function AlertSystem({ current, predicted }: AlertSystemProps) {
 if (!predicted) return null;

 const wastePercent = ((current - predicted) / predicted) * 100;
  
 let config = {
 icon: <CheckCircle2 className="w-5 h-5 text-emerald-500"/>,
 message:"Cooking optimized 🟢",
 containerClass:"bg-emerald-500/10 border-emerald-500/20 backdrop-blur-md shadow-sm",
 textClass:"text-emerald-700 dark:text-emerald-400 font-extrabold"
 };

 if (wastePercent > 20) {
 config = {
 icon: <AlertTriangle className="w-5 h-5 text-orange-600"/>,
 message:"High waste expected. Reduce cooking ⚠️",
 containerClass:"bg-orange-500/15 border-orange-500/30 backdrop-blur-md shadow-sm",
 textClass:"text-orange-700 dark:text-orange-400 font-extrabold"
 };
 } else if (wastePercent >= 10) {
 config = {
 icon: <AlertCircle className="w-5 h-5 text-amber-500"/>,
 message:"Moderate waste. Monitor closely",
 containerClass:"bg-amber-500/10 border-amber-500/20 backdrop-blur-md shadow-sm",
 textClass:"text-amber-700 dark:text-amber-400 font-extrabold"
 };
 }

 return (
 <div className={`mt-4 flex items-center gap-3 p-8 rounded-2xl border animate-in fade-in slide-in-from-top-4 transition-all duration-300 ${config.containerClass}`}>
 {config.icon}
 <span className={`font-semibold text-sm ${config.textClass}`}>
 {config.message}
 </span>
 </div>
 );
}
