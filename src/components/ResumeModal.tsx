import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE } from './fx';
import { ResumeSheet } from './ResumeViewer';

export default function ResumeModal({ onClose }: { onClose: () => void }) {
  useScrollLock(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[140] flex flex-col bg-black/90 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Resume"
    >
      <div className="gutter flex min-h-16 shrink-0 flex-wrap items-center justify-between gap-2 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
        <p className="font-display text-2xl tracking-wide text-bone">The Full Story</p>
        <div className="flex flex-wrap items-center gap-2">
          <a href={profile.resumePdf} target="_blank" rel="noreferrer" className="glass rounded-md px-3 py-2 text-xs font-semibold text-bone">
            Open PDF ↗
          </a>
          <a href={profile.resumePdf} download className="rounded-md bg-bone px-3 py-2 text-xs font-bold text-ink">
            ⤓ Download
          </a>
          <button type="button" onClick={onClose} aria-label="Close resume" data-cursor="close" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-bone hover:bg-white/20">
            ✕
          </button>
        </div>
      </div>
      <motion.div
        data-lenis-prevent
        className="gutter min-h-0 flex-1 overflow-y-auto overscroll-contain pb-6"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="mx-auto max-w-4xl">
          <ResumeSheet />
        </div>
      </motion.div>
    </motion.div>
  );
}
