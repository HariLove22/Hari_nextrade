import { ArrowUp, ArrowDown } from "lucide-react";
import { LIVE_TICKER } from "@/lib/forexData";
import { useLivePrices } from "@/hooks/useLivePrices";

export function LiveTickerBar() {
  const live = useLivePrices(LIVE_TICKER);
  const items = [...live, ...live];
  return (
    <div className="overflow-hidden py-3">
      {/* Per-card margin (not flex gap) keeps the -50% marquee loop seamless.
          Pauses on hover. */}
      <div
        className="flex w-max px-2 hover:[animation-play-state:paused]"
        style={{ animation: "var(--animate-marquee)" }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="mr-3 flex items-center gap-2.5 shrink-0 rounded-xl border border-white/10 bg-white/[0.06] backdrop-blur-md px-4 py-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.3)] transition-colors hover:border-white/25 hover:bg-white/[0.1]"
          >
            <span className="font-body text-[11px] font-semibold uppercase tracking-wide text-white/55">
              {item.pair}
            </span>
            <span className="font-display text-sm tabular-nums text-white">
              {item.price}
            </span>
            <span
              className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                item.up
                  ? "text-emerald-400 bg-emerald-500/10"
                  : "text-red-400 bg-red-500/10"
              }`}
            >
              {item.up ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
              {item.change}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
