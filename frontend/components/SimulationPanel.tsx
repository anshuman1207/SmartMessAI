import React, { useState, useEffect } from 'react';

interface SimulationPanelProps {
 onSimulate: (data: any) => void;
 isLoading: boolean;
 enableCompareMode?: boolean;
 onCompareToggle?: (enabled: boolean) => void;
}

export default function SimulationPanel({ onSimulate, isLoading, enableCompareMode, onCompareToggle }: SimulationPanelProps) {
 const [weather, setWeather] = useState('Sunny');
 const [menuType, setMenuType] = useState('Basic');
 const [weekday, setWeekday] = useState('Monday');
 const [event, setEvent] = useState('None');
 const [variation, setVariation] = useState<number>(0);
 const [shortageProbability, setShortageProbability] = useState(0.05);
 const [isCompareMode, setIsCompareMode] = useState(false);

 // Auto trigger simulation on change (simple approach)
 useEffect(() => {
 const handler = setTimeout(() => {
 onSimulate({ weather, menu_type: menuType, weekday, event, attendance_variation: variation, shortage_probability_threshold: shortageProbability });
 }, 500); // 500ms debounce
 return () => clearTimeout(handler);
 }, [weather, menuType, weekday, event, variation, shortageProbability]);

 const handleSimulate = () => {
 onSimulate({ weather, menu_type: menuType, weekday, event, attendance_variation: variation, shortage_probability_threshold: shortageProbability });
 };

 const handleToggleCompare = () => {
 const newMode = !isCompareMode;
 setIsCompareMode(newMode);
 if (onCompareToggle) onCompareToggle(newMode);
 };

 return (
 <div className="flex flex-col h-full bg-card-bg backdrop-blur-xl border border-accent/20 shadow-[0_8px_30px_rgba(139,69,19,0.05)] rounded-2xl transition-all duration-300 hover:shadow-[0_10px_40px_rgba(139,69,19,0.1)] hover:-translate-y-1 p-8">
 <div className="flex justify-between items-center mb-6">
 <h3 className="text-2xl font-semibold tracking-tight text-base-text/70">Scenario Toggles</h3>
 <label className="flex items-center cursor-pointer">
 <div className="relative">
 <input type="checkbox"className="sr-only"checked={isCompareMode} onChange={handleToggleCompare} />
 <div className={`block w-10 h-6 rounded-full transition ${isCompareMode ? 'bg-accent' : 'bg-base-bg '}`}></div>
 <div className={`dot absolute left-1 top-1 bg-card-bg w-4 h-4 rounded-full transition transform ${isCompareMode ? 'translate-x-4' : ''}`}></div>
 </div>
 <div className="ml-3 text-sm font-medium text-base-text/70">Compare</div>
 </label>
 </div>
 
 <div className="flex flex-col gap-8 flex-grow">
 <div className="grid grid-cols-2 gap-8">
 <div className="w-full">
 <label className="mb-2 block text-[13px] font-medium text-base-text/70">Weather Forecast</label>
 <select 
 value={weather} onChange={(e) => setWeather(e.target.value)}
 className="w-full text-sm appearance-none rounded-2xl border border-base-text/20 bg-card-bg p-2.5 text-base-text/70 shadow-sm outline-none focus:border-accent/20 focus:ring-1 focus:ring-accent transition-all cursor-pointer"
 >
 <option>Sunny</option>
 <option>Cloudy</option>
 <option>Rainy</option>
 <option>Stormy</option>
 <option>Extreme Heat</option>
 </select>
 </div>
 
 <div className="w-full">
 <label className="mb-2 block text-[13px] font-medium text-base-text/70">Event</label>
 <select 
 value={event} onChange={(e) => setEvent(e.target.value)}
 className="w-full text-sm appearance-none rounded-2xl border border-base-text/20 bg-card-bg p-2.5 text-base-text/70 shadow-sm outline-none focus:border-accent/20 focus:ring-1 focus:ring-accent transition-all cursor-pointer"
 >
 <option>None</option>
 <option>Fest</option>
 <option>Exam</option>
 <option>Holiday</option>
 </select>
 </div>

 <div className="w-full">
 <label className="mb-2 block text-[13px] font-medium text-base-text/70">Menu Profile</label>
 <select 
 value={menuType} onChange={(e) => setMenuType(e.target.value)}
 className="w-full text-sm appearance-none rounded-2xl border border-base-text/20 bg-card-bg p-2.5 text-base-text/70 shadow-sm outline-none focus:border-accent/20 focus:ring-1 focus:ring-accent transition-all cursor-pointer"
 >
 <option>Basic</option>
 <option>Special</option>
 <option>Biryani</option>
 </select>
 </div>
 
 <div className="w-full">
 <label className="mb-2 block text-[13px] font-medium text-base-text/70">Day of Week</label>
 <select 
 value={weekday} onChange={(e) => setWeekday(e.target.value)}
 className="w-full text-sm appearance-none rounded-2xl border border-base-text/20 bg-card-bg p-2.5 text-base-text/70 shadow-sm outline-none focus:border-accent/20 focus:ring-1 focus:ring-accent transition-all cursor-pointer"
 >
 <option>Mon</option>
 <option>Tue</option>
 <option>Wed</option>
 <option>Thu</option>
 <option>Fri</option>
 <option>Sat</option>
 <option>Sun</option>
 </select>
 </div>
 </div>
 
 <div className="w-full">
 <label className="mb-2 flex justify-between text-sm font-medium text-base-text/70">
 <span>Attendance Variation</span>
 <span className="text-accent font-bold">{variation > 0 ? '+' : ''}{variation}%</span>
 </label>
 <input 
 type="range"min="-30"max="30"step="5"value={variation} onChange={(e) => setVariation(parseInt(e.target.value))}
 className="w-full h-2 bg-base-bg rounded-2xl appearance-none cursor-pointer accent-accent"
 />
 <div className="flex justify-between text-xs text-base-text/70 mt-1">
 <span>-30%</span>
 <span>0</span>
 <span>+30%</span>
 </div>
 </div>

 <div className="w-full">
 <label className="mb-2 block text-sm font-medium text-base-text/70">Shortage Probability risk</label>
 <select 
 value={shortageProbability} onChange={(e) => setShortageProbability(parseFloat(e.target.value))}
 className="w-full appearance-none rounded-2xl border border-base-text/20 bg-card-bg p-3 text-base-text/70 shadow-sm outline-none focus:border-accent/20 focus:ring-1 focus:ring-accent transition-all cursor-pointer"
 >
 <option value={0.01}>1% (Extremely Conservative)</option>
 <option value={0.05}>5% (Recommended Default)</option>
 <option value={0.10}>10% (Balanced)</option>
 <option value={0.20}>20% (Aggressively Lean)</option>
 </select>
 </div>

 <div className="mt-auto pt-4">
 <button 
 onClick={handleSimulate} disabled={isLoading}
 className="w-full rounded-2xl bg-accent p-8 font-semibold text-white shadow-[0_4px_14px_0_rgba(139,69,19,0.39)] transition-all hover:bg-accent hover:shadow-[0_6px_20px_rgba(139,69,19,0.23)] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
 >
 {isLoading ? 'Simulating Target...' : 'Run Simulation'}
 </button>
 </div>
 </div>
 </div>
 );
}
