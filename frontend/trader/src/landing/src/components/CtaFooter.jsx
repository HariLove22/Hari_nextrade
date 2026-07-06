import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  MessageCircle,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlurText } from "@/components/BlurText";
import {
  CTA,
  COPYRIGHT,
  RISK_DISCLAIMER,
  FOOTER_ABOUT,
  FOOTER_COLUMNS,
  FOOTER_ASSISTANCE,
  FOOTER_ESTABLISHED,
  EXTERNAL,
  BRAND,
} from "@/lib/forexData";

const CTA_BG_VIDEO =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4";

// Placeholder social links — replace href values with real profile URLs.
const SOCIALS = [
  { label: "X (Twitter)", href: "#", Icon: Twitter },
  { label: "Instagram", href: "#", Icon: Instagram },
  { label: "LinkedIn", href: "#", Icon: Linkedin },
  { label: "YouTube", href: "#", Icon: Youtube },
  { label: "Telegram", href: "#", Icon: Send },
];

function isExternal(href) {
  return typeof href === "string" && /^https?:\/\//.test(href);
}

function FooterLink({ href, children }) {
  const cls =
    "font-body text-sm text-white/55 hover:text-white transition-colors";
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={cls}>
      {children}
    </Link>
  );
}

export function CtaFooter() {
  return (
    <>
      {/* ===== Final CTA ===== */}
      <section
        id="cta"
        className="relative min-h-[80vh] flex flex-col overflow-hidden"
      >
        <video
          src={CTA_BG_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.55)" }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute top-0 inset-x-0 h-[200px] bg-gradient-to-b from-[#0a0e1a] to-transparent pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-[220px] bg-gradient-to-t from-[#0a0e1a] to-transparent pointer-events-none" />

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-32">
          <BlurText
            text={CTA.headline}
            as="h2"
            className="font-display italic text-[clamp(56px,10vw,180px)] leading-[0.88] tracking-[-0.02em] text-center max-w-[16ch] text-white"
          />
          <motion.p
            initial={{ filter: "blur(10px)", opacity: 0, y: 16 }}
            whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 font-body text-base md:text-lg text-white/75 max-w-xl text-center"
          >
            {CTA.sub}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-10 flex items-center gap-3 flex-wrap justify-center"
          >
            <Button variant="hero" asChild>
              <a href={CTA.href} target="_blank" rel="noopener noreferrer">
                {CTA.primary}
                <ArrowUpRight className="ml-1 size-4" />
              </a>
            </Button>
            <Button variant="heroGlass" asChild>
              <a href={EXTERNAL.register} target="_blank" rel="noopener noreferrer">
                {CTA.secondary}
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="relative overflow-hidden bg-[#0a0e1a] text-white">
        {/* Brand-gradient top edge */}
        <div aria-hidden className="h-px w-full bg-brand-gradient opacity-80" />

        {/* Ambient brand glows */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full blur-[120px] bg-[radial-gradient(closest-side,rgba(124,58,237,0.35),transparent_70%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 right-0 w-[400px] h-[400px] rounded-full blur-[120px] bg-[radial-gradient(closest-side,rgba(37,99,235,0.26),transparent_70%)]"
        />

        {/* Giant gradient watermark wordmark */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -bottom-[3%] flex justify-center overflow-hidden"
        >
          <span className="font-display uppercase font-bold tracking-tighter text-[22vw] leading-none text-brand-gradient opacity-[0.06] select-none whitespace-nowrap">
            {BRAND.name}
          </span>
        </div>

        <div
          className="relative max-w-[var(--max)] mx-auto py-16 md:py-20"
          style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
            {/* Brand column */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <Link to="/" className="flex items-center" aria-label={BRAND.name}>
                <img
                  src={BRAND.logo}
                  alt={BRAND.name}
                  className="h-12 md:h-14 w-auto object-contain"
                />
              </Link>
              <p className="font-body text-sm text-white/60 leading-relaxed max-w-sm">
                {FOOTER_ABOUT}
              </p>
              <span className="font-body text-xs text-white/45 uppercase tracking-wide">
                {FOOTER_ESTABLISHED}
              </span>
              {/* Socials */}
              <div className="flex items-center gap-2.5 mt-1">
                {SOCIALS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="size-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:border-white/25 hover:bg-white/10 transition-colors"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h4 className="font-display uppercase text-sm tracking-wider text-white">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <FooterLink href={l.href}>{l.label}</FooterLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Need Assistance column */}
            <div className="flex flex-col gap-3">
              <h4 className="font-display uppercase text-sm tracking-wider text-white">
                {FOOTER_ASSISTANCE.title}
              </h4>
              <p className="font-body text-sm text-white/60 leading-relaxed">
                {FOOTER_ASSISTANCE.body}
              </p>
              <a
                href={FOOTER_ASSISTANCE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full px-4 py-2 inline-flex items-center gap-2 text-sm text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/25 transition-colors w-fit"
              >
                <MessageCircle className="size-4 text-emerald-400" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Gradient divider + risk disclaimer */}
          <div className="mt-14 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <p className="mt-8 font-body text-xs text-white/45 leading-relaxed max-w-5xl">
            {RISK_DISCLAIMER}
          </p>

          {/* Bottom copyright */}
          <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <span className="font-body text-xs text-white/50">{COPYRIGHT}</span>
            <span className="font-body text-xs text-white/35">
              CFD trading carries significant risk of loss.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
