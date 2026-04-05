import React, { useEffect, useState } from 'react';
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
import { Users, AlertCircle, TrendingDown, CheckCircle2 } from 'lucide-react';
import LoadingScreen from '../components/ui/LoadingScreen';

export default function Dashboard() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [data, setData] = useState<any>(null);
  const [optData, setOptData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [simulating, setSimulating] = useState(false);

  // Compare Scenario States
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [compareData, setCompareData] = useState<any>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const [activeSimInput, setActiveSimInput] = useState({ weather: 'Sunny', menu_type: 'Basic', weekday: 'Monday', shortage_probability_threshold: 0.05 });

  const [chartData, setChartData] = useState<any[]>([]);
  
  const fetchInitialData = async () => {
    try {
      const initialInput = { registered_students: 500, weather: 'Sunny', menu_type: 'Basic', weekday: 'Monday', shortage_probability_threshold: 0.05 };
      const predRes = await predict(initialInput);
      setData(predRes.data);
      if (predRes.data.weekly_trend) {
        setChartData(predRes.data.weekly_trend);
      }
      setActiveSimInput({ weather: initialInput.weather, menu_type: initialInput.menu_type, weekday: initialInput.weekday, shortage_probability_threshold: initialInput.shortage_probability_threshold });
      
      const prepareCount = predRes.data.historical_prepared_meals || Math.round(predRes.data.predicted_attendance * 1.2); 
      const optRes = await optimize({ 
        food_prepared: prepareCount, 
        actual_meals_served: predRes.data.predicted_attendance, 
        predicted_meals: predRes.data.predicted_attendance,
        meal_type: "lunch",
        cost_per_meal_inr: 80,
        shortage_probability_threshold: 0.05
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
    try {
      const res = await simulate({ ...activeSimInput, ...simInput, registered_students: 500 });
      if (isCompareMode) {
        setCompareData(res.result.data);
      } else {
        setData(res.result.data);
        if (res.result.data.weekly_trend) {
          setChartData(res.result.data.weekly_trend);
        }
        
        setActiveSimInput({ weather: simInput.weather || activeSimInput.weather, menu_type: simInput.menu_type || activeSimInput.menu_type, weekday: simInput.weekday || activeSimInput.weekday, shortage_probability_threshold: simInput.shortage_probability_threshold || activeSimInput.shortage_probability_threshold });
        
        const prepareCount = res.result.data.historical_prepared_meals || Math.round(res.result.data.predicted_attendance * 1.2);
        const optRes = await optimize({ 
          food_prepared: prepareCount, 
          actual_meals_served: res.result.data.predicted_attendance, 
          predicted_meals: res.result.data.predicted_attendance,
          meal_type: (simInput.menu_type || activeSimInput.menu_type).toLowerCase() || "lunch",
          cost_per_meal_inr: 80,
          shortage_probability_threshold: simInput.shortage_probability_threshold || 0.05
        });
        setOptData(optRes.data);
      }
    } catch (e) {
      console.error(e);
    }
    setSimulating(false);
  };

  const getAIExplanation = () => {
    if (!data) return "Demand remains stable based on trends.";
    const w = data.scenario?.weather?.toLowerCase() || '';
    const m = data.scenario?.menu_type?.toLowerCase() || '';
    if (w === 'rainy' || w === 'stormy') return "Rain reduces attendance, lowering demand.";
    if (m === 'special' || m === 'biryani') return "High-demand special menu increases turnout.";
    return "Demand remains stable based on trends.";
  };

  const lastErrorPercentage = 0; 
  let adjustmentFactor = 0;
  let systemAdaptedMessage = null;

  if (lastErrorPercentage > 15) {
    adjustmentFactor += 0.05; 
    systemAdaptedMessage = `System adapted based on past errors (Last error: ${lastErrorPercentage}%). Applying +5% correction.`;
  }

  const basePredictedValue = data?.predicted_attendance || 0;
  const predictedValue = Math.round(basePredictedValue * (1 + adjustmentFactor));
  const uncertainty = Math.round(predictedValue * 0.1);
  const lowerRange = Math.max(0, predictedValue - uncertainty);
  const upperRange = predictedValue + uncertainty;
  const recommendedValue = Math.round(predictedValue * 0.9);

  const predictionSubtext = data ? (
    <div className="flex flex-col gap-2 mt-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-base-text/70 dark:text-base-text/70">Range (±10%)</span>
        <span className="font-medium text-base-text dark:text-base-text/70">{lowerRange} - {upperRange}</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-accent dark:text-accent font-medium">Recommended</span>
        <span className="font-bold text-accent dark:text-accent bg-badge-bg dark:bg-accent/10 px-2 py-0.5 rounded">{recommendedValue}</span>
      </div>
      <p className="text-xs text-base-text/70 dark:text-base-text/70 mt-1 pb-1 border-t border-border-subtle dark:border-border-subtle pt-2">
        Recommended value minimizes waste while maintaining low shortage risk.
      </p>
    </div>
  ) : null;

  const wasteKg = optData?.waste_summary?.waste_kg || 0;
  const wasteSubtext = optData ? (
    <div className="flex flex-col gap-2 mt-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-base-text/70 dark:text-base-text/70">Est. Volume</span>
        <span className="font-medium text-base-text dark:text-base-text/70">{wasteKg}kg</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-accent dark:text-accent font-medium">Target</span>
        <span className="font-bold text-accent dark:text-accent bg-badge-bg dark:bg-accent/10 px-2 py-0.5 rounded">&lt;10%</span>
      </div>
      <p className="text-xs text-base-text/70 dark:text-base-text/70 mt-1 pb-1 border-t border-border-subtle dark:border-border-subtle pt-2">
        Targeting below 10% waste optimizes cost without compromising availability.
      </p>
    </div>
  ) : null;

  const projectedMonthly = (optData?.cost_impact?.projected_monthly_savings_inr / 1000) || 0;
  const savingsTarget = Math.round(projectedMonthly * 1.2);
  const savingsSubtext = optData ? (
    <div className="flex flex-col gap-2 mt-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-base-text/70 dark:text-base-text/70">Period</span>
        <span className="font-medium text-base-text dark:text-base-text/70">Monthly</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-icon-blue dark:text-icon-blue font-medium">Target</span>
        <span className="font-bold text-icon-blue dark:text-icon-blue bg-badge-bg dark:bg-icon-blue/10 px-2 py-0.5 rounded">₹{savingsTarget}k+</span>
      </div>
      <p className="text-xs text-base-text/70 dark:text-base-text/70 mt-1 pb-1 border-t border-border-subtle dark:border-border-subtle pt-2">
        Reaching higher targets redirects capital towards better quality ingredients.
      </p>
    </div>
  ) : null;

  const statusSubtext = optData ? (
    <div className="flex flex-col gap-2 mt-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-base-text/70 dark:text-base-text/70">Health</span>
        <span className="font-medium text-base-text dark:text-base-text/70">Actionable</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-accent dark:text-accent font-medium">Target State</span>
        <span className="font-bold text-accent dark:text-accent bg-badge-bg dark:bg-accent/10 px-2 py-0.5 rounded">Optimized</span>
      </div>
      <p className="text-xs text-base-text/70 dark:text-base-text/70 mt-1 pb-1 border-t border-border-subtle dark:border-border-subtle pt-2">
        Maintaining optimized status ensures synergy between forecasting and preparation.
      </p>
    </div>
  ) : null;

  if (!isAuthenticated || loading || authLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative min-h-screen bg-base-bg dark:bg-base-bg bg-[radial-gradient(circle_at_top,rgba(139,69,19,0.05),transparent)] transition-colors duration-300 text-base-text dark:text-base-text pb-12 overflow-hidden">
      <WasteBackground opacity="opacity-40" className="fixed" />
      <Navbar />
      
      <main className="mx-auto max-w-7xl space-y-10 p-8 md:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-2 bg-card-bg/20 backdrop-blur-md p-6 px-10 rounded-3xl border border-accent/10 shadow-sm animate-fade-in-up">
          <div className="flex flex-col gap-3 items-start">
            <div className="flex flex-col">
              <h2 className="text-4xl font-serif font-extrabold tracking-tight text-base-text dark:text-base-text">Dashboard Overview</h2>
              <p className="text-base-text/60 dark:text-base-text/60 text-sm font-bold uppercase tracking-widest">Real-time optimization engine</p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-badge-bg/80 dark:bg-accent/20 text-accent dark:text-accent text-xs font-bold uppercase tracking-wider border border-accent/20 shadow-sm animate-pulse">
              ✨ AI-powered decision system for smart meal planning under uncertainty
            </div>
          </div>
          <div className="flex items-center">
             <DataUploader onUploadSuccess={() => { fetchInitialData(); setRefreshKey(prev => prev + 1); }} />
          </div>
        </div>

        {systemAdaptedMessage && (
          <div className="flex items-center gap-3 bg-badge-bg dark:bg-accent/10 text-accent dark:text-accent p-3.5 rounded-2xl border border-badge-bg dark:border-accent/20 text-sm font-medium shadow-sm transition-all duration-300 w-full animate-in fade-in slide-in-from-top-4">
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent/70 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
            </span>
            {systemAdaptedMessage}
          </div>
        )}

        {data?.scenario && (
          <div className={`grid grid-cols-1 ${isCompareMode ? 'lg:grid-cols-2 gap-8' : ''}`}>
            <div>
              {isCompareMode && <h3 className="text-sm font-bold text-base-text/70 uppercase tracking-wider mb-2">Baseline Scenario</h3>}
              <ConfidenceAnalysis 
                confidenceScore={data.confidence_score} 
                interval={data.prediction_interval} 
                scenario={data.scenario} 
                prediction={data.prediction} 
              />
            </div>
            {isCompareMode && compareData?.scenario && (
              <div>
                <h3 className="text-sm font-bold text-accent uppercase tracking-wider mb-2">Comparison Scenario</h3>
                <ConfidenceAnalysis 
                  confidenceScore={compareData.confidence_score} 
                  interval={compareData.prediction_interval} 
                  scenario={compareData.scenario} 
                  prediction={compareData.prediction} 
                />
              </div>
            )}
          </div>
        )}

        {data && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            <div className="lg:col-span-2 flex flex-col">
              <RecommendationCard 
                predicted={predictedValue}
                current={optData?.food_prepared || data?.historical_prepared_meals || Math.round(basePredictedValue * 1.2)}
                weather={activeSimInput.weather}
                menu={activeSimInput.menu_type}
              />
              <AlertSystem 
                predicted={predictedValue}
                current={optData?.food_prepared || data?.historical_prepared_meals || Math.round(basePredictedValue * 1.2)}
              />
            </div>
            <div className="lg:col-span-1">
              <CostMeter
                current={optData?.food_prepared || data?.historical_prepared_meals || Math.round(basePredictedValue * 1.2)}
                predicted={predictedValue}
                costPerMeal={50}
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 items-stretch">
          <StatCard title="Predicted Meals" value={predictedValue} icon={<Users size={20}/>} subtext={predictionSubtext} accent="bg-accent"/>
          <StatCard title="Projected Waste" value={`${optData?.waste_summary?.waste_percentage || 0}%`} icon={<AlertCircle size={20}/>} subtext={wasteSubtext} accent={optData?.waste_summary?.waste_level === 'critical' ? 'bg-[#C26738]' : 'bg-badge-bg/50'}/>
          <StatCard title="Est. Savings" value={`₹${(optData?.cost_impact?.projected_monthly_savings_inr / 1000).toFixed(1) || 0}k`} icon={<TrendingDown size={20}/>} subtext={savingsSubtext} accent="bg-icon-blue"/>
          <StatCard title="Status" value={optData?.waste_summary?.waste_level === 'critical' ? 'High Waste' : optData?.waste_summary?.waste_percentage < 10 ? 'Optimized' : 'Moderate'} icon={<CheckCircle2 size={20}/>} subtext={statusSubtext} accent={optData?.waste_summary?.waste_level === 'critical' ? 'bg-[#C26738]' : optData?.waste_summary?.waste_percentage < 10 ? 'bg-[#607D8B]' : 'bg-[#8B5A2B]'} />
          <OvercookScore current={optData?.food_prepared || data?.historical_prepared_meals || Math.round(basePredictedValue * 1.2)} predicted={predictedValue} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-8">
            <AlertCard 
              show={optData?.alert || false} 
              wastePercentage={optData?.waste_summary?.waste_percentage}
              wasteAmount={optData?.waste_summary?.excess_meals}
              level={optData?.waste_summary?.waste_level}
            />
            <RecommendationBox recommendations={optData?.recommendations || []} explanation={getAIExplanation()} />
          </div>
          <div className="flex flex-col h-full">
            <ComparisonCard 
              title={`Impact Comparison: ${activeSimInput.weather} & ${activeSimInput.menu_type}`}
              beforeWaste={20} 
              beforeCost={Math.round((data?.predicted_attendance || 500) * 1.2 * 0.20 * 80)} 
              afterWaste={optData?.waste_summary?.waste_percentage || 8} 
              afterCost={optData?.cost_impact?.cost_loss_inr || 800} 
            />
          </div>
        </div>

        {/* Improved Grid for Historical Analysis, Peak Hours, and Drivers */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="bg-card-bg/70 dark:bg-card-bg/5 backdrop-blur-xl border border-border-subtle/50 dark:border-border-subtle shadow-[0_8px_30px_rgba(0,0,0,0.06)] rounded-2xl transition-all duration-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.1)] p-6 lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between border-b border-border-subtle dark:border-border-subtle pb-4 mb-5">
              <h3 className="text-xl font-serif font-bold tracking-tight text-base-text dark:text-base-text">Historical Analysis</h3>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-badge-bg dark:bg-accent/10 text-accent dark:text-accent text-[10px] font-semibold">
                <span className="w-1 h-1 rounded-full bg-accent animate-pulse"></span>
                Live
              </div>
            </div>
            <div className="flex-1 w-full relative">
              <Chart data={chartData} />
            </div>
          </div>
          <div className="lg:col-span-3 self-start">
            <PeakHourCard weekday={activeSimInput.weekday} menuType={activeSimInput.menu_type} />
          </div>
          <div className="lg:col-span-4">
            <DriversCard shapData={data?.interpretability} />
          </div>
        </div>

        {/* Section for Interactive Simulation and Model Diagnostics */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SimulationPanel 
              onSimulate={handleSimulate} 
              isLoading={simulating} 
              enableCompareMode={true}
              onCompareToggle={(enabled) => {
                setIsCompareMode(enabled);
                if (!enabled) setCompareData(null); 
              }}
            />
          </div>
          <div className="lg:col-span-1">
            <EngineDiagnostics forecastData={data} optimizerData={optData} compact={true} />
          </div>
        </div>

        <DatasetComparison key={refreshKey} />
      </main>
    </div>
  );
}
