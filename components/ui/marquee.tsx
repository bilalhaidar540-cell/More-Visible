"use client";

/**
 * Infinite scrolling marquee (two rows can run in opposite directions).
 * Pure CSS animation — cheap on the main thread.
 */
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  className?: string;
  reverse?: boolean;
  separator?: React.ReactNode;
  speed?: "slow" | "normal" | "fast";
}

export function Marquee({
  items,
  className = "",
  reverse = false,
  separator,
  speed = "normal",
}: MarqueeProps) {
  const speedCls =
    speed === "slow" ? "duration-[40s]" : speed === "fast" ? "duration-[22s]" : "duration-[28s]";
  const row = [...items, ...items, ...items, ...items];

  return (
    <div className={cn("group relative flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max min-w-full shrink-0 items-center gap-8 whitespace-nowrap",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          speedCls,
        )}
        aria-hidden
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span>{item}</span>
            {separator ?? <span className="text-brand-yellow">✦</span>}
          </span>
        ))}
      </div>
      {/* duplicated track for seamless loop */}
      <div
        className={cn(
          "flex w-max min-w-full shrink-0 items-center gap-8 whitespace-nowrap",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          speedCls,
        )}
        aria-hidden
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span>{item}</span>
            {separator ?? <span className="text-brand-yellow">✦</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
