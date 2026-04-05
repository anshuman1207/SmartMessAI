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

export default function StatCard({ title, value, icon, trend, trendColor, accent = 'bg-badge-bg', subtext }: StatCardProps) {
 return (
 <div className="group relative flex flex-col justify-between overflow-hidden bg-card-bg backdrop-blur-xl border border-border-subtle shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-2xl transition-all duration-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 p-8 h-full">
 
 <div className="flex items-center justify-between mb-4">
 <p className="text-sm font-medium text-base-text/70">{title}</p>
 <div className="rounded-2xl bg-base-bg border border-border-subtle p-2.5 text-base-text/70 group-hover:scale-110 group-hover:text-accent transition-all duration-300 shadow-sm">
 {icon}
 </div>
 </div>
 
 <div className="flex flex-col gap-1 bottom-0 mt-auto">
 <h2 className="text-3xl font-serif font-bold text-base-text tracking-tight">{value}</h2>
 {subtext}
 {trend && (
 <span className={`text-sm font-semibold mt-1 ${trendColor || 'text-base-text/70 '}`}>
 {trend}
 </span>
)}
 </div>
 </div>
);
}
