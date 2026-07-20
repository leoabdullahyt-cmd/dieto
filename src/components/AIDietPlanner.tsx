import { useState } from 'react';
import { Sparkles, Loader2, ArrowRight, ArrowLeft } from 'lucide-react';
import type { UserProfile, DietPlan } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface AIDietPlannerProps {
  onPlanGenerated: (plan: DietPlan, profile: UserProfile) => void;
}

export function AIDietPlanner({ onPlanGenerated }: AIDietPlannerProps) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    age: '',
    weight: '',
    heightFeet: '',
    heightInches: '',
    gender: 'male',
    goal: 'maintain',
    activityLevel: 'moderate',
    dietaryPreference: 'any',
    targetCalories: '',
    allergies: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generatePlan = async () => {
    if (!profile.age || !profile.weight || !profile.heightFeet || profile.heightInches === '') {
      setError('Please fill out all required fields.');
      return;
    }
    
    setError('');
    setLoading(true);
    setStep(4); // AI Analysis step
    
    try {
      const response = await fetch('/api/recommend-diet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile }),
      });
      
      let data;
      try {
        const text = await response.text();
        try {
          data = JSON.parse(text);
        } catch (e) {
          throw new Error(response.ok ? 'Failed to parse response' : `Server error: ${response.status}`);
        }
        if (!response.ok) throw new Error(data?.error || 'Failed to generate plan');
      } catch (err: any) {
        throw err;
      }
      
      onPlanGenerated(data, profile);
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
      setStep(3); // Go back to last form step
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-8 px-4">
        <div className="flex gap-2">
          {[1, 2, 3].map(i => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-500 ${step >= i ? 'w-8 bg-slate-900' : 'w-4 bg-slate-200'}`}
            />
          ))}
        </div>
        <div className="text-sm font-medium text-slate-400">Step {step} of 3</div>
      </div>

      <div className="glass-panel p-8 md:p-12 relative overflow-hidden min-h-[500px] flex flex-col justify-center">
        
        {loading && (
          <div className="absolute inset-0 bg-white/40 backdrop-blur-xl z-50 flex flex-col items-center justify-center rounded-[32px]">
            <Loader2 className="w-12 h-12 animate-spin text-emerald-500 mb-6" />
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">Analyzing your profile</h3>
            <p className="text-slate-500 font-medium animate-pulse">Designing your 7-day plan...</p>
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-3">Let's get started.</h2>
                <p className="text-slate-500 text-lg">Tell us a bit about yourself.</p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">Age</label>
                  <input type="number" value={profile.age} onChange={e => setProfile({...profile, age: parseInt(e.target.value) || ''})} className="w-full px-5 py-4 bg-white/60 border border-white/40 shadow-inner rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all text-base text-slate-900 placeholder-slate-400 backdrop-blur-md" placeholder="Years" />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">Gender</label>
                  <select value={profile.gender} onChange={e => setProfile({...profile, gender: e.target.value as any})} className="w-full px-5 py-4 bg-white/60 border border-white/40 shadow-inner rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all text-base text-slate-900 appearance-none backdrop-blur-md">
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">Weight (kg)</label>
                  <input type="number" value={profile.weight} onChange={e => setProfile({...profile, weight: parseInt(e.target.value) || ''})} className="w-full px-5 py-4 bg-white/60 border border-white/40 shadow-inner rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all text-base text-slate-900 placeholder-slate-400 backdrop-blur-md" placeholder="kg" />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">Height</label>
                  <div className="flex gap-3">
                    <input type="number" value={profile.heightFeet} onChange={e => setProfile({...profile, heightFeet: parseInt(e.target.value) || ''})} className="w-full px-4 py-4 bg-white/60 border border-white/40 shadow-inner rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all text-base text-slate-900 placeholder-slate-400 backdrop-blur-md" placeholder="ft" />
                    <input type="number" value={profile.heightInches} onChange={e => setProfile({...profile, heightInches: parseInt(e.target.value) >= 0 ? parseInt(e.target.value) : ''})} className="w-full px-4 py-4 bg-white/60 border border-white/40 shadow-inner rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all text-base text-slate-900 placeholder-slate-400 backdrop-blur-md" placeholder="in" />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button onClick={nextStep} className="px-8 py-4 bg-[#1D1D1F] text-white rounded-[18px] font-semibold hover:bg-black transition-all flex items-center gap-2 shadow-[0_8px_16px_rgba(0,0,0,0.1)] active:scale-95">
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-3">What are your goals?</h2>
                <p className="text-slate-500 text-lg">Define your targets.</p>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">Primary Goal</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'loss', label: 'Weight Loss' },
                      { id: 'maintain', label: 'Maintain' },
                      { id: 'gain', label: 'Muscle Gain' }
                    ].map(g => (
                      <button
                        key={g.id}
                        onClick={() => setProfile({...profile, goal: g.id as any})}
                        className={`py-4 px-2 rounded-[18px] border text-sm font-medium transition-all ${profile.goal === g.id ? 'border-slate-900 bg-[#1D1D1F] text-white shadow-[0_8px_16px_rgba(0,0,0,0.1)]' : 'border-white/40 bg-white/60 text-slate-600 hover:bg-white/80'}`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">Target Calories (Optional)</label>
                  <input type="number" value={profile.targetCalories} onChange={e => setProfile({...profile, targetCalories: parseInt(e.target.value) || ''})} className="w-full px-5 py-4 bg-white/60 border border-white/40 shadow-inner rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all text-base text-slate-900 placeholder-slate-400 backdrop-blur-md" placeholder="Leave empty for AI calculation" />
                </div>
              </div>

              <div className="pt-4 flex justify-between items-center">
                <button onClick={prevStep} className="px-6 py-4 text-slate-500 font-medium hover:text-slate-900 transition-all flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button onClick={nextStep} className="px-8 py-4 bg-[#1D1D1F] text-white rounded-[18px] font-semibold hover:bg-black transition-all flex items-center gap-2 shadow-[0_8px_16px_rgba(0,0,0,0.1)] active:scale-95">
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl font-bold tracking-tight text-slate-900 mb-3">Your lifestyle.</h2>
                <p className="text-slate-500 text-lg">Help us tailor your plan.</p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">Activity Level</label>
                  <select value={profile.activityLevel} onChange={e => setProfile({...profile, activityLevel: e.target.value as any})} className="w-full px-5 py-4 bg-white/60 border border-white/40 shadow-inner rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all text-base text-slate-900 appearance-none backdrop-blur-md">
                    <option value="sedentary">Sedentary</option>
                    <option value="light">Light</option>
                    <option value="moderate">Moderate</option>
                    <option value="active">Active</option>
                    <option value="very_active">Very Active</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">Diet Preference</label>
                  <select value={profile.dietaryPreference} onChange={e => setProfile({...profile, dietaryPreference: e.target.value as any})} className="w-full px-5 py-4 bg-white/60 border border-white/40 shadow-inner rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all text-base text-slate-900 appearance-none backdrop-blur-md">
                    <option value="any">Balanced</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="keto">Keto</option>
                    <option value="paleo">Paleo</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">Allergies & Notes (Optional)</label>
                  <input type="text" value={profile.allergies} onChange={e => setProfile({...profile, allergies: e.target.value})} className="w-full px-5 py-4 bg-white/60 border border-white/40 shadow-inner rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-400 transition-all text-base text-slate-900 placeholder-slate-400 backdrop-blur-md" placeholder="e.g. Peanuts, Gluten-free" />
                </div>
              </div>
              
              {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

              <div className="pt-4 flex justify-between items-center">
                <button onClick={prevStep} className="px-6 py-4 text-slate-500 font-medium hover:text-slate-900 transition-all flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button onClick={generatePlan} className="px-8 py-4 bg-emerald-500 text-white rounded-[18px] font-semibold hover:bg-emerald-600 transition-all flex items-center gap-2 shadow-[0_8px_24px_rgba(16,185,129,0.3)] active:scale-95">
                  <Sparkles className="w-5 h-5" /> Generate Plan
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
