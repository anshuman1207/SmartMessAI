import React from 'react';
import { AlertTriangle, ShieldAlert, Sparkles } from 'lucide-react';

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
    <div className={`group relative flex items-center gap-6 glass-card p-8 rounded-3xl border-l-4 transition-all duration-500 hover:shadow-2xl overflow-hidden
      ${isCritical ? 'border-l-orange-600 border-orange-500/20 bg-orange-500/5' : 'border-l-amber-500 border-amber-500/20 bg-amber-500/5'}`}>
      
      {/* Dynamic Pulse Glow */}
      <div className={`absolute top-0 left-0 w-full h-full opacity-10 animate-pulse pointer-events-none ${isCritical ? 'bg-orange-500/20' : 'bg-amber-500/20'}`}></div>
      
      <div className={`shrink-0 rounded-2xl p-3.5 shadow-glass transition-transform duration-500 group-hover:scale-110 
        ${isCritical ? 'bg-orange-500/20 text-orange-600' : 'bg-amber-500/20 text-amber-600'}`}>
        <ShieldAlert size={24} />
      </div>
      
      <div className="relative z-10 space-y-1">
        <div className="flex items-center gap-2">
           <h3 className="text-lg font-serif font-black tracking-tight uppercase italic flex items-center gap-2">
             {isCritical ? 'Critical Waste Risk' : 'Optimization Warning'}
           </h3>
           <span className="animate-bounce">⚠️</span>
        </div>
        <p className="text-sm font-semibold text-base-text/60 leading-relaxed max-w-md">
          Predicted surplus of <span className={`px-2 py-0.5 rounded-lg font-black ${isCritical ? 'bg-orange-500/20 text-orange-600' : 'bg-amber-500/20 text-amber-600'}`}>
            {wasteAmount}kg ({wastePercentage}%)
          </span> detected for this scenario.
        </p>
      </div>
      
      <div className="absolute right-4 bottom-4 p-8 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
         <Sparkles size={48} className={isCritical ? 'text-orange-500' : 'text-amber-500'} />
      </div>
    </div>
  );
}
