import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { appInfo, navItems } from '../data/mock';

type Props = {
  active: string;
  onNavigate: (id: string) => void;
};

const AppHeader: React.FC<Props> = ({ active, onNavigate }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0A1628]/80 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <motion.button
          type="button"
          onClick={() => onNavigate('accueil')}
          className="flex items-center gap-2.5 group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] shadow-[0_0_24px_rgba(0,201,255,0.35)]">
            <span className="h-3 w-3 rounded-full bg-[#0A1628]" />
          </span>
          <span className="font-[Syne] text-lg sm:text-xl font-bold tracking-tight text-white">
            {appInfo.name}
          </span>
        </motion.button>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active === item.id ? 'text-white' : 'text-white/60 hover:text-white'
              }`}
              whileHover={{ y: -1 }}
            >
              {active === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </motion.button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.div
            className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5"
            whileHover={{ borderColor: 'rgba(64,224,208,0.5)' }}
          >
            <span className="h-2 w-2 rounded-full bg-[#92FE9D] animate-pulse" />
            <span className="text-xs text-white/80">{appInfo.user.plan}</span>
          </motion.div>
          <motion.button
            type="button"
            onClick={() => onNavigate('compte')}
            className="h-9 w-9 rounded-full bg-gradient-to-br from-[#007BFF] to-[#40E0D0] text-xs font-bold text-white flex items-center justify-center"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Compte"
          >
            {appInfo.user.initiales}
          </motion.button>
          <button
            type="button"
            className="md:hidden h-9 w-9 rounded-xl border border-white/15 bg-white/5 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <span className={`block h-0.5 w-4 bg-white transition-transform ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
            <span className={`block h-0.5 w-4 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-4 bg-white transition-transform ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#0A1628]/95"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => {
                    onNavigate(item.id);
                    setOpen(false);
                  }}
                  className={`text-left px-4 py-3 rounded-2xl text-sm font-medium ${
                    active === item.id
                      ? 'bg-gradient-to-r from-[#00C9FF]/20 to-[#92FE9D]/10 text-white'
                      : 'text-white/70'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default AppHeader;
