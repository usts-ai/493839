import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import AppHeader from '../components/AppHeader';
import AppFooter from '../components/AppFooter';
import BottomNav from '../components/BottomNav';
import ProgressRing from '../components/ProgressRing';
import QuestionCard from '../components/QuestionCard';
import NotesPreview from '../components/NotesPreview';
import AiInsight from '../components/AiInsight';
import SubscriptionBanner from '../components/SubscriptionBanner';
import ParcoursTimeline from '../components/ParcoursTimeline';
import {
  appInfo,
  progression,
  statsVisuelles,
  images,
} from '../data/mock';

const sectionCopy: Record<string, { titre: string; sous: string }> = {
  accueil: {
    titre: `Bonjour, ${appInfo.user.prenom}`,
    sous: 'Reprenez votre parcours guidé — tout est synchronisé et chiffré.',
  },
  parcours: {
    titre: 'Parcours guidé',
    sous: 'Avancez étape par étape, à votre rythme.',
  },
  notes: {
    titre: 'Notes privées',
    sous: 'Vos pensées restent chiffrées, même hors ligne.',
  },
  compte: {
    titre: 'Votre compte',
    sous: 'Abonnement, RGPD et préférences de confidentialité.',
  },
};

const HomePage: React.FC = () => {
  const [active, setActive] = useState('accueil');
  const [boot, setBoot] = useState(true);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 320], [0, 90]);
  const heroOpacity = useTransform(scrollY, [0, 280], [1, 0.35]);
  const orbX = useTransform(scrollY, [0, 500], [0, 60]);

  useEffect(() => {
    const t = window.setTimeout(() => setBoot(false), 1600);
    return () => window.clearTimeout(t);
  }, []);

  const go = (id: string) => {
    setActive(id);
    const el = document.getElementById(`section-${id === 'accueil' ? 'hero' : id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#06101C] text-white overflow-x-hidden">
      <AnimatePresence>
        {boot && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06101C]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="h-16 w-16 rounded-[22px] bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] mb-5"
              animate={{ rotate: [0, 12, -8, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            <motion.p
              className="font-[Syne] text-2xl font-bold tracking-tight"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {appInfo.name}
            </motion.p>
            <motion.p
              className="mt-2 text-sm text-white/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Ouverture sécurisée…
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          style={{ x: orbX }}
          className="absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[#007BFF]/25 blur-[100px]"
        />
        <div className="absolute top-1/3 -left-20 h-64 w-64 rounded-full bg-[#40E0D0]/15 blur-[90px]" />
        <div className="absolute bottom-10 right-1/4 h-48 w-48 rounded-full bg-[#92FE9D]/10 blur-[80px]" />
      </div>

      <AppHeader active={active} onNavigate={go} />

      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-28 md:pb-10">
        <section id="section-hero" className="pt-6 sm:pt-10">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6 lg:gap-8 items-stretch">
            <motion.div
              style={{ y: heroY, opacity: heroOpacity }}
              className="relative overflow-hidden rounded-[32px] min-h-[340px] sm:min-h-[420px] border border-white/10"
            >
              <motion.img
                src={images.hero}
                alt="Application mobile Clarté"
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06101C] via-[#06101C]/55 to-[#007BFF]/20" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(64,224,208,0.25),transparent_55%)]" />

              <div className="relative h-full flex flex-col justify-end p-5 sm:p-8">
                <motion.span
                  className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#92FE9D] backdrop-blur"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#92FE9D]" />
                  MVP iOS & Android
                </motion.span>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                  >
                    <h1 className="font-[Syne] text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] text-white max-w-lg">
                      {sectionCopy[active].titre}
                    </h1>
                    <p className="mt-3 text-sm sm:text-base text-white/70 max-w-md leading-relaxed">
                      {sectionCopy[active].sous}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 flex flex-wrap gap-3">
                  <motion.button
                    type="button"
                    onClick={() => go('parcours')}
                    className="rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-5 py-3 text-sm font-bold text-[#0A1628]"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Continuer le parcours
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => go('notes')}
                    className="rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur"
                    whileHover={{ scale: 1.04, borderColor: '#40E0D0' }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Ouvrir mes notes
                  </motion.button>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="rounded-[32px] border border-white/10 bg-white/[0.04] p-5 sm:p-7 flex flex-col"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#40E0D0]">Tableau de bord</p>
                  <p className="text-sm text-white/50 mt-1">
                    Étape {progression.etapeActuelle}/{progression.etapesTotales}
                  </p>
                </div>
                <span className="rounded-full bg-[#92FE9D]/15 border border-[#92FE9D]/30 px-3 py-1 text-xs text-[#92FE9D]">
                  Sync OK
                </span>
              </div>

              <div className="flex justify-center mb-6">
                <ProgressRing value={progression.pourcentage} />
              </div>

              <div className="grid grid-cols-2 gap-2.5 mt-auto">
                {statsVisuelles.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + i * 0.07 }}
                    whileHover={{ y: -3, borderColor: s.accent }}
                    className="rounded-2xl border border-white/10 bg-[#06101C]/50 px-3.5 py-3"
                  >
                    <p className="text-[11px] text-white/40 mb-1">{s.label}</p>
                    <p className="font-[Syne] text-xl font-bold" style={{ color: s.accent }}>
                      {s.valeur}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mt-6 sm:mt-8">
          <ParcoursTimeline />
        </section>

        <section id="section-parcours" className="mt-6 sm:mt-8 scroll-mt-24">
          <QuestionCard />
        </section>

        <section
          id="section-notes"
          className="mt-6 sm:mt-8 grid md:grid-cols-2 gap-6 scroll-mt-24"
        >
          <NotesPreview />
          <div className="flex flex-col gap-6">
            <AiInsight />
            <motion.div
              className="relative overflow-hidden rounded-[28px] border border-white/10 min-h-[180px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={images.securite}
                alt="Sécurité et chiffrement"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#06101C] via-[#06101C]/80 to-transparent" />
              <div className="relative p-5 sm:p-6 flex flex-col justify-end h-full min-h-[180px]">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#40E0D0] mb-2">
                  Confiance
                </p>
                <h3 className="font-[Syne] text-xl font-bold text-white mb-1">
                  Hébergement Europe · RGPD
                </h3>
                <p className="text-sm text-white/55 max-w-xs">
                  Consentement, export et suppression de vos données en un geste.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="section-compte" className="mt-6 sm:mt-8 scroll-mt-24 space-y-6">
          <SubscriptionBanner />

          <motion.div
            className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 sm:p-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col sm:flex-row gap-5 sm:items-center">
              <div className="relative h-28 w-full sm:w-40 shrink-0 overflow-hidden rounded-2xl">
                <img
                  src={images.mobile}
                  alt="Smartphone"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-[Syne] text-xl font-bold text-white mb-2">
                  Paramètres & droits RGPD
                </h3>
                <p className="text-sm text-white/55 mb-4 max-w-lg">
                  Gérez votre compte, restaurez vos achats in-app, exportez ou effacez vos données. Biométrie optionnelle à l’ouverture.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Exporter', 'Supprimer', 'Confidentialité', 'Restaurer achats'].map((label) => (
                    <motion.button
                      key={label}
                      type="button"
                      className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70"
                      whileHover={{
                        scale: 1.05,
                        borderColor: '#40E0D0',
                        color: '#fff',
                      }}
                      whileTap={{ scale: 0.96 }}
                    >
                      {label}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <AppFooter />
      <BottomNav active={active} onNavigate={go} />
    </div>
  );
};

export default HomePage;
