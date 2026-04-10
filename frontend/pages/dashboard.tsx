import React, { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import Chart from '../components/Chart';
import AlertCard from '../components/AlertCard';
import RecommendationBox from '../components/RecommendationBox';
import SimulationPanel from '../components/SimulationPanel';
import ComparisonCard from '../components/ComparisonCard';
import DriversCard from '../components/DriversCard';
import RecommendationCard from '../components/RecommendationCard';
import CostMeter from '../components/CostMeter';
import AlertSystem from '../components/AlertSystem';
import EngineDiagnostics from '../components/EngineDiagnostics';
import ConfidenceAnalysis from '../components/ConfidenceAnalysis';
import DataUploader from '../components/DataUploader';
import DatasetComparison from '../components/DatasetComparison';
import OvercookScore from '../components/OvercookScore';
import PeakHourCard from '../components/PeakHourCard';
import { WasteBackground } from '../components/landing/WasteBackground';
import { useAuth } from '../lib/auth';
import { predict, optimize, simulate } from '../lib/api';
import { Users, AlertCircle, TrendingDown, CheckCircle2, Sparkles, SlidersHorizontal } from 'lucide-react';
import LoadingScreen from '../components/ui/LoadingScreen';

export default function Dashboard() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  
  // Data States
  const [data, setData] = useState<any>(null);
  const [optData, setOptData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [simulating, setSimulating] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // Global Baseline Settings (User Inputs)
  const [globalSettings, setGlobalSettings] = useState({
    registeredStudents: 500,
    costPerMeal: 80
  });

  // Scenario & Simulation State
  const [activeSimInput, setActiveSimInput] = useState({ 
    weather: 'Sunny', 
    menu_type: 'Basic', 
    weekday: 'Mon', 
    shortage_probability_threshold: 0.05 
  });
  
  // Interactive "What-If" Nudge (User Interaction)
  const [manualNudge, setManualNudge] = useState(0); 

  // Comparison State
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [compareData, setCompareData] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  
  const fetchInitialData = async () => {
    try {
      const input = { 
        registered_students: globalSettings.registeredStudents, 
        weather: activeSimInput.weather, 
        menu_type: activeSimInput.menu_type, 
        weekday: activeSimInput.weekday, 
        shortage_probability_threshold: activeSimInput.shortage_probability_threshold 
      };
      
      const predRes = await predict(input);
      setData(predRes.data);
      if (predRes.data.weekly_trend) {
        setChartData(predRes.data.weekly_trend);
      }
      
      const prepareCount = predRes.data.historical_prepared_meals || Math.round(predRes.data.predicted_attendance * 1.2); 
      const optRes = await optimize({ 
        food_prepared: prepareCount, 
        actual_meals_served: predRes.data.predicted_attendance, 
        predicted_meals: predRes.data.predicted_attendance,
        meal_type: activeSimInput.menu_type,
        cost_per_meal_inr: globalSettings.costPerMeal,
        shortage_probability_threshold: activeSimInput.shortage_probability_threshold
      });
      setOptData(optRes.data);
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) fetchInitialData();
  }, [isAuthenticated]);

  const handleSimulate = async (simInput: any) => {
    setSimulating(true);
    // Update global settings if passed from SimulationPanel
    if (simInput.registered_students) {
      setGlobalSettings({
        registeredStudents: simInput.registered_students,
        costPerMeal: simInput.cost_per_meal_inr || globalSettings.costPerMeal
      });
    }

    try {
      const res = await simulate({ 
        ...activeSimInput, 
        ...simInput 
      });
      const simData = res.result?.data;
      if (!simData) throw new Error('Invalid simulation response');

      if (isCompareMode) {
        setCompareData(simData);
      } else {
        setData(simData);
        if (simData.weekly_trend) {
          setChartData(simData.weekly_trend);
        }

        setActiveSimInput(prev => ({
          ...prev,
          ...simInput,
        }));

        const prepareCount = simData.historical_prepared_meals || Math.round((simData.predicted_attendance || 0) * 1.2);
        const optRes = await optimize({
          food_prepared: prepareCount,
          actual_meals_served: simData.predicted_attendance,
          predicted_meals: simData.predicted_attendance,
          meal_type: (simInput.menu_type || activeSimInput.menu_type).toLowerCase(),
          cost_per_meal_inr: simInput.cost_per_meal_inr || globalSettings.costPerMeal,
          shortage_probability_threshold: simInput.shortage_probability_threshold || activeSimInput.shortage_probability_threshold
        });
        setOptData(optRes.data);
      }
    } catch (e) {
      console.error('Simulation error:', e);
    }
    setSimulating(false);
  };

  // Hybrid Prediction Calculation: AI Base + User Manual Nudge
  const { predictedValue, recommendedValue, lowerRange, upperRange } = useMemo(() => {
    const baseAI = data?.predicted_attendance || 0;
    const finalPredicted = Math.round(baseAI + (globalSettings.registeredStudents * (manualNudge / 100)));
    
    return {
      predictedValue: finalPredicted,
      recommendedValue: Math.round(finalPredicted * 0.95), // Conservative default
      lowerRange: Math.round(finalPredicted * 0.9),
      upperRange: Math.round(finalPredicted * 1.1)
    };
  }, [data, globalSettings.registeredStudents, manualNudge]);

  const liveChartData = useMemo(() => {
    return chartData.map(d => ({
      ...d,
      predicted: Math.round(d.predicted + (globalSettings.registeredStudents * (manualNudge / 100)))
    }));
  }, [chartData, globalSettings.registeredStudents, manualNudge]);

  const getAIExplanation = () => {
    if (!data) return "Demand remains stable based on trends.";
    const w = data.scenario?.weather?.toLowerCase() || '';
    const m = data.scenario?.menu_type?.toLowerCase() || '';
    if (w === 'rainy' || w === 'stormy') return "Data shows rain reduces attendance; your modifiers shift it further.";
    if (m === 'special' || m === 'biryani') return "Special menu historically increases turnout by 20-30%.";
    return `AI Baseline adjusted by your student count (${globalSettings.registeredStudents}) and manual shift (${manualNudge}%).`;
  };

  const predictionSubtext = data ? (
    <div className="flex flex-col gap-2 mt-2">
      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-base-text/40">
        <span>AI Pattern + Interaction</span>
        <span className="text-accent">{lowerRange} - {upperRange}</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-accent dark:text-accent font-medium">Safe Target</span>
        <span className="font-bold text-accent dark:text-accent bg-accent/10 px-2 py-0.5 rounded-lg border border-accent/10">{recommendedValue}</span>
      </div>
    </div>
  ) : null;

  const wasteKg = optData?.waste_summary?.waste_kg || 0;
  const wasteSubtext = optData ? (
    <div className="flex flex-col gap-2 mt-2">
      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-base-text/40">
        <span>Est. Waste Volume</span>
        <span className="text-base-text/70">{wasteKg}kg</span>
      </div>
      <p className="text-[10px] text-base-text/50 leading-relaxed">
        Based on {globalSettings.registeredStudents} students & predicted turnout.
      </p>
    </div>
  ) : null;

  const projectedMonthly = (optData?.cost_impact?.projected_monthly_savings_inr / 1000) || 0;
  const savingsSubtext = optData ? (
    <div className="flex flex-col gap-2 mt-2">
      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-base-text/40">
        <span>Monthly Impact</span>
        <span className="text-icon-blue">₹{(projectedMonthly * 1.2).toFixed(1)}k+</span>
      </div>
      <p className="text-[10px] text-base-text/50">
        Savings scaled to ₹{globalSettings.costPerMeal}/meal pricing.
      </p>
    </div>
  ) : null;

  if (!isAuthenticated || loading || authLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative min-h-screen bg-base-bg text-base-text pb-16 overflow-hidden selection:bg-accent/20">
      <WasteBackground opacity="opacity-30" className="fixed" />
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12 pt-10 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 glass-card p-10 rounded-[2.5rem] shadow-glass border-white/10 animate-fade-in-up">
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest border border-accent/20 w-fit">
              <Sparkles size={12} /> Hybrid Intelligence Active
            </div>
            <div className="space-y-1">
              <h2 className="text-5xl font-serif font-extrabold tracking-tight">Dashboard</h2>
              <p className="text-base-text/50 font-medium tracking-wide">Syncing historical dataset with live user interactions.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="h-12 w-1px bg-base-text/10 hidden md:block mx-2"></div>
             <DataUploader onUploadSuccess={() => { fetchInitialData(); setRefreshKey(prev => prev + 1); }} />
          </div>
        </div>

        {/* Real-time Interaction Bar */}
        <div className="glass-card px-8 py-6 rounded-3xl flex flex-col md:flex-row items-center gap-8 border-accent/10 animate-fade-in-up delay-150">
          <div className="flex items-center gap-4 shrink-0">
            <div className="p-3 bg-base-text/5 rounded-2xl">
              <SlidersHorizontal size={20} className="text-accent" />
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-base-text/40">Visualizer Interaction</span>
              <h4 className="text-sm font-bold">Manual Scenario Nudge</h4>
            </div>
          </div>
          <div className="flex-grow flex items-center gap-6 px-4">
            <span className="text-xs font-bold text-base-text/30">-20%</span>
            <input 
              type="range" min="-20" max="20" step="1" 
              value={manualNudge} onChange={(e) => setManualNudge(parseInt(e.target.value))}
              className="flex-grow h-1.5 bg-base-text/10 rounded-full appearance-none cursor-pointer accent-accent"
            />
            <span className="text-xs font-bold text-base-text/30">+20%</span>
          </div>
          <div className="shrink-0 flex items-center gap-2 px-6 py-3 bg-accent/5 rounded-2xl border border-accent/10">
            <span className="text-xs font-bold text-base-text/60 uppercase">Shift:</span>
            <span className={`text-lg font-serif font-black ${manualNudge > 0 ? 'text-emerald-500' : manualNudge < 0 ? 'text-orange-500' : 'text-accent'}`}>
              {manualNudge > 0 ? '+' : ''}{manualNudge}%
            </span>
          </div>
        </div>

        {/* Global Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 animate-fade-in-up delay-300">
          <StatCard title="Predicted Turnout" value={predictedValue} icon={<Users size={20}/>} subtext={predictionSubtext} accent="bg-accent"/>
          <StatCard title="Waste Risk" value={`${optData?.waste_summary?.waste_percentage || 0}%`} icon={<AlertCircle size={20}/>} subtext={wasteSubtext} accent={optData?.waste_summary?.waste_level === 'critical' ? 'bg-[#C26738]' : 'bg-base-text/10'}/>
          <StatCard title="Savings Impact" value={`₹${(optData?.cost_impact?.projected_monthly_savings_inr / 1000).toFixed(1) || 0}k`} icon={<TrendingDown size={20}/>} subtext={savingsSubtext} accent="bg-icon-blue"/>
          <div className="lg:col-span-1">
            <OvercookScore current={optData?.food_prepared || data?.historical_prepared_meals || Math.round(predictedValue * 1.15)} predicted={predictedValue} />
          </div>
          <StatCard title="Engine Status" value={optData?.waste_summary?.waste_level === 'critical' ? 'High Load' : 'Optimized'} icon={<CheckCircle2 size={20}/>} subtext={<div className="text-[10px] text-base-text/40 mt-2">Active Learning from dataset</div>} accent="bg-emerald-600" />
        </div>

        {/* Main Analysis Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Simulation & Diagnostics */}
          <div className="lg:col-span-4 space-y-8 animate-fade-in-up delay-450">
            <SimulationPanel 
              onSimulate={handleSimulate} 
              isLoading={simulating} 
              enableCompareMode={true}
              onCompareToggle={(enabled) => {
                setIsCompareMode(enabled);
                if (!enabled) setCompareData(null); 
              }}
            />
            <EngineDiagnostics forecastData={data} optimizerData={optData} compact={true} />
          </div>

          {/* Core Analytics */}
          <div className="lg:col-span-8 space-y-8 animate-fade-in-up delay-600">
            {/* Confidence & Prediction Visualization */}
            {data?.scenario && (
              <div className={`grid grid-cols-1 ${isCompareMode ? 'md:grid-cols-2 gap-8' : ''}`}>
                <ConfidenceAnalysis 
                  confidenceScore={data.confidence_score} 
                  interval={data.prediction_interval} 
                  scenario={data.scenario} 
                  prediction={{ attendance: predictedValue, food_kg: (predictedValue * 0.45) }} 
                />
                {isCompareMode && compareData?.scenario && (
                  <ConfidenceAnalysis 
                    confidenceScore={compareData.confidence_score} 
                    interval={compareData.prediction_interval} 
                    scenario={compareData.scenario} 
                    prediction={compareData.prediction} 
                  />
                )}
              </div>
            )}

            {/* AI Recommendation & Cost Analysis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <RecommendationCard 
                predicted={predictedValue}
                current={optData?.food_prepared || data?.historical_prepared_meals || Math.round(predictedValue * 1.1)}
                weather={activeSimInput.weather}
                menu={activeSimInput.menu_type}
              />
              <CostMeter
                current={optData?.food_prepared || data?.historical_prepared_meals || Math.round(predictedValue * 1.1)}
                predicted={predictedValue}
                costPerMeal={globalSettings.costPerMeal}
              />
            </div>

            {/* Historical Trend Chart */}
            <div className="glass-card p-10 rounded-[2.5rem] flex flex-col h-[450px]">
              <div className="flex items-center justify-between mb-8">
                <div className="space-y-1">
                  <h3 className="text-2xl font-serif font-bold">Trend Analysis</h3>
                  <p className="text-xs text-base-text/40 font-bold uppercase tracking-widest">Dataset Patterns vs Live Nudge</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-accent"></div>
                    <span className="text-[10px] font-bold text-base-text/60">Adjusted</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-base-text/20"></div>
                    <span className="text-[10px] font-bold text-base-text/60">Baseline</span>
                  </div>
                </div>
              </div>
              <div className="flex-1 w-full">
                <Chart data={liveChartData} />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in-up delay-600">
          <div className="lg:col-span-1">
             <PeakHourCard weekday={activeSimInput.weekday} menuType={activeSimInput.menu_type} />
          </div>
          <div className="lg:col-span-2">
            <DriversCard shapData={data?.interpretability} />
          </div>
        </div>

        <DatasetComparison key={refreshKey} />
      </main>
    </div>
  );
}
