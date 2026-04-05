import React from 'react';
import { BookOpen, IndianRupee, Flame } from 'lucide-react';

export const KitchenInsights: React.FC = () => {
  const stats = [
    { label: 'Recipes Available', value: '1,240+', icon: <BookOpen className="w-4 h-4" /> },
    { label: 'Avg. Cost Saved', value: '₹480/month', icon: <IndianRupee className="w-4 h-4" /> },
    { label: 'Active Kitchens', value: '3,800+', icon: <Flame className="w-4 h-4" /> },
  ];

  return (
    <section className="py-20 mb-16 px-4 max-w-4xl mx-auto section-reveal delay-600">
      <h2 className="text-3xl font-serif font-black text-center text-[#1A0A00] mb-12">
        Kitchen Insights at a Glance
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div 
            key={idx} 
            className="flex flex-col items-center p-6 rounded-2xl bg-white/40 border border-[#1A0A00]/5 shadow-sm transition-all hover:bg-white hover:shadow-md group"
          >
            <div className="w-10 h-10 rounded-full bg-[#8B4513]/10 flex items-center justify-center text-[#8B4513] mb-4 transition-transform group-hover:scale-110">
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-[#1A0A00]">
              {stat.value}
            </p>
            <p className="text-xs font-semibold tracking-wide text-[#1A0A00]/40 uppercase mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
