import React from 'react';
import { motion } from 'framer-motion';
import { insightIA, images } from '../data/mock';

const AiInsight: React.FC = () => {
  return (
    <motion.section
      className="relative overflow-hidden rounded-[28px] border border-white/10"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65 }}
    >
      <div className="absolute inset-0">
        <img
          src={images.ia}
          alt="Intelligence artificielle"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A1628]/95 via-[#0A1628]/85 to-[#007BFF]/40" />
      </div>

      <div className="relative p-5 sm:p-7">
        <div className="flex items-center gap-2 mb-4">
          <motion.span
            className="h-2.5 w-2.5 rounded-full bg-[#92FE9D]"
            animate={{ scale: [1, 1.35, 1], opacity: [1, 0.6, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#40E0D0]">
            {insightIA.titre}
          </span>
        </div>

        <h3 className="font-[Syne] text-lg sm:text-xl font-bold text-white mb-3 leading-snug">
          {insightIA.texte}
        </h3>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[140px]">
            <div className="flex justify-between text-[11px] text-white/50 mb-1.5">
              <span>Pertinence</span>
              <span>{insightIA.confiance}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]"
                initial={{ width: 0 }}
                whileInView={{ width: `${insightIA.confiance}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </div>
          </div>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-white/55">
            {insightIA.modele}
          </span>
        </div>
      </div>
    </motion.section>
  );
};

export default AiInsight;
