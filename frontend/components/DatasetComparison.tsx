import React, { useEffect, useState } from 'react';
import { getDatasetComparison } from '../lib/api';
import { TrendingUp, TrendingDown, Minus, Layers, BarChart3, ChevronDown, ChevronUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function DatasetComparison() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedMetric, setExpandedMetric] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getDatasetComparison();
        if (res.has_history && res.history) {
          setHistory(res.history);
        }
      } catch (err: any) {
        console.warn("Dataset comparison unavailable:", err?.message || "Server unreachable");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="animate-pulse h-24 bg-slate-100 rounded-2xl w-full mt-10"></div>;
  if (history.length === 0) return null;

  const latest = history[history.length - 1];
  const previous = history.length > 1 ? history[history.length - 2] : latest;

  const toggleExpand = (label: string) => {
    setExpandedMetric(expandedMetric === label ? null : label);
  };

  const renderMetric = (label: string, metricKey: string, unit: string = '%') => {
    const currVal = latest.metrics[metricKey];
    const prevVal = previous.metrics[metricKey];
    const diff = currVal - prevVal;
    
    const isPositive = diff > 0;
    const isNeutral = diff === 0;
    const isExpanded = expandedMetric === label;

    const chartData = history.map((item, idx) => ({
      name: idx === history.length - 1 ? 'Current' : `DS ${idx + 1}`,
      value: item.metrics[metricKey],
      filename: item.filename,
      timestamp: item.timestamp.split(' ')[0] // Just the date part
    }));

    return (
      <div 
        className={`flex flex-col bg-card-bg p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden group transition-all duration-500 ease-in-out ${
          isExpanded ? 'md:col-span-2 lg:col-span-2 ring-2 ring-accent/20' : 'hover:shadow-md'
        }`}
      >
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
          <Layers size={48} className="text-base-text"/>
        </div>
        
        <div className="flex justify-between items-start mb-1 z-10">
          <span className="text-sm font-medium text-base-text dark:text-base-text/70">{label}</span>
          <button 
            onClick={() => toggleExpand(label)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
              isExpanded 
                ? 'bg-accent text-white shadow-lg' 
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-accent/10 hover:text-accent'
            }`}
          >
            {isExpanded ? <ChevronUp size={12}/> : <BarChart3 size={12}/>}
            {isExpanded ? 'Collapse' : 'Timeline'}
          </button>
        </div>

        <div className="flex items-end gap-3 z-10 transition-transform duration-300">
          <span className="text-3xl font-serif font-bold text-base-text">{currVal.toFixed(1)}{unit}</span>
          {history.length > 1 && (
            <div className={`flex items-center text-xs font-semibold px-2 py-1 rounded-xl ${
              isPositive ? 'bg-badge-bg text-icon-blue' : 
              isNeutral ? 'bg-slate-100 text-base-text dark:text-base-text/70' : 
              'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'
            }`}>
              {isPositive ? <TrendingUp size={14} className="mr-1"/> : isNeutral ? <Minus size={14} className="mr-1"/> : <TrendingDown size={14} className="mr-1"/>}
              {isPositive ? '+' : ''}{diff.toFixed(1)}{unit}
            </div>
          )}
        </div>
        
        <span className="text-xs text-base-text/60 dark:text-base-text/40 mt-2 z-10">
          {history.length > 1 ? `vs ${prevVal.toFixed(1)}${unit} (Previous Upload)` : 'Initial Dataset Baseline'}
        </span>

        {isExpanded && (
          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-top-4 duration-500 overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xs font-bold text-base-text/40 uppercase tracking-widest">Evolution Timeline ({history.length} Snapshots)</h4>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-accent/10 text-accent">
                {history.length > 1 ? `${Math.abs(diff / (prevVal || 1) * 100).toFixed(1)}% delta` : 'Snapshot active'}
              </span>
            </div>
            
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }}
                  />
                  <YAxis hide domain={[0, 'dataMax + 10']} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                    contentStyle={{ 
                      borderRadius: '12px', 
                      border: 'none', 
                      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                      fontSize: '12px'
                    }}
                    labelFormatter={(label, items) => {
                        const item = items[0]?.payload;
                        return item ? `${item.filename} (${item.timestamp})` : label;
                    }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={history.length > 5 ? 20 : 40}>
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={index === history.length - 1 ? '#7C3AED' : '#CBD5E1'} 
                        fillOpacity={index === history.length - 1 ? 0.9 : 0.4} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <p className="mt-4 text-[11px] leading-relaxed text-base-text/70 italic bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
              Analysis across {history.length} datasets reveals {isPositive ? 'an improving' : isNeutral ? 'a stable' : 'a fluctuating'} trend for {label.toLowerCase()}. 
              The system has consolidated redundant uploads to ensure metric integrity.
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="mt-8 pt-8 border-t border-base-text/20">
      <div className="mb-4 bg-card-bg/20 backdrop-blur-md p-6 rounded-3xl border border-accent/10 shadow-sm">
        <h3 className="text-lg font-serif font-bold text-base-text">Dataset Evolution Comparison</h3>
        <p className="text-sm text-base-text dark:text-base-text/90">Comparing performance metrics across all historical dataset snapshots.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-4">
        {renderMetric("Total Historical Accuracy", "total_accuracy", "%")}
        {renderMetric("Weekday Accuracy", "weekday_acc", "%")}
        {renderMetric("Weekend Accuracy", "weekend_acc", "%")}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {renderMetric("Avg Daily Attendance", "avg_attendance", "")}
        {renderMetric("Avg Daily Waste", "avg_waste", "kg")}
        {renderMetric("Total Dataset Volume", "dataset_volume", "days")}
      </div>
    </div>
  );
}
