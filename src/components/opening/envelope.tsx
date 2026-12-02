"use client";

import { AnimatePresence, motion } from "motion/react";
import { Heart } from "lucide-react";
import { site } from "@/content/site";

type EnvelopeProps = {
  opened: boolean;
  onOpen: () => void;
};

export function Envelope({ opened, onOpen }: EnvelopeProps) {
  return (
    <div
      className="relative mt-9 flex flex-col items-center sm:mt-12"
      style={{ perspective: "1400px" }}
    >
      <div
        aria-hidden="true"
        className="absolute -inset-x-20 -top-24 bottom-6 rounded-full bg-gold/20 blur-3xl"
      />

      <motion.button
        type="button"
        onClick={onOpen}
        aria-label={`Abrir la carta para ${site.recipient}`}
        aria-haspopup="dialog"
        className="group relative block w-[min(88vw,26rem)] cursor-pointer touch-manipulation select-none rounded-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
        whileHover={opened ? undefined : { y: -6 }}
        whileTap={opened ? undefined : { scale: 0.992 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
      >
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-2 z-0 block h-28 rounded-t-xl border border-gold/30 bg-[#faf3e8] px-4 pt-3 text-left shadow-[0_-10px_28px_-14px_rgba(56,43,43,0.5)] sm:inset-x-8"
          animate={{ y: opened ? -36 : 0, rotate: opened ? -1.5 : 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="font-script text-xl italic text-burgundy/70">
            {site.envelope.peek}
          </span>
        </motion.span>

        <div className="relative z-10 aspect-[1.5/1] w-full rounded-[16px] border border-gold/45 bg-gradient-to-br from-[#efe1cf] via-beige to-[#dcc6ab] shadow-paper">
          <div className="absolute inset-0 overflow-hidden rounded-[15px]">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.42),transparent_42%)]" />
            <div className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,0.2),transparent)]" />

            <svg
              viewBox="0 0 420 280"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full text-espresso/10"
            >
              <path
                d="M0 280 170 140h80L420 280"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M0 0 210 122 420 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.4"
              />
            </svg>

            <div className="absolute inset-x-0 bottom-5 flex flex-col items-center gap-1">
              <span className="text-[0.55rem] uppercase tracking-[0.34em] text-espresso/50">
                Una carta
              </span>
              <span className="font-script text-xl italic text-burgundy/85 sm:text-2xl">
                {site.envelope.label}
              </span>
            </div>
          </div>

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 origin-top"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateX: opened ? -172 : 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            <svg
              viewBox="0 0 420 168"
              className="block w-full drop-shadow-[0_10px_14px_rgba(56,43,43,0.16)]"
            >
              <defs>
                <linearGradient id="flap-surface" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f2e5d4" />
                  <stop offset="1" stopColor="#e1cdb3" />
                </linearGradient>
              </defs>
              <path
                d="M2 2h416L210 166Z"
                fill="url(#flap-surface)"
                stroke="#d5ae72"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          <div className="absolute left-1/2 top-[59%] z-30 -translate-x-1/2 -translate-y-1/2">
            <AnimatePresence>
              {!opened ? (
                <motion.span
                  key="wax-seal"
                  initial={false}
                  exit={{ scale: 0.35, opacity: 0, rotate: -28 }}
                  transition={{ duration: 0.35, ease: "easeIn" }}
                  className="block"
                >
                  <span className="seal-breathe flex h-16 w-16 items-center justify-center rounded-full bg-[radial-gradient(circle_at_32%_28%,#8a3a4c,#722f3e_55%,#5a2330)] shadow-seal">
                    <span className="absolute inset-[5px] rounded-full border border-gold/45" />
                    <span className="absolute inset-[9px] rounded-full border border-cream/15" />
                    <Heart
                      aria-hidden="true"
                      className="relative h-6 w-6 text-cream/90"
                      fill="currentColor"
                      strokeWidth={1}
                    />
                  </span>
                </motion.span>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </motion.button>

      <button
        type="button"
        onClick={onOpen}
        className="mt-5 flex min-h-11 max-w-[19rem] items-center justify-center gap-2 rounded-full px-4 py-2 text-center text-[0.6rem] uppercase leading-relaxed tracking-[0.24em] text-espresso/45 transition hover:text-burgundy/70 sm:mt-7 sm:max-w-none sm:text-[0.68rem] sm:tracking-[0.3em]"
      >
        <span className="h-1 w-1 rounded-full bg-gold" />
        {opened ? site.envelope.openedHint : site.envelope.hint}
        <span className="h-1 w-1 rounded-full bg-gold" />
      </button>
    </div>
  );
}
