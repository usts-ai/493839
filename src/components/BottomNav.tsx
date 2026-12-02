import React from 'react';
import { motion } from 'framer-motion';
import { navItems } from '../data/mock';

type Props = {
  active: string;
  onNavigate: (id: string) => void;
};

const icons: Record<string, React.ReactNode> = {
  accueil: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  ),
  parcours: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="18" cy="12" r="2.2" />
      <circle cx="8" cy="18" r="2.2" />
      <path d="M8 6.5h6a4 4 0 0 1 4 4v0M10 17.5h4a4 4 0 0 0 4-4v0" />
    </svg>
  ),
  notes: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M7 3.5h8l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
      <path d="M15 3.5V8h4M9 12h6M9 16h4" />
    </svg>
  ),
  compte: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="9" r="3.2" />
      <path d="M5.5 19.5c1.6-3 4-4.5 6.5-4.5s4.9 1.5 6.5 4.5" />
    </svg>
  ),
};

const BottomNav: React.FC<Props> = ({ active, onNavigate }) => {
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 md:hidden px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-md rounded-[24px] border border-white/15 bg-[#0A1628]/90 backdrop-blur-xl shadow-[0_-8px_40px_rgba(0,0,0,0.45)]">
        <div className="grid grid-cols-4 gap-1 p-1.5">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="relative flex flex-col items-center gap-1 rounded-2xl py-2.5"
                whileTap={{ scale: 0.94 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="bottom-pill"
                    className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#00C9FF]/20 to-transparent border border-white/10"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  />
                )}
                <span className={`relative z-10 ${isActive ? 'text-[#92FE9D]' : 'text-white/45'}`}>
                  {icons[item.id]}
                </span>
                <span className={`relative z-10 text-[10px] font-medium ${isActive ? 'text-white' : 'text-white/40'}`}>
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;
