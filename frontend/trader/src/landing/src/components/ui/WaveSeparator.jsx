import { useId } from "react";

/**
 * WaveSeparator — a modern gradient wave divider between page sections.
 * Uses the NexTrade logo gradient (blue → purple → pink → amber).
 *
 * Props:
 *   flip      — mirror the wave vertically for variety between sections.
 *   className — extra classes (e.g. spacing).
 */
export function WaveSeparator({ flip = false, className = "" }) {
  // Unique gradient id per instance (avoids duplicate-id collisions).
  const gid = "wave-" + useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <div
      aria-hidden
      className={`relative w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""} ${className}`}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="block w-full h-[44px] md:h-[70px]"
      >
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="42%" stopColor="#7C3AED" />
            <stop offset="76%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        {/* Soft gradient fill under the wave for depth */}
        <path
          d="M0,40 C240,74 480,6 720,40 C960,74 1200,6 1440,40 L1440,80 L0,80 Z"
          fill={`url(#${gid})`}
          opacity="0.08"
        />
        {/* Crisp gradient wave line */}
        <path
          d="M0,40 C240,74 480,6 720,40 C960,74 1200,6 1440,40"
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default WaveSeparator;
