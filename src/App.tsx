import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { WaterIntake } from './components/WaterIntake';
import { BMICalculator } from './components/BMICalculator';
import { AIDietPlanner } from './components/AIDietPlanner';
import { DietPlanView } from './components/DietPlanView';
import type { DietPlan } from './types';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [water, setWater] = useState(3);
  const [currentView, setCurrentView] = useState<'landing' | 'planner' | 'bmi' | 'hydration' | 'plan'>('landing');
  const [activePlan, setActivePlan] = useState<DietPlan | null>(null);
  const [activeProfile, setActiveProfile] = useState<any>(null);
  
  const WATER_GOAL = 8;

  const handlePlanGenerated = (plan: DietPlan, profile: any) => {
    setActivePlan(plan);
    setActiveProfile(profile);
    setCurrentView('plan');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex flex-col font-sans text-slate-900 overflow-x-hidden selection:bg-emerald-500/30 relative">
      {/* Background Orbs for glass effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-teal-200/40 blur-[120px] mix-blend-multiply opacity-70"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-emerald-200/30 blur-[150px] mix-blend-multiply opacity-60"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-blue-100/50 blur-[100px] mix-blend-multiply opacity-50"></div>
      </div>

      {/* Header */}
      <header className="flex justify-between items-center px-6 md:px-12 py-6 shrink-0 sticky top-0 z-50 w-full glass-card border-x-0 border-t-0 rounded-none bg-white/50 border-b border-white/40 shadow-sm backdrop-blur-2xl">
        <div className="max-w-[1600px] mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setCurrentView('landing')}>
            <div className="w-10 h-10 bg-emerald-500 rounded-[14px] flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-all duration-400 ease-out">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">DIETO</span>
          </div>
          <div className="flex items-center gap-8">
            <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-500">
              <button onClick={() => setCurrentView('bmi')} className={`${currentView === 'bmi' ? 'text-slate-900 font-semibold' : 'hover:text-slate-900'} transition-colors`}>BMI</button>
              <button onClick={() => setCurrentView('hydration')} className={`${currentView === 'hydration' ? 'text-slate-900 font-semibold' : 'hover:text-slate-900'} transition-colors`}>Hydration</button>
              <button onClick={() => { if (activePlan) setCurrentView('plan'); }} className={`${currentView === 'plan' ? 'text-slate-900 font-semibold' : 'hover:text-slate-900'} transition-colors ${!activePlan ? 'opacity-40 cursor-not-allowed' : ''}`}>My Plan</button>
            </nav>
            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center hover:bg-slate-200 cursor-pointer transition-colors">
               <span className="text-[10px] font-bold text-slate-500 tracking-wider">ME</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-6 md:px-12 pb-12 pt-6 relative w-full max-w-[1600px] mx-auto flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {currentView === 'landing' && (
            <motion.div 
              key="landing"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 flex flex-col items-center justify-center text-center py-20 max-w-5xl mx-auto space-y-12 w-full"
            >
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex px-5 py-2 rounded-full glass-card border border-white/60 text-slate-700 font-medium text-sm tracking-wide shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 my-auto animate-pulse"></span>
                AI-Powered Nutrition
              </motion.div>
              
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-slate-900 leading-[1.05]">
                Eat Smart. <br />
                <span className="text-gradient">Live Better.</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-500 max-w-3xl font-medium leading-relaxed mx-auto tracking-tight">
                Get a personalized, macro-optimized 7-day diet plan tailored to your body and goals. The smartest way to reach your fitness targets.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-8 w-full sm:w-auto justify-center items-center">
                <button 
                  onClick={() => setCurrentView('planner')}
                  className="w-full sm:w-auto px-10 py-5 bg-[#1D1D1F] text-white rounded-full font-semibold text-lg hover:bg-black transition-all hover:scale-105 shadow-[0_12px_40px_rgba(0,0,0,0.16)] active:scale-95 flex items-center justify-center gap-2"
                >
                  Start Your Journey
                  <ArrowLeft className="w-5 h-5 rotate-180" />
                </button>
              </div>
            </motion.div>
          )}

          {currentView === 'planner' && (
            <motion.div 
              key="planner"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full flex-1 flex flex-col items-center justify-center"
            >
               <div className="w-full max-w-2xl h-auto min-h-[600px] flex flex-col items-start gap-4 mt-12 md:mt-0">
                 <button onClick={() => setCurrentView('landing')} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors mb-4">
                   <ArrowLeft className="w-5 h-5" />
                   <span className="font-semibold text-sm">Back to Home</span>
                 </button>
                 <AIDietPlanner onPlanGenerated={handlePlanGenerated} />
               </div>
            </motion.div>
          )}

          {currentView === 'bmi' && (
            <motion.div 
              key="bmi"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="w-full flex-1 flex flex-col items-center justify-center"
            >
               <div className="w-full max-w-md h-auto flex flex-col items-start gap-4">
                 <button onClick={() => setCurrentView('landing')} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
                   <ArrowLeft className="w-5 h-5" />
                   <span className="font-semibold text-sm">Back to Home</span>
                 </button>
                 <BMICalculator />
               </div>
            </motion.div>
          )}

          {currentView === 'hydration' && (
            <motion.div 
              key="hydration"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="w-full flex-1 flex flex-col items-center justify-center"
            >
               <div className="w-full max-w-md h-auto flex flex-col items-start gap-4">
                 <button onClick={() => setCurrentView('landing')} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors">
                   <ArrowLeft className="w-5 h-5" />
                   <span className="font-semibold text-sm">Back to Home</span>
                 </button>
                 <WaterIntake 
                   intake={water} 
                   goal={WATER_GOAL} 
                   onChange={setWater} 
                 />
               </div>
            </motion.div>
          )}

          {currentView === 'plan' && activePlan && (
            <motion.div 
              key="plan"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full w-full"
            >
               <DietPlanView plan={activePlan} profile={activeProfile} onBack={() => setCurrentView('planner')} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

