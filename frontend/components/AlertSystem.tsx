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
 icon: <CheckCircle2 className="w-5 h-5 text-accent"/>,
 message:"Cooking optimized 🟢",
 containerClass:"bg-badge-bg/20 border-accent/20",
 textClass:"text-accent"
 };

 if (wastePercent > 20) {
 config = {
 icon: <AlertTriangle className="w-5 h-5 text-orange-600"/>,
 message:"High waste expected. Reduce cooking ⚠️",
 containerClass:"bg-orange-50 border-orange-200",
 textClass:"text-orange-900"
 };
 } else if (wastePercent >= 10) {
 config = {
 icon: <AlertCircle className="w-5 h-5 text-amber-600"/>,
 message:"Moderate waste. Monitor closely",
 containerClass:"bg-amber-50 border-amber-200",
 textClass:"text-amber-900"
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
