import type { CSSProperties } from "react";

type Props = {
  items: string[];
  speed?: number; // seconds per loop
  className?: string;
  /** Pause the loop while hovered. */
  pauseOnHover?: boolean;
};

/**
 * Infinite CSS marquee. Edge-faded via mask, content duplicated once for a
 * seamless -50% loop, hover pauses.
 */
export function Marquee({ items, speed = 40, className = "", pauseOnHover = true }: Props) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`mask-fade-x relative overflow-hidden ${pauseOnHover ? "marquee-paused" : ""} ${className}`}
      aria-hidden
    >
      <div
        className="animate-marquee flex w-max items-center gap-12 whitespace-nowrap will-change-transform"
        style={{ "--marquee-duration": `${speed}s` } as CSSProperties}
      >
        {/* Duplicate the duplicated track so -50% lands on an identical point */}
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-12">
            {loop.map((item, i) => (
              <span key={`${half}-${i}`} className="inline-flex items-center gap-12">
                <span>{item}</span>
                <span className="text-foreground/30">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
