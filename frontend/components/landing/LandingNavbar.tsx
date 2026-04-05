import React from 'react';
import { useRouter } from 'next/router';

export const LandingNavbar: React.FC = () => {
  const router = useRouter();

  return (
    <nav className="fixed top-8 left-0 right-0 z-50 flex justify-center px-4">
      <div className="flex items-center gap-6 px-6 py-2.5 rounded-full bg-card-bg/90 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-border-subtle/5 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
        {/* Brand Left */}
        <div className="flex items-center gap-3 logo-hover cursor-pointer" onClick={() => router.push('/')}>
          <img 
            src="/assets/logo/smartmess-ai-logo.png" 
            alt="SmartMess AI Logo" 
            className="h-14 w-auto object-contain logo-blend-multiply shadow-sm"
          />
        </div>

        {/* Badge Right */}
        <div className="flex items-center pl-4 border-l border-border-subtle/10">
          <span className="text-[10px] font-bold tracking-[0.15em] text-accent uppercase bg-accent/10 px-2.5 py-1 rounded-full">
            AI · PREMIUM
          </span>
        </div>
      </div>
    </nav>
  );
};
