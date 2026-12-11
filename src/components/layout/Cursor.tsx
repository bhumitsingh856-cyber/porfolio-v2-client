"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Two-part custom cursor: a precise dot that tracks the pointer instantly
 * and a trailing ring that lags behind with springy easing. The ring
 * expands over interactive elements and shows a label when hovering
 * anything marked data-cursor="View" etc. Disabled on touch / reduced motion.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    requestAnimationFrame(() => setEnabled(true));

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let rx = tx;
    let ry = ty;
    let frame = 0;

    // The rAF loop only runs while the ring is still catching up; it
    // stops itself once settled and restarts on the next mousemove,
    // instead of writing styles at 60fps forever.
    let running = false;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      }
      if (!running) {
        running = true;
        frame = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      const dx = tx - rx;
      const dy = ty - ry;
      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        rx = tx;
        ry = ty;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
        }
        running = false;
        return;
      }
      rx += dx * 0.16;
      ry += dy * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(tick);
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      const interactive = t.closest("a, button, [data-cursor]");
      setLabel(labelled?.dataset.cursor ?? "");
      const ring = ringRef.current;
      if (ring) {
        const size = labelled ? 72 : interactive ? 44 : 28;
        ring.style.width = `${size}px`;
        ring.style.height = `${size}px`;
        ring.style.opacity = labelled ? "1" : interactive ? "0.7" : "0.45";
        ring.style.backgroundColor = labelled ? "rgba(255,255,255,0.92)" : "transparent";
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = labelled ? "0" : "1";
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    running = true;
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[101] h-1.5 w-1.5 rounded-full bg-white mix-blend-difference"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] grid h-7 w-7 place-items-center rounded-full border border-white mix-blend-difference transition-[width,height,opacity,background-color] duration-300 ease-out"
        style={{ willChange: "transform" }}
      >
        {label ? (
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-black">
            {label}
          </span>
        ) : null}
      </div>
    </>
  );
}
