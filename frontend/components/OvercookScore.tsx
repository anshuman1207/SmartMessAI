import React from 'react';

interface OvercookScoreProps {
  current: number;
  predicted: number;
}

export default function OvercookScore({ current, predicted }: OvercookScoreProps) {
  // Handle edge case where predicted might be 0 to avoid division by zero
  const safePredicted = predicted > 0 ? predicted : 1;
  let score = 0;
  
  if (predicted > 0) {
    score = ((current - predicted) / predicted) * 100;
  }
  
  // If result < 0 -> treat as 0
  if (score < 0) {
    score = 0;
  }
  
  const formattedScore = Math.round(score);
  let statusText = "Optimized";
  let colorClasses = "text-icon-blue";
  let bgClasses = "bg-badge-bg/50";
  
  if (formattedScore >= 10 && formattedScore <= 20) {
    statusText = "Moderate";
    colorClasses = "text-accent";
    bgClasses = "bg-badge-bg";
  } else if (formattedScore > 20) {
    statusText = "High inefficiency";
    colorClasses = "text-[#C26738]";
    bgClasses = "bg-badge-bg border-accent/20";
  }
  
  return (
    <div className="bg-card-bg backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 flex flex-col justify-between h-full border border-border-subtle transition-all duration-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1">
      <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
        <h3 className="text-sm font-bold uppercase tracking-wider text-base-text/70">
          🔥 Overcooking Score
        </h3>
      </div>
      
      <div className="mt-4 flex flex-col gap-1 bottom-0 mt-auto">
        <div className={`text-3xl font-serif font-bold ${colorClasses}`}>
          {formattedScore}%
        </div>
        <div className={`text-sm mt-1 font-semibold px-2.5 py-1 inline-flex items-center self-start rounded-xl border ${bgClasses} ${colorClasses} border-opacity-20`}>
          {statusText}
        </div>
      </div>
      
      <p className="text-xs font-semibold text-base-text/70 mt-4 pt-3 border-t border-border-subtle">
        Compared to optimal cooking
      </p>
    </div>
  );
}