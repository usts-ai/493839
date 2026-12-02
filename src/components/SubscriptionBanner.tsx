import React from 'react';
import { motion } from 'framer-motion';
import { appInfo } from '../data/mock';

const SubscriptionBanner: React.FC = () => {
  return (
    <motion.section
      className="relative overflow-hidden rounded-[28px] border border-[#40E0D0]/25 bg-gradient-to-r from-[#007BFF]/30 via-[#0A1628] to-[#40E0D0]/20 p-5 sm:p-7"
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      whileHover={{ borderColor: 'rgba(146,254,157,0.45)' }}
    >
      <motion.div
        className="pointer-events-none absolute -right-6 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-[#00C9FF]/20 blur-3xl"
        animate={{ x: [0, 12, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />

      <div className="relative flex flex-col sm:flex-row sm:items-center gap-5 justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#92FE9D] mb-2">
            Abonnement Premium
          </p>
          <h3 className="font-[Syne] text-xl sm:text-2xl font-bold text-white mb-2">
            {appInfo.user.joursRestants} jours d’essai restants
          </h3>
          <p className="text-sm text-white/55 max-w-md">
            Débloquez les insights IA illimités, la sync multi-appareils et la restauration d’achats App Store & Google Play.
          </p>
        </div>
        <motion.button
          type="button"
          className="shrink-0 rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-6 py-3.5 text-sm font-bold text-[#0A1628] shadow-[0_10px_40px_rgba(0,201,255,0.35)]"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          Passer à Premium
        </motion.button>
      </div>
    </motion.section>
  );
};

export default SubscriptionBanner;
