import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Play } from "lucide-react";
import { LiveTickerBar } from "@/components/LiveTickerBar";
import { Button } from "@/components/ui/button";
import { HERO_SLIDES, BRAND } from "@/lib/forexData";

const SLIDE_DURATION = 6000;

// Fixed star field for the twinkle layer (percent positions over the space area).
const STARS = [
  { top: "12%", left: "18%", size: 2, dur: 3.2, delay: 0.0 },
  { top: "20%", left: "42%", size: 3, dur: 4.1, delay: 0.6 },
  { top: "15%", left: "68%", size: 2, dur: 3.6, delay: 1.2 },
  { top: "28%", left: "82%", size: 2, dur: 4.5, delay: 0.3 },
  { top: "33%", left: "10%", size: 3, dur: 3.9, delay: 0.9 },
  { top: "25%", left: "55%", size: 2, dur: 5.0, delay: 1.5 },
  { top: "40%", left: "30%", size: 2, dur: 4.2, delay: 0.4 },
  { top: "10%", left: "88%", size: 2, dur: 3.4, delay: 1.1 },
  { top: "45%", left: "73%", size: 3, dur: 4.8, delay: 0.2 },
  { top: "18%", left: "5%",  size: 2, dur: 3.7, delay: 1.8 },
  { top: "37%", left: "92%", size: 2, dur: 4.3, delay: 0.7 },
  { top: "48%", left: "48%", size: 2, dur: 5.2, delay: 1.3 },
  { top: "8%",  left: "35%", size: 2, dur: 3.1, delay: 0.5 },
  { top: "30%", left: "62%", size: 3, dur: 4.6, delay: 1.6 },
];

export function Hero({ scrollRef }) {
  const [index, setIndex] = useState(0);
  const slide = HERO_SLIDES[index];

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={scrollRef} className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* ── Foreground content ── */}
      <div className="relative z-30 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          {/* Live badge */}
          <motion.div
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-4 py-1.5 text-xs font-medium text-white/85 shadow-[0_0_24px_rgba(124,58,237,0.25)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-gradient opacity-70 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-gradient" />
            </span>
            Welcome to {BRAND.name}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10, filter: "blur(8px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <h1 className="font-display uppercase text-[clamp(46px,8vw,112px)] leading-[0.92] tracking-[-0.02em] max-w-[15ch] font-light drop-shadow-[0_6px_40px_rgba(124,58,237,0.35)]">
                {slide.heading.split(" ").map((word, wi) => (
                  <motion.span
                    key={`${index}-${wi}`}
                    className="inline-block text-brand-gradient will-change-[filter,transform,opacity] mr-[0.28em] last:mr-0"
                    initial={{ filter: "blur(14px)", opacity: 0, y: 28 }}
                    animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                      delay: wi * 0.08,
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                key={`sub-${index}`}
                initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.15 + slide.heading.split(" ").length * 0.08,
                }}
                className="mt-6 font-body text-base md:text-lg text-white/70 max-w-xl leading-relaxed"
              >
                {slide.sub}
              </motion.p>

              <motion.div
                key={`cta-${index}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.4 + slide.heading.split(" ").length * 0.08,
                }}
                className="mt-9 flex flex-wrap items-center justify-center gap-3"
              >
                <Button variant="hero" asChild>
                  <a href={slide.ctaPrimary.href}>
                    {slide.ctaPrimary.label}
                    <ArrowUpRight className="ml-1 size-4" />
                  </a>
                </Button>
                <Button variant="heroGlass" asChild>
                  <a href={slide.ctaSecondary.href} target="_blank" rel="noopener noreferrer">
                    <Play className="mr-1.5 size-4" />
                    {slide.ctaSecondary.label}
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Slide dots */}
          <div className="mt-10 flex items-center gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-brand-gradient" : "w-3 bg-white/25 hover:bg-white/45"
                }`}
              />
            ))}
          </div>

          {/* Trust line */}
          <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-white/40">
            {BRAND.regulated}
          </p>
        </div>

        <p className="sr-only">
          {BRAND.name} — {BRAND.tagline}.
        </p>
      </div>

      {/* ── Live market ticker ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.7 }}
        className="absolute bottom-0 inset-x-0 z-30"
      >
        <LiveTickerBar />
      </motion.div>

      {/* ── Background: space image + brand aura + legibility scrims ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1 }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <motion.img
          src="/hero-space.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-bottom will-change-transform"
          initial={{ scale: 1.12 }}
          animate={{ scale: [1.12, 1.22, 1.12], x: [0, -20, 0], y: [0, 12, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Light base tint + a top fade that hides the aurora streaks near the
            navbar, plus a bottom fade so the ticker reads cleanly. Kept light so
            the earth image stays clearly visible. */}
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute top-0 inset-x-0 h-[42vh] bg-gradient-to-b from-black via-black/45 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-[36vh] bg-gradient-to-t from-black/75 to-transparent" />

        {/* ── Ambient lighting spread across the whole hero ── */}
        {/* Central breathing aura behind the headline */}
        <motion.div
          aria-hidden
          className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 w-[min(1300px,96vw)] h-[700px] rounded-full blur-[90px] bg-[radial-gradient(closest-side,rgba(124,58,237,0.45),rgba(37,99,235,0.18)_55%,transparent_80%)]"
          animate={{ opacity: [0.55, 0.85, 0.55], scale: [1, 1.06, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Cool glow — top left */}
        <div className="absolute -top-24 -left-24 w-[620px] h-[620px] rounded-full blur-[120px] opacity-50 bg-[radial-gradient(closest-side,rgba(37,99,235,0.38),transparent_70%)]" />
        {/* Violet glow — top right */}
        <div className="absolute -top-32 -right-20 w-[560px] h-[560px] rounded-full blur-[120px] opacity-45 bg-[radial-gradient(closest-side,rgba(124,58,237,0.34),transparent_70%)]" />
        {/* Warm glow rising from the earth — bottom */}
        <motion.div
          aria-hidden
          className="absolute bottom-[-12%] left-1/2 -translate-x-1/2 w-[min(1500px,100vw)] h-[560px] rounded-full blur-[100px] bg-[radial-gradient(closest-side,rgba(236,72,153,0.28),rgba(245,158,11,0.12)_60%,transparent_82%)]"
          animate={{ opacity: [0.4, 0.68, 0.4] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Twinkling stars */}
        {STARS.map((s, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute rounded-full bg-white"
            style={{
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              boxShadow: "0 0 6px 1px rgba(255,255,255,0.55)",
            }}
            animate={{ opacity: [0.15, 0.9, 0.15], scale: [0.8, 1.3, 0.8] }}
            transition={{ duration: s.dur, repeat: Infinity, ease: "easeInOut", delay: s.delay }}
          />
        ))}

        {/* Shooting star */}
        <motion.span
          aria-hidden
          className="absolute h-px w-[150px] bg-gradient-to-r from-transparent via-white to-transparent"
          style={{ top: "14%", left: "62%", rotate: "20deg" }}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{ opacity: [0, 0, 0.9, 0], x: [120, -380], y: [-60, 150] }}
          transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 6.5, ease: "easeIn" }}
        />

        {/* Soft center vignette for text contrast (light, so the image shows) */}
        <div className="absolute inset-0 bg-[radial-gradient(65%_60%_at_50%_44%,transparent_0%,rgba(0,0,0,0.32)_100%)]" />
      </motion.div>
    </section>
  );
}
