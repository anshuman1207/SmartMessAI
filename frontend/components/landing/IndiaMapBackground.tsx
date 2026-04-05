import React from 'react';

interface IndiaMapBackgroundProps {
  opacity?: string;
  className?: string;
}

export const IndiaMapBackground: React.FC<IndiaMapBackgroundProps> = ({ 
  opacity = 'opacity-[0.15]', 
  className = '' 
}) => {
  return (
    <div className={`absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-0 ${className}`}>
      <svg
        viewBox="0 0 400 500"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-[700px] h-[700px] ${opacity} transition-opacity duration-1000`}
      >
        <g 
          fill="#8B5A2B" 
          stroke="#8B4513" 
          strokeWidth="0.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          {/* Main India Outline with Internal States (Simplified detailed version) */}
          {/* Northern States (Kashmir/Ladakh/Himachal/Punjab) */}
          <path d="M185,28 L200,10 L215,12 L225,28 L215,28 L200,30 L185,28 L190,18 Z" />
          <path d="M185,28 L170,40 L185,55 L200,50 L200,30 L185,28 Z" />
          <path d="M200,30 L200,50 L215,55 L225,45 L225,28 L215,28 L200,30 Z" />
          
          {/* Western States (Rajasthan/Gujarat) */}
          <path d="M170,40 L130,50 L115,80 L105,120 L130,135 L160,110 L170,90 L170,40 Z" />
          <path d="M105,120 L85,135 L75,170 L95,190 L115,185 L130,135 L105,120 Z" />

          {/* Central States (MP/Chhattisgarh) */}
          <path d="M170,90 L160,110 L200,150 L230,140 L240,110 L220,80 L170,90 Z" />
          <path d="M230,140 L250,160 L240,210 L210,220 L200,150 L230,140 Z" />

          {/* Northern Plains (UP/Bihar/Haryana) */}
          <path d="M185,55 L170,90 L220,80 L240,90 L230,55 L185,55 Z" />
          <path d="M240,90 L280,100 L300,120 L270,140 L240,110 L240,90 Z" />

          {/* Southern Peninsula (Maharashtra/Karnataka/Kerala/Tamil Nadu/AP/Telangana) */}
          <path d="M115,185 L95,190 L120,240 L160,250 L200,220 L160,200 L115,185 Z" />
          <path d="M160,200 L200,220 L240,210 L250,250 L210,280 L160,250 L160,200 Z" />
          <path d="M120,240 L130,300 L150,380 L180,420 L200,458 L190,400 L160,250 L120,240 Z" />
          <path d="M210,280 L230,350 L220,410 L200,458 L180,420 L150,380 L160,250 L210,280 Z" />
          
          {/* North East (Bengal/Seven Sisters) */}
          <path d="M280,100 L310,120 L320,150 L300,170 L270,140 L280,100 Z" />
          <path d="M310,120 L340,110 L360,130 L350,170 L320,150 L310,120 Z" />
          <path d="M340,110 L370,90 L390,110 L380,140 L360,130 L340,110 Z" />
          
          {/* Coastal Islands */}
          <circle cx="330" cy="380" r="4" opacity="0.8" />
          <circle cx="332" cy="395" r="3" opacity="0.8" />
          <circle cx="280" cy="400" r="2" opacity="0.8" />
        </g>
      </svg>
    </div>
  );
};
