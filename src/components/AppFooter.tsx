import React from 'react';
import { motion } from 'framer-motion';
import { appInfo, liensFooter } from '../data/mock';

const AppFooter: React.FC = () => {
  return (
    <footer className="relative mt-10 border-t border-white/10 bg-[#06101C]">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#40E0D0] to-transparent" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D]" />
              <span className="font-[Syne] text-lg font-bold text-white">{appInfo.name}</span>
            </div>
            <p className="text-sm text-white/55 leading-relaxed max-w-xs">
              Parcours guidé, notes chiffrées et insights IA — conçus pour le mobile, hébergés en Europe.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#40E0D0] mb-3">Légal</p>
            <ul className="space-y-2">
              {liensFooter.legal.map((l) => (
                <li key={l.label}>
                  <motion.a
                    href={l.href}
                    className="text-sm text-white/60 hover:text-white inline-flex items-center gap-2"
                    whileHover={{ x: 4, color: '#92FE9D' }}
                  >
                    <span className="h-1 w-1 rounded-full bg-[#00C9FF]" />
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#40E0D0] mb-3">Réseaux</p>
            <div className="flex flex-wrap gap-2">
              {liensFooter.social.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  className="px-4 py-2 rounded-full border border-white/15 text-sm text-white/70 bg-white/5"
                  whileHover={{
                    scale: 1.05,
                    borderColor: '#40E0D0',
                    color: '#fff',
                    backgroundColor: 'rgba(64,224,208,0.15)',
                  }}
                  whileTap={{ scale: 0.96 }}
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
            <p className="mt-6 text-xs text-white/40">
              Données chiffrées · Conformité RGPD · App Store & Google Play
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <p className="text-xs text-white/35">
            © 2027 {appInfo.name}. Tous droits réservés.
          </p>
          <p className="text-xs text-white/35">MVP mobile · iOS & Android</p>
        </div>
      </div>
    </footer>
  );
};

export default AppFooter;
