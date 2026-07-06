/**
 * Global 3D "touch" tilt effect for landing-page cards.
 *
 * Every card on the site uses the `.liquid-glass` class, so we bind to those
 * elements and rotate them toward the pointer (perspective + rotateX/rotateY).
 * A MutationObserver keeps newly-mounted cards (route changes, animated
 * sections) covered without touching each component.
 *
 * Guards keep it to actual cards: pills (`rounded-full`), links/buttons,
 * chrome inside <nav>/<header>, tiny chips, and nested cards are skipped.
 * Disabled on touch devices and when the user prefers reduced motion.
 */

const MAX_TILT = 7; // degrees
const SCALE = 1.03;

export function initTilt() {
  if (typeof window === "undefined") return () => {};

  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!canHover.matches || reduceMotion.matches) return () => {};

  const bound = new WeakSet();

  const shouldSkip = (el) => {
    if (bound.has(el)) return true;
    if (el.classList.contains("rounded-full")) return true; // pills / badges
    const tag = el.tagName;
    if (tag === "A" || tag === "BUTTON") return true; // interactive chrome
    if (el.closest("nav, header")) return true; // navbar / mobile menu
    // Skip cards nested inside another already-tilting card
    if (el.parentElement && el.parentElement.closest("[data-tilt-bound]")) return true;
    const r = el.getBoundingClientRect();
    if (r.width < 150 || r.height < 96) return true; // too small to be a card
    return false;
  };

  const bind = (el) => {
    if (shouldSkip(el)) return;
    bound.add(el);
    el.setAttribute("data-tilt-bound", "");
    el.style.transformStyle = "preserve-3d";
    el.style.willChange = "transform";
    el.style.transition = "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)";

    let raf = 0;

    const onEnter = () => {
      el.style.transition = "transform 120ms ease-out";
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width; // 0..1
      const py = (e.clientY - r.top) / r.height; // 0..1
      const ry = (px - 0.5) * (MAX_TILT * 2); // rotateY
      const rx = -(py - 0.5) * (MAX_TILT * 2); // rotateX
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform =
          `perspective(900px) rotateX(${rx.toFixed(2)}deg) ` +
          `rotateY(${ry.toFixed(2)}deg) scale(${SCALE})`;
      });
    };
    const onLeave = () => {
      if (raf) cancelAnimationFrame(raf);
      el.style.transition = "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)";
      el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    el._tiltCleanup = () => {
      if (raf) cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  };

  const scan = () => document.querySelectorAll(".liquid-glass").forEach(bind);

  // Initial pass (twice — once now, once after layout settles for animated cards)
  scan();
  const settle = window.setTimeout(scan, 400);

  let debounce = 0;
  const observer = new MutationObserver(() => {
    window.clearTimeout(debounce);
    debounce = window.setTimeout(scan, 150);
  });
  observer.observe(document.body, { childList: true, subtree: true });

  return () => {
    window.clearTimeout(settle);
    window.clearTimeout(debounce);
    observer.disconnect();
    document.querySelectorAll("[data-tilt-bound]").forEach((el) => {
      el._tiltCleanup && el._tiltCleanup();
      el.removeAttribute("data-tilt-bound");
      el.style.transform = "";
    });
  };
}
