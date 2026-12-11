"use client";
import { useEffect } from "react";
import axios from 'axios'

export function SmoothScroll() {
  const coldStart = async () => {
    try {
      await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/ping`);
    } catch (err) {
      null
    }
  }
  useEffect(() => {
    coldStart()
  }, [])

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let frame = 0;
    let cancelled = false;

    (async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
      }) as unknown as typeof lenis;

      // Plain rAF loop. (Previously also drove GSAP's ticker + ScrollTrigger,
      // but no ScrollTrigger animations remain on the site — that sync layer
      // only added ticker overhead and potential double-driver stutter.)
      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}
