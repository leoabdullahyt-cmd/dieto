import { useState, useMemo } from 'react';
import { Activity } from 'lucide-react';
import { motion } from 'motion/react';
import type { BMIResult } from '../types';

export function BMICalculator() {
  const [weight, setWeight] = useState<string>('');
  const [heightFt, setHeightFt] = useState<string>('');
  const [heightIn, setHeightIn] = useState<string>('');

  const bmiResult = useMemo<BMIResult | null>(() => {
    const w = parseFloat(weight);
    const ft = parseFloat(heightFt) || 0;
    const inch = parseFloat(heightIn) || 0;
    const hInMeters = (ft * 12 + inch) * 0.0254;

    if (w > 0 && hInMeters > 0) {
      const score = w / (hInMeters * hInMeters);
      let category = '';
      if (score < 18.5) category = 'Underweight';
      else if (score < 24.9) category = 'Healthy range';
      else if (score < 29.9) category = 'Overweight';
      else category = 'Obese';
      
      return { score: Math.round(score * 10) / 10, category };
    }
    return null;
  }, [weight, heightFt, heightIn]);

  return (
    <div className="glass-panel p-8 md:p-12 w-full max-w-xl mx-auto shadow-[0_8px_40px_rgba(0,0,0,0.06)] relative overflow-hidden">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center shadow-md">
          <Activity className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">BMI Calculator</h2>
      </div>

      <div className="flex flex-col space-y-8">
        <div className="flex-1 flex flex-col justify-center min-h-[160px] bg-white/40 backdrop-blur-md rounded-3xl p-6 shadow-inner border border-white/60">
          {bmiResult ? (
             <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col gap-4 text-center"
            >
              <h3 className="text-7xl font-extrabold tracking-tighter text-slate-900 drop-shadow-sm">{bmiResult.score}</h3>
              <div className="flex flex-col gap-3 w-full max-w-[240px] mx-auto">
                <div className="h-2 w-full bg-slate-200/50 rounded-full overflow-hidden shadow-inner">
                  <div className={`h-full transition-all duration-1000 ease-out ${bmiResult.category === 'Healthy range' ? 'bg-emerald-500 w-[45%]' : bmiResult.category === 'Underweight' ? 'bg-blue-400 w-[25%]' : 'bg-amber-500 w-[75%]'}`}></div>
                </div>
                <p className={`text-sm font-bold tracking-widest uppercase ${bmiResult.category === 'Healthy range' ? 'text-emerald-600' : bmiResult.category === 'Underweight' ? 'text-blue-600' : 'text-amber-600'}`}>
                  {bmiResult.category}
                </p>
              </div>
            </motion.div>
          ) : (
            <div className="text-center opacity-40">
              <h3 className="text-6xl font-extrabold text-slate-400">--</h3>
              <p className="text-sm font-bold text-slate-500 mt-2 uppercase tracking-widest">Enter details</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="relative">
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">kg</span>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full pl-5 pr-10 py-4 bg-white/60 border border-white/40 shadow-inner rounded-[18px] focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all text-lg font-semibold placeholder-slate-400"
              placeholder="Weight"
            />
          </div>
          <div className="relative">
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">ft</span>
            <input
              type="number"
              value={heightFt}
              onChange={(e) => setHeightFt(e.target.value)}
              className="w-full pl-5 pr-10 py-4 bg-white/60 border border-white/40 shadow-inner rounded-[18px] focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all text-lg font-semibold placeholder-slate-400"
              placeholder="Height"
            />
          </div>
          <div className="relative">
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">in</span>
            <input
              type="number"
              value={heightIn}
              onChange={(e) => setHeightIn(e.target.value)}
              className="w-full pl-5 pr-10 py-4 bg-white/60 border border-white/40 shadow-inner rounded-[18px] focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all text-lg font-semibold placeholder-slate-400"
              placeholder="Inches"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
