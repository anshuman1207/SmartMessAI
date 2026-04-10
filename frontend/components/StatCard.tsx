import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number | React.ReactNode;
  icon: React.ReactNode;
  trend?: string;
  trendColor?: string;
  accent?: string;
  subtext?: React.ReactNode;
}

export default function StatCard({ title, value, icon, trend, trendColor, accent = 'bg-accent/10', subtext }: StatCardProps) {
  return (
    <div className="glass-card shadow-glass rounded-3xl p-8 transition-all duration-500 hover:shadow-2xl hover-glass flex flex-col justify-between h-full group relative overflow-hidden">
      {/* Accent Glow */}
      <div className={`absolute top-0 right-0 w-24 h-24 blur-3xl opacity-5 -mr-8 -mt-8 transition-opacity group-hover:opacity-10 ${accent}`}></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-base-text/40">{title}</p>
          <div className="p-3 rounded-2xl bg-base-text/5 text-base-text/50 group-hover:bg-accent/10 group-hover:text-accent transition-all duration-500 shadow-sm">
            {icon}
          </div>
        </div>
        
        <div className="space-y-1">
          <h2 className="text-4xl font-serif font-black text-base-text tracking-tighter leading-none">
            {value}
          </h2>
          {trend && (
            <div className={`flex items-center gap-1.5 text-xs font-bold mt-2 ${trendColor || 'text-base-text/60'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
              {trend}
            </div>
          )}
        </div>
      </div>
      
      <div className="relative z-10 mt-6 min-h-[40px]">
        {subtext}
      </div>
    </div>
  );
}
