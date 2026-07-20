import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Flame, Droplet, Wheat, Target, CalendarDays, ShoppingBag, Activity, CheckCircle2, Download, RefreshCw, Settings, Share2, Info } from 'lucide-react';
import { DietPlan, Meal, UserProfile } from '../types';

interface DietPlanViewProps {
  plan: DietPlan;
  profile?: UserProfile;
  onBack: () => void;
}

function getUnsplashUrl(keywords: string) {
  const query = keywords.split(',').map(k => k.trim()).join(',');
  return `https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80&query=${encodeURIComponent(query)}`;
}

export function DietPlanView({ plan, profile, onBack }: DietPlanViewProps) {
  const { overview, dailyTargets, weeklyPlan, shoppingList, exerciseRecommendations, tips } = plan;
  const [activeDay, setActiveDay] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'meals' | 'shopping' | 'exercise'>('meals');

  const currentDayPlan = weeklyPlan?.find(d => d.dayNumber === activeDay) || weeklyPlan?.[0];

  const calculateBMI = () => {
    if (!profile?.weight || !profile?.heightFeet) return null;
    const w = Number(profile.weight);
    const h = (Number(profile.heightFeet) * 12 + Number(profile.heightInches || 0)) * 0.0254;
    if (w > 0 && h > 0) return (w / (h * h)).toFixed(1);
    return null;
  };

  const bmi = calculateBMI();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-[1400px] mx-auto w-full pb-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 px-2">
        <div className="flex flex-col gap-4">
          <button 
            onClick={onBack}
            className="w-fit flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-semibold">Back to Planner</span>
          </button>
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-2">Your AI Diet Plan is Ready</h1>
            <p className="text-lg text-slate-500 font-medium">Personalized for your {profile?.goal === 'loss' ? 'weight loss' : profile?.goal === 'gain' ? 'muscle gain' : 'maintenance'} journey.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ActionButton icon={<Download className="w-4 h-4" />} label="PDF" />
          <ActionButton icon={<Share2 className="w-4 h-4" />} label="Share" />
          <ActionButton icon={<Settings className="w-4 h-4" />} label="Edit" />
          <ActionButton icon={<RefreshCw className="w-4 h-4" />} label="Regenerate" primary />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Calorie Ring Card */}
          <div className="glass-card p-8 flex flex-col items-center justify-center text-center">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Daily Target</h2>
            <div className="relative w-48 h-48 mb-4">
              <svg className="w-full h-full transform -rotate-90 drop-shadow-md" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#f1f5f9" strokeWidth="8" className="opacity-50" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="url(#gradient)" strokeWidth="8" strokeDasharray={`${(283 * 0.75)} 283`} strokeLinecap="round" />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#2dd4bf" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Flame className="w-6 h-6 text-emerald-500 mb-1 drop-shadow-sm" />
                <span className="text-4xl font-extrabold tracking-tight text-slate-900">{dailyTargets?.calories || 0}</span>
                <span className="text-sm font-semibold text-slate-400">kcal</span>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed px-4 font-medium">{overview}</p>
          </div>

          {/* Macros Card */}
          <div className="glass-card-dark p-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Macronutrients</h2>
            <div className="space-y-6">
              <MacroBar label="Protein" value={dailyTargets?.protein} color="bg-emerald-500" total={dailyTargets?.calories ? Math.round(dailyTargets.calories*0.3/4) : 150} />
              <MacroBar label="Carbs" value={dailyTargets?.carbs} color="bg-blue-500" total={dailyTargets?.calories ? Math.round(dailyTargets.calories*0.4/4) : 250} />
              <MacroBar label="Fats" value={dailyTargets?.fats} color="bg-amber-500" total={dailyTargets?.calories ? Math.round(dailyTargets.calories*0.3/9) : 70} />
            </div>
          </div>

          {/* User Profile & BMI */}
          {profile && (
            <div className="glass-card p-6 flex items-center justify-between">
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Current BMI</h3>
                <div className="text-2xl font-bold tracking-tight text-slate-900">{bmi || '--'}</div>
              </div>
              <div className="w-[1px] h-10 bg-slate-200"></div>
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">Water Goal</h3>
                <div className="flex items-center gap-2">
                  <Droplet className="w-5 h-5 text-blue-500" />
                  <div className="text-2xl font-bold tracking-tight text-slate-900">{dailyTargets?.waterLiters || 2.5}L</div>
                </div>
              </div>
            </div>
          )}

          {/* Tips */}
          <div className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-emerald-50/80 rounded-xl shadow-inner border border-emerald-100">
                <Info className="w-5 h-5 text-emerald-600" />
              </div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-900">Tips & Habits</h2>
            </div>
            <ul className="space-y-4">
              {tips?.map((tip, i) => (
                <li key={i} className="flex gap-4 text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  <span className="text-sm leading-relaxed font-medium">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Planner Dashboard */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Navigation Tabs */}
          <div className="flex gap-2 p-2 glass-card w-fit border border-white/60">
            <TabButton active={activeTab === 'meals'} onClick={() => setActiveTab('meals')} icon={<CalendarDays className="w-4 h-4" />} label="Meal Plan" />
            <TabButton active={activeTab === 'shopping'} onClick={() => setActiveTab('shopping')} icon={<ShoppingBag className="w-4 h-4" />} label="Shopping List" />
            <TabButton active={activeTab === 'exercise'} onClick={() => setActiveTab('exercise')} icon={<Activity className="w-4 h-4" />} label="Exercise" />
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'meals' && (
              <motion.div key="meals" initial={{opacity:0, y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} className="space-y-6">
                
                {/* Days Navigation */}
                <div className="flex gap-3 overflow-x-auto pb-4 pt-2 px-2 -mx-2 scrollbar-hide">
                  {weeklyPlan?.map((d) => (
                    <button
                      key={d.dayNumber}
                      onClick={() => setActiveDay(d.dayNumber)}
                      className={`flex-shrink-0 flex flex-col items-center justify-center w-[72px] h-[88px] rounded-[20px] transition-all duration-300 ${activeDay === d.dayNumber ? 'bg-[#1D1D1F] text-white shadow-[0_12px_24px_rgba(0,0,0,0.15)] scale-105' : 'bg-white/60 backdrop-blur-md text-slate-500 hover:bg-white/80 border border-white/50'}`}
                    >
                      <span className="text-[10px] uppercase font-bold tracking-wider mb-1">Day</span>
                      <span className="text-2xl font-extrabold">{d.dayNumber}</span>
                    </button>
                  ))}
                </div>

                {currentDayPlan && (
                  <div className="space-y-6">
                    {currentDayPlan.dailyNotes && (
                      <div className="bg-emerald-50/80 backdrop-blur-md text-emerald-800 p-5 rounded-2xl text-sm font-semibold border border-emerald-100/50 shadow-inner flex gap-3 items-start">
                        <Info className="w-5 h-5 shrink-0 text-emerald-600 drop-shadow-sm" />
                        <p>{currentDayPlan.dailyNotes}</p>
                      </div>
                    )}
                    <MealCard title="Breakfast" meal={currentDayPlan.meals.breakfast} delay={0.1} />
                    <MealCard title="Lunch" meal={currentDayPlan.meals.lunch} delay={0.2} />
                    <MealCard title="Dinner" meal={currentDayPlan.meals.dinner} delay={0.3} />
                    {currentDayPlan.meals.snacks?.map((snack, idx) => (
                      <MealCard key={idx} title={`Snack ${idx+1}`} meal={snack} delay={0.4 + (idx * 0.1)} />
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'shopping' && (
              <motion.div key="shopping" initial={{opacity:0, y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {shoppingList?.map((cat, idx) => (
                  <div key={idx} className="glass-card p-8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                      <ShoppingBag className="w-5 h-5 text-emerald-500 drop-shadow-sm" />
                      {cat.category}
                    </h3>
                    <ul className="space-y-4">
                      {cat.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 group cursor-pointer">
                          <CheckCircle2 className="w-5 h-5 text-slate-300 shrink-0 group-hover:text-emerald-500 transition-colors drop-shadow-sm" />
                          <span className="text-slate-700 text-sm font-medium group-hover:text-slate-900 transition-colors">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'exercise' && (
              <motion.div key="exercise" initial={{opacity:0, y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} className="space-y-6">
                <div className="glass-card p-8 md:p-12">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50/80 shadow-inner flex items-center justify-center border border-emerald-100/50">
                      <Activity className="w-7 h-7 text-emerald-600 drop-shadow-sm" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold tracking-tight text-slate-900">Recommended Routine</h3>
                      <p className="text-slate-500 font-medium text-sm">Tailored for your activity level</p>
                    </div>
                  </div>
                  <div className="space-y-8">
                    {exerciseRecommendations?.map((rec, i) => (
                      <div key={i} className="flex gap-6 items-start group">
                        <div className="w-12 h-12 rounded-[18px] bg-slate-50/80 shadow-inner flex items-center justify-center shrink-0 border border-slate-100 group-hover:bg-[#1D1D1F] group-hover:text-white transition-all duration-300">
                          <span className="font-bold">{i+1}</span>
                        </div>
                        <p className="text-slate-700 leading-relaxed pt-3 font-medium text-[15px]">{rec}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="mt-24 text-center border-t border-slate-200 pt-8">
        <p className="text-slate-400 font-medium text-sm">DIETO – Eat Smart. Live Better.</p>
      </footer>
    </motion.div>
  );
}

function ActionButton({ icon, label, primary }: { icon: React.ReactNode, label: string, primary?: boolean }) {
  return (
    <button className={`flex items-center gap-2 px-5 py-2.5 rounded-[16px] text-sm font-bold transition-all shadow-sm active:scale-95 ${primary ? 'bg-[#1D1D1F] text-white hover:bg-black shadow-[0_8px_16px_rgba(0,0,0,0.1)]' : 'bg-white/80 backdrop-blur-md text-slate-700 border border-white/60 hover:bg-white'}`}>
      {icon}
      <span>{label}</span>
    </button>
  );
}

function MacroBar({ label, value, color, total }: { label: string, value?: number, color: string, total: number }) {
  const percentage = Math.min(100, Math.max(0, ((value || 0) / (total || 1)) * 100));
  return (
    <div>
      <div className="flex justify-between items-end mb-2">
        <span className="text-sm font-semibold text-slate-300">{label}</span>
        <span className="font-mono text-sm font-bold text-white">{value || 0}g</span>
      </div>
      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full ${color}`} 
        />
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-5 py-2.5 rounded-[14px] text-sm font-semibold transition-all duration-300 ${active ? 'bg-[#1D1D1F] text-white shadow-md' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'}`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function MealCard({ title, meal, delay }: { title: string; meal: Meal, delay: number }) {
  if (!meal) return null;
  const imgUrl = meal.imageKeywords ? getUnsplashUrl(meal.imageKeywords) : "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80";

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="glass-card p-5 flex flex-col sm:flex-row gap-6 overflow-hidden group hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-500 hover:scale-[1.01]"
    >
      <div className="w-full sm:w-48 h-48 rounded-[16px] overflow-hidden shrink-0 relative shadow-inner">
        <img 
          src={imgUrl} 
          alt={meal.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
        <div className="absolute bottom-3 left-3 text-white text-[10px] font-bold uppercase tracking-widest bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/20 shadow-sm">{title}</div>
      </div>
      
      <div className="flex-1 flex flex-col justify-center py-2 pr-4">
        <div className="flex justify-between items-start mb-2 gap-4">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 leading-tight group-hover:text-emerald-600 transition-colors">{meal.name}</h3>
          <div className="text-sm font-bold text-emerald-700 bg-emerald-50/80 backdrop-blur-md px-3 py-1.5 rounded-xl whitespace-nowrap border border-emerald-100/50 shrink-0 shadow-sm">
            {meal.calories} kcal
          </div>
        </div>
        
        {meal.time && (
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300 shadow-sm"></div>
            {meal.time}
          </div>
        )}
        
        <p className="text-[15px] text-slate-500 mb-6 leading-relaxed line-clamp-2 font-medium">{meal.description}</p>
        
        <div className="flex gap-6 mt-auto">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-widest">Protein</span>
            <span className="font-mono text-sm text-slate-900 font-bold">{meal.protein}g</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase font-bold text-blue-500 tracking-widest">Carbs</span>
            <span className="font-mono text-sm text-slate-900 font-bold">{meal.carbs}g</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase font-bold text-amber-500 tracking-widest">Fats</span>
            <span className="font-mono text-sm text-slate-900 font-bold">{meal.fats}g</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
