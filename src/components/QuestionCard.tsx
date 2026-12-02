import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { questionDuJour } from '../data/mock';

const QuestionCard: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <motion.section
      className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-5 sm:p-7"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#00C9FF]/15 blur-3xl" />
      <div className="absolute -left-8 bottom-0 h-32 w-32 rounded-full bg-[#92FE9D]/10 blur-3xl" />

      <div className="relative">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="rounded-full bg-[#007BFF]/25 border border-[#00C9FF]/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#40E0D0]">
            {questionDuJour.categorie}
          </span>
          <span className="text-xs text-white/40">Étape 7 · chiffrée</span>
        </div>

        <h2 className="font-[Syne] text-xl sm:text-2xl md:text-[1.7rem] font-bold text-white leading-snug mb-2">
          {questionDuJour.titre}
        </h2>
        <p className="text-sm text-white/55 mb-6 max-w-xl leading-relaxed">
          {questionDuJour.description}
        </p>

        <div className="grid gap-2.5">
          {questionDuJour.options.map((opt, i) => {
            const isActive = selected === opt.id;
            return (
              <motion.button
                key={opt.id}
                type="button"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * i }}
                whileHover={{ scale: 1.01, x: 4 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => {
                  setSelected(opt.id);
                  setConfirmed(false);
                }}
                className={`group relative text-left rounded-2xl border px-4 py-3.5 transition-colors ${
                  isActive
                    ? 'border-[#40E0D0]/60 bg-gradient-to-r from-[#00C9FF]/20 to-[#92FE9D]/10'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                      isActive
                        ? 'bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] text-[#0A1628]'
                        : 'bg-white/10 text-white/70'
                    }`}
                  >
                    {opt.id.toUpperCase()}
                  </span>
                  <span className={`text-sm sm:text-[15px] ${isActive ? 'text-white' : 'text-white/75'}`}>
                    {opt.label}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col sm:flex-row gap-3 sm:items-center">
          <motion.button
            type="button"
            disabled={!selected}
            onClick={() => selected && setConfirmed(true)}
            className={`rounded-full px-6 py-3 text-sm font-semibold transition-all ${
              selected
                ? 'bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-[#0A1628] shadow-[0_8px_30px_rgba(0,201,255,0.35)]'
                : 'bg-white/10 text-white/35 cursor-not-allowed'
            }`}
            whileHover={selected ? { scale: 1.03 } : undefined}
            whileTap={selected ? { scale: 0.97 } : undefined}
          >
            Valider ma réponse
          </motion.button>
          <AnimatePresence>
            {confirmed && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm text-[#92FE9D]"
              >
                Réponse enregistrée · progression synchronisée
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
};

export default QuestionCard;
