import { Droplets, Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface WaterIntakeProps {
  intake: number;
  goal: number;
  onChange: (value: number) => void;
}

export function WaterIntake({ intake, goal, onChange }: WaterIntakeProps) {
  return (
    <div className="glass-panel p-8 md:p-12 w-full max-w-xl mx-auto shadow-[0_8px_40px_rgba(0,0,0,0.06)] relative overflow-hidden">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center shadow-md">
          <Droplets className="w-5 h-5 text-blue-400" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Hydration Tracker</h2>
      </div>

      <div className="flex flex-col space-y-8">
        <div className="flex-1 flex flex-col justify-center min-h-[160px] bg-white/40 backdrop-blur-md rounded-3xl p-6 shadow-inner border border-white/60 text-center">
           <h3 className="text-7xl font-extrabold tracking-tighter text-slate-900 drop-shadow-sm">{intake} <span className="text-3xl font-bold text-slate-400">L</span></h3>
           <p className="text-sm font-bold tracking-widest uppercase text-blue-600 mt-2 drop-shadow-sm">Daily Goal: {goal}L</p>
        </div>
        
        <div className="flex gap-2 items-end h-32 my-2 p-4 bg-white/30 backdrop-blur-sm rounded-3xl shadow-inner border border-white/50">
           {Array.from({ length: goal }).map((_, i) => (
             <motion.div
               key={i}
               initial={false}
               animate={{ height: i < intake ? '100%' : '20%', opacity: i < intake ? 1 : 0.4 }}
               className={`flex-1 rounded-[12px] w-full ${i < intake ? 'bg-gradient-to-t from-blue-500 to-cyan-400 shadow-[0_4px_12px_rgba(59,130,246,0.3)]' : 'bg-slate-300 shadow-inner'}`}
             />
           ))}
        </div>

        <div className="flex items-center gap-4 mt-auto">
          <button
            onClick={() => onChange(Math.max(0, intake - 1))}
            className="flex-1 py-5 rounded-[18px] bg-white/60 text-slate-700 border border-white/50 hover:bg-white/80 transition-all active:scale-95 flex items-center justify-center shadow-sm"
          >
            <Minus className="w-6 h-6" />
          </button>
          
          <button
            onClick={() => onChange(intake + 1)}
            className="flex-1 py-5 rounded-[18px] bg-blue-500 text-white hover:bg-blue-600 transition-all active:scale-95 flex items-center justify-center shadow-[0_8px_16px_rgba(59,130,246,0.3)]"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
