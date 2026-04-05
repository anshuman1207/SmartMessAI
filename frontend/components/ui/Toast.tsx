import React, { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose, duration = 2000 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Wait for fade out animation
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className={`fixed bottom-8 right-8 z-50 transition-all duration-300 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="bg-[#1A0A00] text-[#EDE8DC] px-6 py-3 rounded-full shadow-xl flex items-center gap-2 border border-[#8B4513]/20">
        <div className="w-1.5 h-1.5 rounded-full bg-[#8B4513] animate-pulse" />
        <span className="text-sm font-medium tracking-wide">{message}</span>
      </div>
    </div>
  );
};
