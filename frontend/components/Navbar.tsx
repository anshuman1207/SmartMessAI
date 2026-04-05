import React, { useEffect, useState } from 'react';
import { useAuth } from '../lib/auth';
import { LogOut, Moon, Sun } from 'lucide-react';

export default function Navbar() {
  const { logout } = useAuth();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-border-subtle bg-card-bg p-4 flex items-center px-6 backdrop-blur-lg shadow-sm transition-colors duration-300">
      <div className="flex items-center gap-3">
        {/* Full Logo - Desktop */}
        <div className="hidden md:block logo-hover cursor-pointer transition-all duration-300">
          <img 
            src={isDark ? "/assets/logo/smartmess-ai-logo-dark.png" : "/assets/logo/smartmess-ai-logo.png"} 
            alt="SmartMess AI Logo" 
            className={`w-[180px] h-auto object-contain ${isDark ? 'logo-blend-screen' : 'logo-blend-multiply'}`}
          />
        </div>
        
        {/* Icon Mark - Mobile */}
        <div className="md:hidden logo-hover cursor-pointer transition-all duration-300">
          <img 
            src={isDark ? "/assets/logo/smartmess-ai-logo-dark.png" : "/assets/logo/smartmess-ai-logo.png"} 
            alt="SmartMess AI Icon" 
            className={`w-[140px] h-auto object-contain object-left ${isDark ? 'logo-blend-screen' : 'logo-blend-multiply'}`} 
          />
        </div>
      </div>
      <div className="flex items-center gap-8">
        <button 
          onClick={toggleTheme}
          className="rounded-full p-2.5 text-base-text/70 hover:bg-base-text/5 transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button 
          onClick={logout} 
          className="flex items-center gap-2 rounded-2xl py-2 px-5 text-sm font-bold text-base-text hover:bg-red-500/10 hover:text-red-500 dark:hover:bg-red-500/20 transition-all border border-transparent hover:border-red-500/20"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </nav>
  );
}
