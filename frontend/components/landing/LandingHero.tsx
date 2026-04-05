import React from 'react';
import { IndiaMapBackground } from './IndiaMapBackground';

export const LandingHero: React.FC = () => {
  return (
    <section className="relative pt-40 pb-16 px-4 text-center overflow-hidden">
      {/* Subtle India Map Background */}
      <IndiaMapBackground className="translate-y-[-10%] sm:translate-y-[-5%]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="flex flex-col gap-1 sm:gap-2">
          {/* Line 1 */}
          <span className="text-5xl sm:text-7xl font-serif font-black text-[#1A0A00] tracking-tight animate-fade-in-up">
            India's smartest
          </span>
          {/* Line 2 */}
          <span className="text-5xl sm:text-7xl font-serif italic text-[#8B4513] tracking-tight animate-fade-in-up delay-150">
            kitchen intelligence
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="mt-8 text-base sm:text-lg text-[#1A0A00]/70 max-w-xl mx-auto leading-relaxed animate-fade-in-up delay-300">
          Supercharge your kitchen operations with AI-powered demand forecasting, 
          real-time cost optimization, and waste reduction. Built for the modern 
          Indian kitchen.
        </p>
      </div>
    </section>
  );
};
