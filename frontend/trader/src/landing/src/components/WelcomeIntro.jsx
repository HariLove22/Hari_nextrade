import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from "motion/react";
import { BRAND } from "@/lib/forexData";

const EXPO = [0.76, 0, 0.24, 1];

/**
 * WelcomeIntro — premium brand splash on page load. On exit the screen splits
 * open like doors (top half up, bottom half down) to reveal the site.
 * Mounted once in the Layout, so it runs on full loads (not on SPA nav).
 */
export function WelcomeIntro() {
  const [done, setDone] = useState(false);
  const count = useMotionValue(0);
  const pct = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const controls = animate(count, 100, { duration: 3.5, ease: [0.22, 1, 0.36, 1] });
    const t = setTimeout(() => setDone(true), 3900);
    return () => {
      controls.stop();
      clearTimeout(t);
    };
  }, [count]);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div key="intro" className="fixed inset-0 z-[9999] overflow-hidden">
          {/* Split doors — open apart on exit */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[#070A14]"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: EXPO, delay: 0.15 }}
          >
            <img src="/hero-space.webp" alt="" aria-hidden className="absolute top-0 left-0 w-full h-screen object-cover opacity-45" />
            <div className="absolute inset-0 bg-[#070A14]/50" />
          </motion.div>
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[#070A14]"
            exit={{ y: "100%" }}
            transition={{ duration: 0.9, ease: EXPO, delay: 0.15 }}
          >
            <img src="/hero-space.webp" alt="" aria-hidden className="absolute bottom-0 left-0 w-full h-screen object-cover opacity-45" />
            <div className="absolute inset-0 bg-[#070A14]/50" />
          </motion.div>
          {/* Glowing seam that flashes as the doors part */}
          <motion.div
            aria-hidden
            className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-brand-gradient"
            initial={{ opacity: 0, scaleX: 0.2 }}
            exit={{ opacity: [0, 1, 0], scaleX: 1 }}
            transition={{ duration: 0.5, ease: EXPO }}
          />

          {/* Content layer — fades/zooms out just before the doors open */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center"
            exit={{ opacity: 0, scale: 1.08, filter: "blur(6px)" }}
            transition={{ duration: 0.4, ease: "easeIn" }}
          >
            {/* Drifting gradient blobs */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute w-[560px] h-[560px] rounded-full blur-[130px] bg-[radial-gradient(closest-side,rgba(124,58,237,0.55),transparent_70%)]"
              style={{ top: "12%", left: "18%" }}
              animate={{ x: [0, 70, -30, 0], y: [0, -40, 30, 0], opacity: [0.55, 0.9, 0.55] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute w-[520px] h-[520px] rounded-full blur-[130px] bg-[radial-gradient(closest-side,rgba(37,99,235,0.5),transparent_70%)]"
              style={{ bottom: "10%", right: "16%" }}
              animate={{ x: [0, -60, 40, 0], y: [0, 30, -30, 0], opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute w-[380px] h-[380px] rounded-full blur-[120px] bg-[radial-gradient(closest-side,rgba(236,72,153,0.4),transparent_72%)]"
              style={{ top: "40%", left: "48%" }}
              animate={{ x: [0, 40, -40, 0], y: [0, -30, 20, 0], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Logo mark */}
            <motion.img
              src="/nextrade-mark.svg"
              alt=""
              aria-hidden
              className="relative w-16 h-16 mb-5 drop-shadow-[0_0_32px_rgba(124,58,237,0.6)]"
              initial={{ scale: 0, rotate: -120, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.05 }}
            />

            {/* Bouncy, zooming, shimmering gradient wordmark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.2, y: 60 }}
              animate={{
                opacity: 1,
                scale: [0.2, 1.25, 0.85, 1.12, 0.93, 1.05, 1],
                y: [60, 0, -26, 0, -12, 0, 0],
                rotate: [-6, 3, -2, 1, 0, 0, 0],
              }}
              transition={{
                duration: 1.7,
                ease: "easeInOut",
                times: [0, 0.24, 0.42, 0.58, 0.72, 0.86, 1],
                opacity: { duration: 0.4 },
              }}
            >
              {/* Continuous zoom in / zoom out after the bounce settles */}
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 1.8 }}
              >
                <motion.h1
                  className="relative font-display uppercase font-bold text-[clamp(58px,12vw,152px)] leading-none tracking-tight bg-clip-text text-transparent drop-shadow-[0_8px_44px_rgba(124,58,237,0.5)]"
                  style={{
                    backgroundImage:
                      "linear-gradient(110deg,#2563EB,#7C3AED,#EC4899,#F59E0B,#EC4899,#7C3AED,#2563EB)",
                    backgroundSize: "220% 100%",
                    WebkitBackgroundClip: "text",
                  }}
                  animate={{ backgroundPosition: ["0% 50%", "220% 50%"] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
                >
                  {BRAND.name}
                </motion.h1>
              </motion.div>
            </motion.div>

            {/* Tagline with flanking gradient rules */}
            <motion.div
              className="relative mt-5 flex items-center gap-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span aria-hidden className="h-px w-10 bg-gradient-to-r from-transparent to-white/50" />
              <p className="text-white/75 text-xs md:text-sm uppercase tracking-[0.42em]">
                {BRAND.tagline}
              </p>
              <span aria-hidden className="h-px w-10 bg-gradient-to-l from-transparent to-white/50" />
            </motion.div>

            {/* Progress + counter */}
            <motion.div
              className="relative mt-10 flex items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-brand-gradient"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="font-body text-xs tabular-nums text-white/60 w-10 text-right">
                <motion.span>{pct}</motion.span>%
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default WelcomeIntro;
