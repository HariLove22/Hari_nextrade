import { motion } from "motion/react";
import { BlurText } from "@/components/BlurText";
import { WaveSeparator } from "@/components/ui/WaveSeparator";

export function PageHeader({ badge, headline, sub }) {
  return (
    <section className="relative -mt-24 overflow-hidden bg-[#0a0e1a] text-white pt-40 md:pt-48 pb-16 md:pb-24">
      {/* Ambient brand glows — brighter and positioned inside the header */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-16 left-[8%] w-[680px] h-[680px] rounded-full blur-[130px] bg-[radial-gradient(closest-side,rgba(124,58,237,0.5),transparent_72%)]"
        animate={{ opacity: [0.6, 0.95, 0.6], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 right-[2%] w-[560px] h-[560px] rounded-full blur-[130px] opacity-80 bg-[radial-gradient(closest-side,rgba(37,99,235,0.4),transparent_72%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[35%] left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full blur-[120px] opacity-60 bg-[radial-gradient(closest-side,rgba(236,72,153,0.22),transparent_75%)]"
      />

      <div
        className="relative max-w-[var(--max)] mx-auto flex flex-col items-start gap-6"
        style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
      >
        <motion.span
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-4 py-1.5 text-xs font-medium text-white/85 shadow-[0_0_24px_rgba(124,58,237,0.25)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-brand-gradient opacity-70 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-gradient" />
          </span>
          {badge}
        </motion.span>

        <BlurText
          text={headline}
          as="h1"
          className="font-display uppercase text-5xl md:text-7xl lg:text-[88px] leading-[0.9] tracking-[-0.02em] max-w-[20ch] text-white drop-shadow-[0_6px_40px_rgba(124,58,237,0.3)]"
        />

        <motion.div
          aria-hidden
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="h-1 w-24 rounded-full bg-brand-gradient origin-left"
        />

        {sub && (
          <motion.p
            initial={{ filter: "blur(10px)", opacity: 0, y: 16 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-white/70 max-w-2xl text-base md:text-lg leading-relaxed"
          >
            {sub}
          </motion.p>
        )}
      </div>

      {/* Wave transition into the light content below */}
      <WaveSeparator className="mt-14 md:mt-20" />
    </section>
  );
}

export function SectionHeader({ badge, headline, sub, align = "start" }) {
  const center = align === "center";
  return (
    <div
      className={`flex flex-col gap-5 mb-14 md:mb-20 ${
        center ? "items-center text-center" : "items-start"
      }`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-semibold text-foreground/80 shadow-sm">
        <span className="h-2 w-2 rounded-full bg-brand-gradient" />
        {badge}
      </span>
      <BlurText
        text={headline}
        as="h2"
        className="font-display uppercase text-4xl md:text-6xl leading-[0.9] tracking-tight max-w-[20ch]"
      />
      <div
        aria-hidden
        className={`h-1 w-16 rounded-full bg-brand-gradient ${center ? "mx-auto" : ""}`}
      />
      {sub && (
        <motion.p
          initial={{ filter: "blur(10px)", opacity: 0, y: 12 }}
          whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-body text-foreground/65 max-w-xl text-base"
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}

export function PageContainer({ children, className = "" }) {
  return (
    <div
      className={`max-w-[var(--max)] mx-auto ${className}`}
      style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
    >
      {children}
    </div>
  );
}
