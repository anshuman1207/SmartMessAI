import React from 'react';
import { IndianRupee, TrendingDown, TrendingUp } from 'lucide-react';

interface CostMeterProps {
 current: number;
 predicted: number;
 costPerMeal?: number;
}

export default function CostMeter({ current, predicted, costPerMeal = 50 }: CostMeterProps) {
 const waste = current - predicted;
 const cost = Math.abs(waste * costPerMeal);
 const isWaste = waste > 0;

 return (
 <div className="bg-card-bg backdrop-blur-xl rounded-2xl shadow-lg border border-accent/20 p-8 flex flex-col gap-8 transition-all duration-300 hover:shadow-xl w-full h-full justify-center">
 <div className="flex items-center gap-2 border-b border-accent/20 pb-3">
 <div className={`p-2 rounded-2xl ${isWaste ? 'bg-orange-50 ' : 'bg-badge-bg/20 '}`}>
 <IndianRupee className={isWaste ? 'text-[#8B4513]' : 'text-accent'} size={20} />
 </div>
 <h3 className="text-lg font-serif font-bold text-base-text/70">
 {isWaste ? 'Waste Cost' : 'Savings'}
 </h3>
 </div>
 
 <div className="flex flex-col gap-1">
 <span className="text-sm font-medium text-base-text/70">
 {isWaste ? 'Financial Loss Today' : 'Capital Saved Today'}
 </span>
 <div className="flex items-baseline gap-2">
 <span className={`text-4xl font-serif font-extrabold tracking-tight ${isWaste ? 'text-[#8B4513] ' : 'text-accent '}`}>
 ₹{cost.toLocaleString()}
 </span>
 </div>
 </div>
 
 <div className="mt-2 flex items-center justify-between text-sm pt-3 border-t border-accent/20">
 <span className="text-base-text/70 font-medium tracking-wide">
 Cost per meal: ₹{costPerMeal}
 </span>
 <div className={`flex items-center gap-1 font-bold ${isWaste ? 'text-orange-600' : 'text-accent'}`}>
 {isWaste ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
 <span>{isWaste ? '↑ Impact' : '↓ Controlled'}</span>
 </div>
 </div>
 </div>
 );
}
