import React from 'react';
import { motion } from 'framer-motion';
import { notesPrivees, images } from '../data/mock';

const NotesPreview: React.FC = () => {
  return (
    <motion.section
      className="rounded-[28px] border border-white/10 bg-white/[0.04] overflow-hidden"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative h-36 sm:h-44 overflow-hidden">
        <motion.img
          src={images.notes}
          alt="Carnet de notes privées"
          className="h-full w-full object-cover"
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/55 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#40E0D0] mb-1">
              Notes privées
            </p>
            <h3 className="font-[Syne] text-xl font-bold text-white">Chiffrement de bout en bout</h3>
          </div>
          <span className="rounded-full bg-[#0A1628]/70 border border-[#40E0D0]/40 px-3 py-1 text-[11px] text-[#92FE9D]">
            AES-256
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-2.5">
        {notesPrivees.map((note, i) => (
          <motion.article
            key={note.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{
              x: 4,
              backgroundColor: 'rgba(0,201,255,0.08)',
              borderColor: 'rgba(64,224,208,0.35)',
            }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 cursor-pointer"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-semibold text-white truncate">{note.titre}</h4>
                  {note.verrouille && (
                    <span className="shrink-0 h-4 w-4 rounded-md bg-[#40E0D0]/20 border border-[#40E0D0]/40 flex items-center justify-center">
                      <span className="h-1.5 w-1.5 rounded-sm bg-[#40E0D0]" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-white/50 truncate">{note.extrait}</p>
              </div>
              <span className="text-[11px] text-white/35 shrink-0">{note.date}</span>
            </div>
          </motion.article>
        ))}
        <motion.button
          type="button"
          className="w-full mt-1 rounded-2xl border border-dashed border-white/20 py-3 text-sm text-white/60 hover:text-white hover:border-[#40E0D0]/50"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          Ouvrir le coffre sécurisé
        </motion.button>
      </div>
    </motion.section>
  );
};

export default NotesPreview;
