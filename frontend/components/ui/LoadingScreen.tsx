import React from 'react';

interface LoadingScreenProps {
  isVisible?: boolean;
}

export default function LoadingScreen({ isVisible = true }: LoadingScreenProps) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-base-bg transition-opacity duration-500">
      <div className="relative flex flex-col items-center gap-6">
        {/* Pulsing Icon Mark */}
        <div className="animate-pulse-logo">
          <img 
            src="/assets/logo/smartmess-ai-logo.png" 
            alt="SmartMess AI"
            className="h-24 w-24 object-contain dark:hidden logo-blend-multiply"
          />
          <img 
            src="/assets/logo/smartmess-ai-logo-dark.png" 
            alt="SmartMess AI"
            className="hidden h-24 w-24 object-contain dark:block logo-blend-screen"
          />
        </div>
        
        {/* Progress text or tagline */}
        <p className="text-sm font-bold tracking-[0.2em] text-accent/60 uppercase animate-pulse">
          Optimizing your mess...
        </p>
      </div>
    </div>
  );
}
