import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface AlertCardProps {
 show: boolean;
 wastePercentage: number;
 wasteAmount: number;
 level: string;
}

export default function AlertCard({ show, wastePercentage, wasteAmount, level }: AlertCardProps) {
 if (!show) return null;

 const isCritical = level === 'critical';

 return (
 <div className={`flex items-center gap-8 bg-card-bg backdrop-blur-xl border-l-4 ${isCritical ? 'border-l-red-500 border-red-200/50 ' : 'border-l-orange-500 border-orange-200/50 '} shadow-[0_4px_20px_rgba(0,0,0,0.05)] rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 pr-6 relative overflow-hidden`}>
 <div className={`shrink-0 rounded-2xl p-2.5 shadow-sm transition-transform hover:scale-105 ${isCritical ? 'bg-red-50 text-red-600 border border-red-100 ' : 'bg-orange-50 text-orange-600 border border-orange-100 '}`}>
 <AlertTriangle size={22} />
 </div>
 <div>
 <h3 className={`text-base flex items-center gap-2 font-bold tracking-tight capitalize ${isCritical ? 'text-red-700 ' : 'text-orange-700 '}`}>
 {isCritical ? 'Critical Waste Alert' : 'Waste Warning'}
 </h3>
 <p className="mt-0.5 text-sm font-medium text-base-text/70 leading-relaxed">
 Projected waste: <strong className={`${isCritical ? 'text-red-600 bg-red-50 ' : 'text-orange-600 bg-orange-50 '} px-1.5 py-0.5 rounded ml-1 mr-1`}>{wasteAmount}kg ({wastePercentage}%)</strong>. This requires immediate intervention.
 </p>
 </div>
 </div>
 );
}
