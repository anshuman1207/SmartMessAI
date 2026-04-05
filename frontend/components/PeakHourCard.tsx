import React from 'react';
import { Clock } from 'lucide-react';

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
    <div className="bg-badge-bg/50 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-border-subtle p-5 flex flex-col justify-center transition-all duration-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        <Clock size={64} className="text-accent" />
      </div>
      
      <div className="flex items-center justify-between pb-3 border-b border-border-subtle relative z-10">
        <h3 className="text-sm font-bold uppercase tracking-wider text-accent flex items-center gap-2">
          <Clock size={16} /> Peak Demand Window
        </h3>
        <span className="inline-flex items-center gap-1 bg-[#C26738]/10 text-[#C26738] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest border border-[#C26738]/20">
          🔥 High Load
        </span>
      </div>
      
      <div className="mt-4 flex flex-col gap-1 relative z-10 bottom-0">
        <div className="text-3xl font-serif font-bold text-base-text tracking-tight">
          {startTime} – {endTime} <span className="text-lg text-base-text/70">{timeSuffix}</span>
        </div>
      </div>
      
      <p className="text-xs font-semibold text-base-text/70 mt-4 pt-2 border-t border-border-subtle relative z-10">
        Highest crowd expected during this period
      </p>
    </div>
  );
}