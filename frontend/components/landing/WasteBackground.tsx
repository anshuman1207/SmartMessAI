import React from 'react';

interface WasteBackgroundProps {
  opacity?: string;
  className?: string;
}

export const WasteBackground: React.FC<WasteBackgroundProps> = ({ 
  opacity = 'opacity-40', 
  className = '' 
}) => {
  return (
    <div className={`fixed inset-0 pointer-events-none transition-opacity duration-1000 z-0 overflow-hidden ${className}`}>
      <img 
        src="/waste-hq.png" 
        alt="High Quality Waste Illustration" 
        className={`w-full h-full object-cover ${opacity} sepia-[0.1] contrast-[0.95] saturate-[0.85] brightness-[1.02]`}
      />
      {/* Subtle overlay to help blend with the dashboard's base-bg */}
      <div className="absolute inset-0 bg-base-bg/10 backdrop-blur-[1px]"></div>
    </div>
  );
};
