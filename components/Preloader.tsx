'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const PRELOADER_VIDEO_SRC = '/videos/composicao-2-2-optimized.mp4';
const PRELOADER_MOBILE_VIDEO_SRC = '/videos/composicao-2-2-mobile.mp4';
const EXIT_ANIMATION_MS = 0;
const MIN_PRELOADER_MS = 3_000;
const MAX_PRELOADER_MS = 3_000;

type Phase = 'playing' | 'exiting' | 'hidden';

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>('playing');
  const previousHtmlOverflowRef = useRef<string | null>(null);
  const previousBodyOverflowRef = useRef<string | null>(null);

  const hideScroll = phase !== 'hidden';

  const beginExit = useCallback(() => {
    setPhase((currentPhase) => (currentPhase === 'hidden' ? currentPhase : 'exiting'));
  }, []);

  useEffect(() => {
    if (!hideScroll) {
      document.documentElement.style.overflow = previousHtmlOverflowRef.current ?? '';
      document.body.style.overflow = previousBodyOverflowRef.current ?? '';
      return;
    }

    if (previousHtmlOverflowRef.current === null) {
      previousHtmlOverflowRef.current = document.documentElement.style.overflow;
    }

    if (previousBodyOverflowRef.current === null) {
      previousBodyOverflowRef.current = document.body.style.overflow;
    }

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflowRef.current ?? '';
      document.body.style.overflow = previousBodyOverflowRef.current ?? '';
    };
  }, [hideScroll, phase]);

  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = previousHtmlOverflowRef.current ?? '';
      document.body.style.overflow = previousBodyOverflowRef.current ?? '';
    };
  }, []);

  useEffect(() => {
    const startedAt = performance.now();
    let exitTimeout: number | undefined;

    const exitAfterMinimum = () => {
      const elapsed = performance.now() - startedAt;
      exitTimeout = window.setTimeout(beginExit, Math.max(MIN_PRELOADER_MS - elapsed, 0));
    };

    if (document.readyState === 'complete') {
      exitAfterMinimum();
    } else {
      window.addEventListener('load', exitAfterMinimum, { once: true });
    }

    const fallbackTimeout = window.setTimeout(beginExit, MAX_PRELOADER_MS);

    return () => {
      window.removeEventListener('load', exitAfterMinimum);
      if (exitTimeout !== undefined) {
        window.clearTimeout(exitTimeout);
      }
      window.clearTimeout(fallbackTimeout);
    };
  }, [beginExit]);

  return (
    <AnimatePresence>
      {phase !== 'hidden' ? (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'exiting' ? 0 : 1 }}
          transition={{ duration: EXIT_ANIMATION_MS / 1000, ease: 'easeInOut' }}
          onAnimationComplete={() => {
            if (phase === 'exiting') {
              document.documentElement.dataset.preloaderDone = 'true';
              window.dispatchEvent(new Event('bossledger:preloader-finished'));
              setPhase('hidden');
            }
          }}
          className="fixed inset-0 z-[9999] overflow-hidden bg-[#111111]"
          aria-hidden="true"
        >
          <video
            className="absolute inset-0 h-full w-full scale-[1.65] object-contain object-center sm:scale-100 sm:object-cover"
            muted
            playsInline
            preload="metadata"
            autoPlay
          >
            <source media="(max-width: 767px)" src={PRELOADER_MOBILE_VIDEO_SRC} type="video/mp4" />
            <source src={PRELOADER_VIDEO_SRC} type="video/mp4" />
          </video>

        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
