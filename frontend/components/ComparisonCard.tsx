import React from 'react';
import { ArrowDown } from 'lucide-react';

interface ComparisonCardProps {
 title?: string;
 beforeWaste: number;
 beforeCost: number;
 afterWaste: number;
 afterCost: number;
}

export default function ComparisonCard({ title, beforeWaste, beforeCost, afterWaste, afterCost }: ComparisonCardProps) {
 const wasteReduction = Math.round(((beforeWaste - afterWaste) / beforeWaste) * 100);
 const costReduction = beforeCost - afterCost;

 return (
 <div className="bg-card-bg backdrop-blur-xl border border-base-text/20 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-2xl p-8 transition-all duration-300">
 <h3 className="text-xl font-semibold tracking-tight text-base-text/70 mb-6">{title || 'Impact Comparison'}</h3>
 
 <div className="flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-8">
 
 {/* Before Section */}
 <div className="flex-1 bg-red-50/50 rounded-2xl p-8 border border-red-100 w-full relative overflow-hidden group">
 <div className="absolute top-0 right-0 w-32 h-32 bg-[#C26738]/5 rounded-full blur-2xl group-hover:bg-[#C26738]/10 transition-colors"></div>
 <h4 className="text-red-800 font-semibold mb-4 text-sm uppercase tracking-wider relative z-10 flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-[#C26738]"></span> Traditional Before
 </h4>
 <div className="space-y-4 relative z-10">
 <div className="flex justify-between items-center">
 <span className="text-red-900/70 text-sm font-medium">Waste</span>
 <span className="text-red-700 font-bold text-xl">{beforeWaste}%</span>
 </div>
 <div className="flex justify-between items-center">
 <span className="text-red-900/70 text-sm font-medium">Cost Loss</span>
 <span className="text-red-700 font-bold text-xl">₹{beforeCost}</span>
 </div>
 </div>
 </div>

 {/* VS Badge */}
 <div className="hidden sm:flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-base-bg border border-base-text/20 text-base-text/70 font-bold shadow-sm z-10 text-sm backdrop-blur-md">
 VS
 </div>

 {/* After Section */}
 <div className="flex-1 bg-green-50/50 rounded-2xl p-8 border border-green-100 w-full relative overflow-hidden group">
 <div className="absolute top-0 right-0 w-32 h-32 bg-[#607D8B]/5 rounded-full blur-2xl group-hover:bg-[#607D8B]/10 transition-colors"></div>
 <h4 className="text-green-800 font-semibold mb-4 text-sm uppercase tracking-wider relative z-10 flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-icon-blue"></span> SmartMess AI
 </h4>
 <div className="space-y-4 relative z-10">
 <div className="flex justify-between items-center">
 <span className="text-green-900/70 text-sm font-medium">Waste</span>
 <span className="text-green-700 font-bold text-xl">{afterWaste}%</span>
 </div>
 <div className="flex justify-between items-center">
 <span className="text-green-900/70 text-sm font-medium">Cost Loss</span>
 <span className="text-green-700 font-bold text-xl">₹{afterCost}</span>
 </div>
 </div>
 </div>

 </div>

 {/* Summary Footer */}
 <div className="mt-6 pt-5 border-t border-base-text/20 flex items-center justify-center gap-2 text-icon-blue font-medium">
 <div className="p-1 rounded-full bg-emerald-100 text-icon-blue">
 <ArrowDown size={16} className="animate-bounce"/>
 </div>
 Waste reduced by {wasteReduction}% — Savings of ₹{costReduction} every cycle
 </div>
 </div>
 );
}
