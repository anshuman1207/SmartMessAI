import React, { useEffect, useState } from 'react';
import { useAuth } from '../lib/auth';
import { LogOut, Moon, Sun, ChefHat } from 'lucide-react';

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
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="p-2 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
            <ChefHat className="text-accent" size={24} />
          </div>
          <span className="text-xl font-serif font-bold text-base-text tracking-tight">
            SmartMess AI
          </span>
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
