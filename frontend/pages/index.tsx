import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { LandingHero } from '../components/landing/LandingHero';
import { LandingCTA } from '../components/landing/LandingCTA';
import { KitchenInsights } from '../components/landing/KitchenInsights';
import { Toast } from '../components/ui/Toast';
import { WasteBackground } from '../components/landing/WasteBackground';

export default function Home() {
  const [selectedKitchen, setSelectedKitchen] = useState<string | null>(null);
  const router = useRouter();

  const handleKitchenSelect = (title: string) => {
    setSelectedKitchen(title);
    localStorage.setItem('selectedKitchen', title);
  };

  return (
    <div className="relative min-h-screen bg-base-bg dark:bg-base-bg bg-[radial-gradient(circle_at_top,rgba(139,69,19,0.05),transparent)] transition-colors duration-300 text-base-text dark:text-base-text selection:bg-[#8B4513]/20 overflow-hidden">
      <WasteBackground opacity="opacity-40" className="fixed inset-0" />
      <Head>
        <title>SmartMess AI | India's Smartest Kitchen Intelligence</title>
        <meta name="description" content="AI-powered demand forecasting and cost optimization for modern Indian kitchens." />
      </Head>

      {/* Premium Navbar */}
      <LandingNavbar />

      <main className="container mx-auto">
        {/* Hero Section */}
        <LandingHero />

        {/* Dropdown CTA */}
        <LandingCTA />

      {/* Navigation & Selection Section */}
      <section className="py-20 flex justify-center items-center section-reveal delay-600">
        <button
          onClick={() => {
            setSelectedKitchen('Main');
            setTimeout(() => router.push('/dashboard'), 1000);
          }}
          className="group relative px-12 py-5 rounded-full bg-[#1A0A00] text-[#EDE8DC] font-bold tracking-widest text-sm hover:bg-[#8B4513] transition-all duration-500 hover:shadow-2xl hover:shadow-[#8B4513]/20 hover:-translate-y-1 overflow-hidden"
        >
          <div className="relative z-10 flex items-center gap-3">
            <span>GET STARTED</span>
            <div className="w-8 h-px bg-white/20 transition-all group-hover:w-12" />
          </div>
          {/* Animated Glow / Reflection */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </button>
      </section>

      {/* Kitchen Insights Section */}
      <KitchenInsights />
    </main>

    {/* Footer / Copyright */}
    <footer className="py-20 border-t border-[#1A0A00]/5 text-center section-reveal">
      <div className="flex flex-col items-center gap-4">
        <img 
          src="/assets/logo/smartmess-ai-logo.png" 
          alt="SmartMess AI Logo" 
          className="h-10 w-auto object-contain opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700"
        />
        <p className="text-xs font-medium text-[#1A0A00]/20 mt-2">
          © 2026 Built by CodeVaders, SmartMessAI
        </p>
      </div>
    </footer>

    {/* Selection Toast */}
    {selectedKitchen && (
      <Toast 
        message="Initializing SmartMess Dashboard..." 
        onClose={() => setSelectedKitchen(null)} 
      />
    )}
  </div>
);
}
