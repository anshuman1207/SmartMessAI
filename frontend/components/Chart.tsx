import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartProps {
  data: any[];
}

export default function Chart({ data }: ChartProps) {
  return (
    <div className="w-full h-full min-h-[220px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart 
          data={data} 
          margin={{ top: 20, right: 10, bottom: 0, left: -40 }}
        >
          <defs>
            <linearGradient id="gradientPredicted" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D47B4A" stopOpacity={0.4}/>
              <stop offset="100%" stopColor="#D47B4A" stopOpacity={0.0}/>
            </linearGradient>
            <linearGradient id="gradientActual" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--base-text)" stopOpacity={0.1}/>
              <stop offset="100%" stopColor="var(--base-text)" stopOpacity={0.0}/>
            </linearGradient>
          </defs>
          <CartesianGrid 
            strokeDasharray="4 4"
            vertical={false} 
            stroke="var(--base-text)"
            strokeOpacity={0.05} 
          />
          <XAxis 
            dataKey="day"
            stroke="var(--base-text)"
            strokeOpacity={0.3}
            fontSize={10} 
            fontWeight={700}
            tickLine={false} 
            axisLine={false} 
            dy={15} 
            tickMargin={5}
            padding={{ left: 20, right: 20 }}
          />
          <YAxis 
            stroke="var(--base-text)"
            strokeOpacity={0.3}
            fontSize={10} 
            fontWeight={700}
            tickLine={false} 
            axisLine={false} 
            dx={-10} 
            tickMargin={5}
          />
          <Tooltip 
            contentStyle={{ 
              borderRadius: '24px', 
              border: '1px solid rgba(255, 255, 255, 0.1)', 
              boxShadow: '0 15px 45px rgba(0,0,0,0.1)', 
              padding: '16px 20px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              clipPath: 'inset(0 rounded 24px)'
            }}
            itemStyle={{ color: 'var(--base-text)', fontWeight: 800, fontSize: '13px' }}
            labelStyle={{ color: 'var(--base-text)', opacity: 0.4, fontSize: '10px', marginBottom: '8px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}
            cursor={{ stroke: 'var(--accent)', strokeWidth: 1, strokeDasharray: '4 4', strokeOpacity: 0.3 }}
          />
          {/* Baseline Area: Historical patterns from dataset */}
          <Area 
            type="monotone"
            dataKey="actual"
            stroke="var(--base-text)"
            strokeOpacity={0.1}
            strokeWidth={1.5}
            strokeDasharray="5 5"
            fill="url(#gradientActual)"
            fillOpacity={1} 
            dot={false}
            activeDot={{ r: 3, fill: 'var(--base-text)', strokeOpacity: 0.5 }} 
            name="Dataset Baseline"
          />
          {/* Active Area: Prediction adjusted by user interactions */}
          <Area 
            type="monotone" // Smooth curve
            dataKey="predicted"
            stroke="#D47B4A"
            fill="url(#gradientPredicted)"
            strokeWidth={4} 
            animationDuration={1500}
            dot={{ r: 4, fill: '#D47B4A', strokeWidth: 3, stroke: '#fff', strokeOpacity: 0.8 }} 
            activeDot={{ r: 6, fill: '#D47B4A', stroke: '#fff', strokeWidth: 3 }} 
            name="Adjusted Prediction"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
