import React, { useState } from 'react';
import { Settings, Play, Users, IndianRupee, Cloud, Utensils, Calendar, Zap } from 'lucide-react';

interface SimulationPanelProps {
  onSimulate: (data: any) => void;
  isLoading: boolean;
  enableCompareMode?: boolean;
  onCompareToggle?: (enabled: boolean) => void;
}

export default function SimulationPanel({ onSimulate, isLoading, enableCompareMode, onCompareToggle }: SimulationPanelProps) {
  // Baseline Config
  const [registeredStudents, setRegisteredStudents] = useState(500);
  const [costPerMeal, setCostPerMeal] = useState(80);

  // Scenario Modifiers
  const [weather, setWeather] = useState('Sunny');
  const [menuType, setMenuType] = useState('Basic');
  const [weekday, setWeekday] = useState('Mon');
  const [event, setEvent] = useState('None');
  const [variation, setVariation] = useState<number>(0);
  const [shortageProbability, setShortageProbability] = useState(0.05);
  const [isCompareMode, setIsCompareMode] = useState(false);

  const handleSimulate = () => {
    onSimulate({
      registered_students: registeredStudents,
      cost_per_meal_inr: costPerMeal,
      weather,
      menu_type: menuType,
      weekday,
      event,
      attendance_variation: variation,
      shortage_probability_threshold: shortageProbability
    });
  };

  const handleToggleCompare = () => {
    const newMode = !isCompareMode;
    setIsCompareMode(newMode);
    if (onCompareToggle) onCompareToggle(newMode);
  };

  return (
    <div className="flex flex-col h-full glass-card shadow-glass rounded-3xl p-8 transition-all duration-500 hover:shadow-2xl">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-accent/20 rounded-2xl text-accent">
            <Zap size={22} className="fill-accent/20" />
          </div>
          <h3 className="text-2xl font-serif font-bold tracking-tight text-base-text">Decision Engine</h3>
        </div>
        
        {enableCompareMode && (
          <label className="flex items-center cursor-pointer group">
            <span className="mr-3 text-xs font-bold uppercase tracking-wider text-base-text/50 group-hover:text-accent transition-colors">
              {isCompareMode ? 'Live Compare' : 'Compare'}
            </span>
            <div className="relative">
              <input
                type="checkbox"
                className="sr-only"
                checked={isCompareMode}
                onChange={handleToggleCompare}
              />
              <div className={`block w-11 h-6 rounded-full transition-colors duration-300 ${isCompareMode ? 'bg-accent shadow-[0_0_15px_rgba(212,123,74,0.4)]' : 'bg-base-text/10'}`}></div>
              <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow-sm transition-transform duration-300 ${isCompareMode ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </div>
          </label>
        )}
      </div>

      <div className="space-y-10 overflow-y-auto pr-2 custom-scrollbar">
        {/* Baseline Configuration Section */}
        <section className="space-y-5">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-accent/70">
            <Settings size={12} />
            Baseline Configuration
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-base-text/60 flex items-center gap-1.5 ml-1">
                <Users size={12} /> Students
              </label>
              <input 
                type="number" 
                value={registeredStudents}
                onChange={(e) => setRegisteredStudents(parseInt(e.target.value) || 0)}
                className="w-full bg-white/5 border border-base-text/10 rounded-2xl px-4 py-3 text-sm font-medium focus:border-accent/40 focus:ring-0 outline-none transition-all placeholder:text-base-text/20"
                placeholder="500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-base-text/60 flex items-center gap-1.5 ml-1">
                <IndianRupee size={12} /> Cost/Meal
              </label>
              <input 
                type="number" 
                value={costPerMeal}
                onChange={(e) => setCostPerMeal(parseInt(e.target.value) || 0)}
                className="w-full bg-white/5 border border-base-text/10 rounded-2xl px-4 py-3 text-sm font-medium focus:border-accent/40 focus:ring-0 outline-none transition-all placeholder:text-base-text/20"
                placeholder="80"
              />
            </div>
          </div>
        </section>

        {/* Dynamic Scenario Section */}
        <section className="space-y-5">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-accent/70">
            <Cloud size={12} />
            Environment Modifiers
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-base-text/60 ml-1">Weather</label>
              <select
                value={weather}
                onChange={(e) => setWeather(e.target.value)}
                className="w-full bg-white/5 border border-base-text/10 rounded-2xl px-3 py-3 text-sm font-medium outline-none cursor-pointer hover:bg-white/10 transition-all appearance-none"
              >
                <option className="bg-card-bg">Sunny</option>
                <option className="bg-card-bg">Cloudy</option>
                <option className="bg-card-bg">Rainy</option>
                <option className="bg-card-bg">Stormy</option>
                <option className="bg-card-bg">Extreme Heat</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-base-text/60 ml-1">Daily Event</label>
              <select
                value={event}
                onChange={(e) => setEvent(e.target.value)}
                className="w-full bg-white/5 border border-base-text/10 rounded-2xl px-3 py-3 text-sm font-medium outline-none cursor-pointer hover:bg-white/10 transition-all appearance-none"
              >
                <option className="bg-card-bg">None</option>
                <option className="bg-card-bg">Fest</option>
                <option className="bg-card-bg">Exam</option>
                <option className="bg-card-bg">Holiday</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-base-text/60 ml-1 flex items-center gap-1.5">
                <Utensils size={12} /> Menu
              </label>
              <select
                value={menuType}
                onChange={(e) => setMenuType(e.target.value)}
                className="w-full bg-white/5 border border-base-text/10 rounded-2xl px-3 py-3 text-sm font-medium outline-none cursor-pointer hover:bg-white/10 transition-all appearance-none"
              >
                <option className="bg-card-bg">Basic</option>
                <option className="bg-card-bg">Special</option>
                <option className="bg-card-bg">Biryani</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-base-text/60 ml-1 flex items-center gap-1.5">
                <Calendar size={12} /> Weekday
              </label>
              <select
                value={weekday}
                onChange={(e) => setWeekday(e.target.value)}
                className="w-full bg-white/5 border border-base-text/10 rounded-2xl px-3 py-3 text-sm font-medium outline-none cursor-pointer hover:bg-white/10 transition-all appearance-none"
              >
                <option className="bg-card-bg">Mon</option>
                <option className="bg-card-bg">Tue</option>
                <option className="bg-card-bg">Wed</option>
                <option className="bg-card-bg">Thu</option>
                <option className="bg-card-bg">Fri</option>
                <option className="bg-card-bg">Sat</option>
                <option className="bg-card-bg">Sun</option>
              </select>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-base-text/60 px-1">
              <span>Attendance Shift</span>
              <span className={`px-2 py-0.5 rounded-lg ${variation > 0 ? 'bg-emerald-500/10 text-emerald-500' : variation < 0 ? 'bg-orange-500/10 text-orange-500' : 'bg-base-text/10 text-base-text/60'}`}>
                {variation > 0 ? '+' : ''}{variation}%
              </span>
            </div>
            <input
              type="range"
              min="-40"
              max="40"
              step="5"
              value={variation}
              onChange={(e) => setVariation(parseInt(e.target.value))}
              className="w-full h-1.5 bg-base-text/10 rounded-full appearance-none cursor-pointer accent-accent"
            />
          </div>
        </section>

        {/* Risk Profile Section */}
        <section className="space-y-4">
          <label className="text-xs font-bold uppercase tracking-[0.2em] text-accent/70 ml-1">Risk Tolerance (Max Shortage)</label>
          <div className="grid grid-cols-2 gap-2">
            {[0.01, 0.05, 0.10, 0.20].map((val) => (
              <button
                key={val}
                onClick={() => setShortageProbability(val)}
                className={`px-3 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border ${
                  shortageProbability === val 
                    ? 'bg-accent text-white border-accent shadow-lg shadow-accent/20' 
                    : 'bg-white/5 text-base-text/40 border-base-text/5 hover:bg-white/10 hover:border-base-text/10'
                }`}
              >
                {val * 100}% Risk
              </button>
            ))}
          </div>
        </section>

        <div className="pt-6">
          <button
            onClick={handleSimulate}
            disabled={isLoading}
            className="group relative w-full overflow-hidden rounded-2xl bg-accent px-6 py-4 font-bold text-white shadow-xl shadow-accent/20 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            {isLoading ? (
              <div className="flex items-center justify-center gap-3">
                <LoaderIcon />
                <span>Simulating Dataset Patterns...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <Play size={16} fill="white" />
                <span>Run Hybrid Prediction</span>
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function LoaderIcon() {
  return (
    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  );
}
