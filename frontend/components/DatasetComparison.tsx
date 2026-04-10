import React, { useEffect, useState } from 'react';
import { getDatasetComparison } from '../lib/api';
import { TrendingUp, TrendingDown, Minus, Layers, BarChart3, ChevronDown, ChevronUp, History, Database } from 'lucide-react';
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

  if (loading) return <div className="animate-pulse h-24 glass-card rounded-2xl w-full mt-10"></div>;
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
        className={`flex flex-col glass-card p-8 rounded-[2rem] border-white/5 shadow-glass relative overflow-hidden group transition-all duration-500 ease-in-out ${
          isExpanded ? 'md:col-span-2 lg:col-span-12 ring-1 ring-accent/20' : 'hover:-translate-y-1'
        }`}
      >
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
          <Database size={48} className="text-base-text"/>
        </div>
        
        <div className="flex justify-between items-start mb-2 z-10">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-base-text/30">{label}</span>
          <button 
            onClick={() => toggleExpand(label)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
              isExpanded 
                ? 'bg-accent text-white shadow-lg' 
                : 'bg-base-text/5 text-base-text/40 hover:bg-accent/10 hover:text-accent'
            }`}
          >
            {isExpanded ? <ChevronUp size={12}/> : <BarChart3 size={12}/>}
            {isExpanded ? 'Minimize' : 'Timeline'}
          </button>
        </div>

        <div className="flex items-end gap-3 z-10">
          <span className="text-4xl font-serif font-black text-base-text tracking-tighter leading-none">{currVal.toFixed(1)}{unit}</span>
          {history.length > 1 && (
            <div className={`flex items-center text-[10px] font-black px-2.5 py-1 rounded-xl border ${
              isPositive ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 
              isNeutral ? 'bg-base-text/5 text-base-text/40 border-base-text/10' : 
              'bg-orange-500/10 text-orange-500 border-orange-500/20'
            }`}>
              {isPositive ? <TrendingUp size={12} className="mr-1"/> : isNeutral ? <Minus size={12} className="mr-1"/> : <TrendingDown size={12} className="mr-1"/>}
              {isPositive ? '+' : ''}{diff.toFixed(1)}{unit}
            </div>
          )}
        </div>
        
        <p className="text-[10px] font-bold text-base-text/30 mt-3 z-10 uppercase tracking-widest">
          {history.length > 1 ? `vs Snapshot ${history.length - 1}` : 'Initial Dataset Analysis'}
        </p>

        {isExpanded && (
          <div className="mt-8 pt-8 border-t border-base-text/5 animate-in fade-in slide-in-from-top-6 duration-700">
            <div className="flex items-center justify-between mb-8">
              <div className="space-y-1">
                <h4 className="text-sm font-black text-base-text/40 uppercase tracking-[0.2em]">Learning Evolution</h4>
                <p className="text-xs text-base-text/30 font-medium">Tracking improvement across {history.length} unique data models.</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-accent text-[9px] font-black text-white uppercase tracking-widest shadow-lg shadow-accent/20">
                {history.length > 1 ? `${Math.abs(diff / (prevVal || 1) * 100).toFixed(1)}% Performance Drift` : 'Baseline Active'}
              </div>
            </div>
            
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 9, fontWeight: 800, fill: 'var(--base-text)', opacity: 0.3 }}
                  />
                  <YAxis hide domain={[0, 'dataMax + 10']} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                    contentStyle={{ 
                      borderRadius: '20px', 
                      border: '1px solid rgba(255, 255, 255, 0.1)', 
                      boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                      fontSize: '11px',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      backdropFilter: 'blur(12px)',
                    }}
                    labelFormatter={(label, items) => {
                        const item = items[0]?.payload;
                        return item ? `${item.filename}` : label;
                    }}
                  />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={history.length > 5 ? 24 : 48}>
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={index === history.length - 1 ? '#D47B4A' : 'var(--base-text)'} 
                        fillOpacity={index === history.length - 1 ? 0.9 : 0.15} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="mt-16 pt-12 border-t border-base-text/5 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 glass-card p-10 rounded-[2.5rem] border-white/5 shadow-glass group overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] -mr-32 -mt-32"></div>
        <div className="space-y-3 relative z-10">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-accent">
            <History size={12} /> Continuity Engine
          </div>
          <h3 className="text-3xl font-serif font-black tracking-tight text-base-text">Dataset Evolution</h3>
          <p className="max-w-xl text-sm font-medium text-base-text/40 leading-relaxed">
            AI learning models are refined with each upload. We track accuracy and waste trends across your entire data history to ensure long-term precision.
          </p>
        </div>
        <div className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-base-text/5 border border-base-text/5 text-[11px] font-black uppercase tracking-widest text-base-text/40">
           {history.length} Snapshots Analyzed
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {renderMetric("Historical Accuracy", "total_accuracy", "%")}
        {renderMetric("Weekday Performance", "weekday_acc", "%")}
        {renderMetric("Weekend Performance", "weekend_acc", "%")}
        {renderMetric("Baseline Attendance", "avg_attendance", "")}
        {renderMetric("Baseline Waste", "avg_waste", "kg")}
        {renderMetric("Analysis Horizon", "dataset_volume", " Days")}
      </div>
    </div>
  );
}
