import React from 'react';
import { Clock, Flame, Zap } from 'lucide-react';

interface PeakHourCardProps {
  weekday: string;
  mealType?: string;
  menuType?: string;
}

export default function PeakHourCard({ weekday, mealType = 'Lunch', menuType = 'Basic' }: PeakHourCardProps) {
  const isWeekend = weekday.toLowerCase() === 'saturday' || weekday.toLowerCase() === 'sunday';
  const isPopular = menuType.toLowerCase() === 'special' || menuType.toLowerCase() === 'biryani';
  const isDinner = mealType.toLowerCase() === 'dinner';
  
  let startTime = '';
  let endTime = '';
  
  if (isDinner) {
    startTime = isWeekend ? '7:00' : '8:00';
    endTime = isWeekend ? '8:00' : '9:00';
  } else {
    startTime = isWeekend ? '12:00' : '1:00';
    endTime = isWeekend ? '1:00' : '2:00';
  }
  
  // Extend peak window for popular menu
  if (isPopular) {
    if (isDinner) {
      startTime = isWeekend ? '6:30' : '7:30';
      endTime = isWeekend ? '8:30' : '9:30';
    } else {
      startTime = isWeekend ? '11:30' : '12:30';
      endTime = isWeekend ? '1:30' : '2:30';
    }
  }
  
  const timeSuffix = 'PM';

  return (
    <div className="glass-card shadow-glass rounded-3xl p-8 transition-all duration-500 hover:shadow-2xl hover-glass flex flex-col justify-between h-full group relative overflow-hidden">
      {/* Decorative accent glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-[80px] -mr-16 -mt-16 group-hover:bg-orange-500/10 transition-colors"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8 border-b border-base-text/5 pb-5">
          <div className="flex items-center gap-3">
             <div className="p-2.5 bg-orange-500/10 rounded-2xl text-orange-500">
               <Clock size={20} />
             </div>
             <h3 className="text-xl font-serif font-black tracking-tight text-base-text">Peak Window</h3>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-orange-500/10 text-orange-600 text-[9px] font-black uppercase tracking-widest border border-orange-500/20">
             <Flame size={10} className="fill-orange-500/20" /> Heavy Load
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="text-4xl font-serif font-black text-base-text tracking-tighter leading-none group-hover:scale-[1.02] transition-transform duration-500">
            {startTime} – {endTime} 
            <span className="text-xl text-base-text/30 ml-2 font-black uppercase tracking-widest">{timeSuffix}</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-bold text-base-text/30 uppercase tracking-[0.2em]">
            <Zap size={10} className="text-orange-500/50" /> Crowding threshold active
          </div>
        </div>
      </div>
      
      <div className="relative z-10 mt-8 pt-4 border-t border-base-text/5">
         <p className="text-[10px] font-bold text-base-text/40 uppercase tracking-widest leading-relaxed">
           Calculated from {menuType} menu patterns. Max staffing recommended.
         </p>
      </div>
    </div>
  );
}