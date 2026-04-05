import React, { useState } from 'react';
import { ChevronDown, Info, Zap, TrendingDown, ClipboardList, ShoppingCart, BarChart3 } from 'lucide-react';

export const LandingCTA: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const features = [
    { icon: <Zap className="w-4 h-4" />, text: "AI-Powered Demand Forecasting (98% accuracy)" },
    { icon: <TrendingDown className="w-4 h-4" />, text: "Automated Waste Reduction & Cost Controls" },
    { icon: <ClipboardList className="w-4 h-4" />, text: "Smart Inventory & Ingredient Management" },
    { icon: <ShoppingCart className="w-4 h-4" />, text: "Optimized Supplier Selection & Ordering" },
    { icon: <BarChart3 className="w-4 h-4" />, text: "Real-time Profitability & Efficiency Insights" },
  ];

  return (
    <div className="flex flex-col items-center gap-4 py-8 animate-fade-in-up delay-450">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-6 py-3 rounded-full border border-[#1A0A00]/20 bg-white/50 hover:bg-white hover:shadow-sm transition-all duration-300 group"
      >
        <Info className="w-4 h-4 text-[#8B4513]" />
        <span className="text-sm font-semibold tracking-tight text-[#1A0A00]">
          What can SmartMess AI do?
        </span>
        <ChevronDown 
          className={`w-4 h-4 text-[#1A0A00]/40 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`} 
        />
      </button>

      {/* Accordion Content */}
      <div 
        className={`w-full max-w-lg transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-3 px-4 py-2">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-4 p-3 rounded-2xl bg-white/40 border border-[#1A0A00]/5 transition-all hover:translate-x-1"
            >
              <div className="w-8 h-8 rounded-full bg-[#8B4513]/10 flex items-center justify-center text-[#8B4513]">
                {feature.icon}
              </div>
              <span className="text-sm font-medium text-[#1A0A00]/80">
                {feature.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
