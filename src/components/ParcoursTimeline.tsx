import React from 'react';
import { motion } from 'framer-motion';
import { etapesParcours } from '../data/mock';

const ParcoursTimeline: React.FC = () => {
  return (
    <motion.section
      className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 sm:p-6"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      <div className="flex items-center justify-between mb-4 gap-3">
        <h3 className="font-[Syne] text-lg font-bold text-white">Votre parcours</h3>
        <span className="text-xs text-white/40">12 étapes guidées</span>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin snap-x">
        {etapesParcours.map((etape, i) => (
          <motion.div
            key={etape.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -4 }}
            className={`snap-start shrink-0 w-[88px] rounded-2xl border px-2.5 py-3 text-center ${
              etape.active
                ? 'border-[#40E0D0]/60 bg-gradient-to-b from-[#00C9FF]/25 to-transparent'
                : etape.done
                  ? 'border-white/15 bg-white/[0.06]'
                  : 'border-white/8 bg-white/[0.02] opacity-60'
            }`}
          >
            <div
              className={`mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                etape.active
                  ? 'bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] text-[#0A1628]'
                  : etape.done
                    ? 'bg-[#40E0D0]/25 text-[#92FE9D]'
                    : 'bg-white/10 text-white/40'
              }`}
            >
              {etape.done && !etape.active ? '✓' : etape.id}
            </div>
            <p className="text-[11px] text-white/70 leading-tight">{etape.label}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default ParcoursTimeline;
