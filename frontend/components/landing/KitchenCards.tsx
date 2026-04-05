import React from 'react';
import { useRouter } from 'next/router';

interface KitchenType {
  id: string;
  badge: string;
  title: string;
  hindiTitle: string;
  description: string;
  badgeColor: string;
  delay: string;
  illustration: React.ReactNode;
}

const KITCHEN_TYPES: KitchenType[] = [
  {
    id: 'personal',
    badge: 'PERSONAL',
    title: 'Home Cook',
    hindiTitle: 'गृह पाक',
    description: 'Recipes, shopping lists, and cost planning for your home kitchen.',
    badgeColor: 'text-[#4A6741] bg-[#4A6741]/10',
    delay: 'delay-0',
    illustration: (
      <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="#8B5E3C" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm">
        {/* Pot/Bowl with Steam */}
        <path d="M12 2c0 2-2 2-2 4s2 2 2 4M15 3c0 1.5-1.5 1.5-1.5 3s1.5 1.5 1.5 3M9 3c0 1.5-1.5 1.5-1.5 3s1.5 1.5 1.5 3" />
        <path d="M5 11h14c1 0 2 1 2 2v2c0 3.3-2.7 6-6 6h-6c-3.3 0-6-2.7-6-6v-2c0-1 1-2 2-2z" />
        <path d="M5 14h14" />
        <path d="M8 17h8" />
      </svg>
    ),
  },
  {
    id: 'commercial',
    badge: 'COMMERCIAL',
    title: 'Kitchen Owner',
    hindiTitle: 'व्यावसायिक',
    description: 'For dhabas, mess halls, cafeterias and restaurant kitchens.',
    badgeColor: 'text-[#B45309] bg-[#B45309]/10',
    delay: 'delay-150',
    illustration: (
      <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="#8B5E3C" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm">
        {/* Commercial Stove with Burners */}
        <rect x="3" y="11" width="18" height="10" rx="2" />
        <circle cx="8" cy="16" r="2" />
        <circle cx="16" cy="16" r="2" />
        <path d="M6 16h4M14 16h4M8 14v4M16 14v4" />
        <path d="M7 11V8a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3" />
        <path d="M10 7V4M14 7V4" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: 'institutional',
    badge: 'INSTITUTIONAL',
    title: 'Mega Kitchen',
    hindiTitle: 'संस्थागत',
    description: 'For campuses, hostels, large institutions and bulk feeding operations.',
    badgeColor: 'text-[#4338CA] bg-[#4338CA]/10',
    delay: 'delay-300',
    illustration: (
      <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="#8B5E3C" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm">
        {/* Large Serving Tray / Cloche */}
        <path d="M3 19h18" />
        <path d="M5 19v-1a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v1" />
        <path d="M12 17c-4.4 0-8-3.6-8-8 0-.6.4-1 1-1h14c.6 0 1 .4 1 1 0 4.4-3.6 8-8 8z" />
        <path d="M12 8V5a1 1 0 0 1 1-1h1" />
        <circle cx="12" cy="13" r="1" fill="#8B5E3C" />
      </svg>
    ),
  },
];

export const KitchenCards: React.FC<{ onSelect: (title: string) => void }> = ({ onSelect }) => {
  const router = useRouter();

  const handleSelect = (type: KitchenType) => {
    onSelect(type.title);
    setTimeout(() => {
      router.push('/dashboard');
    }, 1500);
  };

  return (
    <section className="py-12 px-4 max-w-6xl mx-auto section-reveal delay-600">
      <div className="text-center mb-12">
        <p className="text-[10px] font-bold tracking-[0.25em] text-[#1A0A00]/40 uppercase font-sans">
          CHOOSE YOUR KITCHEN TYPE
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {KITCHEN_TYPES.map((type) => (
          <div
            key={type.id}
            onClick={() => handleSelect(type)}
            className={`flex flex-col rounded-3xl bg-white/60 backdrop-blur-sm shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-[#1A0A00]/5 hover:-translate-y-2 cursor-pointer border border-[#1A0A00]/5 hover:border-[#8B4513]/20 group ${type.delay}`}
          >
            {/* Top Half: Illustration Area */}
            <div className="h-56 rounded-t-3xl bg-[#DDD5C0]/30 flex items-center justify-center transition-all duration-500 group-hover:bg-[#DDD5C0]/50">
              <div className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2">
                {type.illustration}
              </div>
            </div>

            {/* Bottom Half: Content */}
            <div className="p-8">
              <div className="flex items-center gap-2 mb-4">
                <div className={`w-1.5 h-1.5 rounded-full ${type.badgeColor.split(' ')[0].replace('text-', 'bg-')}`} />
                <span className={`text-[10px] font-bold tracking-widest ${type.badgeColor}`}>
                  {type.badge}
                </span>
              </div>

              <h3 className="text-2xl font-serif font-black text-[#1A0A00]">
                {type.title}
              </h3>
              <p className="text-sm font-medium text-[#8B4513] mt-1 font-hindi">
                {type.hindiTitle}
              </p>
              <p className="text-sm text-[#1A0A00]/50 mt-4 leading-relaxed font-medium">
                {type.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
