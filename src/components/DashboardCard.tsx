import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface DashboardCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'white' | 'dark';
}

export function DashboardCard({ title, icon, children, className = '', variant = 'default' }: DashboardCardProps) {
  let bgClasses = 'bg-white/60 backdrop-blur-xl border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)]';
  if (variant === 'white') bgClasses = 'bg-white/80 backdrop-blur-2xl border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)]';
  if (variant === 'dark') bgClasses = 'bg-black/80 backdrop-blur-3xl text-white border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`${bgClasses} rounded-[32px] p-6 md:p-8 border flex flex-col relative overflow-hidden ${className}`}
    >
      <div className={`flex items-center space-x-2 mb-6 relative z-10`}>
        <h3 className={`text-xs font-bold uppercase tracking-widest ${variant === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>{title}</h3>
      </div>
      <div className="relative z-10 flex-1 flex flex-col">
        {children}
      </div>
    </motion.div>
  );
}
