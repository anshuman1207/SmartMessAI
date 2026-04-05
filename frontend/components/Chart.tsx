import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartProps {
  data: any[];
}

export default function Chart({ data }: ChartProps) {
  return (
    <div className="w-full h-full min-h-[180px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart 
          data={data} 
          margin={{ top: 10, right: 10, bottom: -10, left: -30 }}
        >
          <defs>
            <linearGradient id="gradientPredicted" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#D47B4A" stopOpacity={0.35}/>
              <stop offset="95%" stopColor="#D47B4A" stopOpacity={0.0}/>
            </linearGradient>
          </defs>
          <CartesianGrid 
            strokeDasharray="3 3"
            vertical={false} 
            stroke="var(--border-subtle)"
            strokeOpacity={0.4} 
          />
          <XAxis 
            dataKey="day"
            stroke="var(--base-text)"
            strokeOpacity={0.5}
            fontSize={11} 
            fontWeight={500}
            tickLine={false} 
            axisLine={false} 
            dy={10} 
            tickMargin={5}
          />
          <YAxis 
            stroke="var(--base-text)"
            strokeOpacity={0.5}
            fontSize={11} 
            fontWeight={500}
            tickLine={false} 
            axisLine={false} 
            dx={-10} 
            tickMargin={5}
          />
          <Tooltip 
            contentStyle={{ 
              borderRadius: '16px', 
              border: '1px solid var(--border-subtle)', 
              boxShadow: '0 8px 30px rgba(0,0,0,0.04)', 
              padding: '12px 16px',
              backgroundColor: 'var(--card-bg)',
              backdropFilter: 'blur(8px)'
            }}
            itemStyle={{ color: 'var(--base-text)', fontWeight: 600, fontSize: '13px' }}
            labelStyle={{ color: 'var(--base-text)', opacity: 0.7, fontSize: '12px', marginBottom: '6px', fontWeight: 500 }}
            cursor={{ stroke: 'var(--border-subtle)', strokeWidth: 1, strokeDasharray: '4 4' }}
          />
          {/* Actual line: Less priority, thin dashed line, no fill */}
          <Area 
            type="monotone"
            dataKey="actual"
            stroke="var(--base-text)"
            strokeOpacity={0.3}
            strokeWidth={2}
            strokeDasharray="4 4"
            fillOpacity={0} 
            dot={{ r: 2, fill: 'var(--base-text)', strokeWidth: 0, fillOpacity: 0.4 }} 
            activeDot={{ r: 4, fill: 'var(--base-text)', stroke: '#fff', strokeWidth: 2 }} 
            name="Actual Meals"
          />
          {/* Predicted line: High priority, bold smooth curve, gradient fill */}
          <Area 
            type="monotone"
            dataKey="predicted"
            stroke="#D47B4A"
            fill="url(#gradientPredicted)"
            strokeWidth={3} 
            dot={{ r: 3, fill: '#D47B4A', strokeWidth: 2, stroke: '#fff' }} 
            activeDot={{ r: 5, fill: '#D47B4A', stroke: '#fff', strokeWidth: 2 }} 
            name="Predicted Meals"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
