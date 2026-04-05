import React from 'react';
import { CloudRain, Utensils, CalendarDays, TrendingUp, TrendingDown } from 'lucide-react';

interface DriversCardProps {
 shapData?: {
 method: string;
 base_value: number;
 feature_contributions: {
 weather: number;
 menu: number;
 weekday: number;
 };
 };
}

export default function DriversCard({ shapData }: DriversCardProps) {
 const drivers = shapData ? [
 { id: '1', label: 'Weather Impact', icon: <CloudRain size={18} />, impact: Math.round(shapData.feature_contributions.weather) },
 { id: '2', label: 'Menu Impact', icon: <Utensils size={18} />, impact: Math.round(shapData.feature_contributions.menu) },
 { id: '3', label: 'Day Impact', icon: <CalendarDays size={18} />, impact: Math.round(shapData.feature_contributions.weekday) },
 ] : [
 { id: '1', label: 'Weather (Rain)', icon: <CloudRain size={18} />, impact: -20 },
 { id: '2', label: 'Menu (Biryani)', icon: <Utensils size={18} />, impact: 15 },
 { id: '3', label: 'Day (Sunday)', icon: <CalendarDays size={18} />, impact: -10 },
 ];

 const method = shapData?.method ||"High Confidence";

 return (
 <div className="bg-card-bg/70 backdrop-blur-xl border border-base-text/20 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-2xl p-8 transition-all duration-300 flex flex-col h-full">
 <div className="flex items-center justify-between mb-4">
 <h3 className="text-xl font-semibold tracking-tight text-base-text/70">Interpretable Drivers</h3>
 </div>
 
 <p className="text-sm text-base-text/70 mb-6">Key factors explaining why demand is shifting from the baseline average.</p>

 <div className="space-y-4 flex-1">
 {drivers.map((driver) => {
 const isPositive = driver.impact > 0;
 return (
 <div key={driver.id} className="flex items-center justify-between p-3 rounded-2xl bg-base-bg border border-base-text/20 hover:border-accent/20 transition-colors group">
 <div className="flex items-center gap-3">
 <div className={`p-2 rounded-2xl ${isPositive ? 'bg-badge-bg text-accent ' : 'bg-base-bg text-base-text/70 '} group-hover:scale-110 transition-transform`}>
 {driver.icon}
 </div>
 <span className="font-medium text-base-text/70">{driver.label}</span>
 </div>
 <div className={`flex items-center gap-1 font-bold ${isPositive ? 'text-icon-blue ' : 'text-orange-500 '}`}>
 {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
 {isPositive ? '+' : ''}{driver.impact}
 </div>
 </div>
 );
 })}
 </div>
 
 <div className="mt-6 pt-4 border-t border-base-text/20 flex items-center justify-between">
 <div className="flex items-center gap-2 text-xs text-accent font-medium whitespace-nowrap overflow-hidden text-ellipsis">
 <span className="relative flex h-2 w-2 shrink-0">
 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
 <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
 </span>
 Method: {method}
 </div>
 </div>
 </div>
 );
}
