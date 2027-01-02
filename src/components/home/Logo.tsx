"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export type BotExpression = "normal" | "happy" | "thinking" | "excited";

interface PixelBotProps {
  size?: number;
  isTyping?: boolean;
  launching?: boolean;
  expression?: BotExpression;
  onClick?: () => void;
}

const EXPRESSION_ORDER: BotExpression[] = ["normal", "happy", "thinking", "excited"];

export function nextExpression(current: BotExpression): BotExpression {
  const i = EXPRESSION_ORDER.indexOf(current);
  return EXPRESSION_ORDER[(i + 1) % EXPRESSION_ORDER.length];
}

export function PixelBot({
  size = 40,
  isTyping = false,
  launching = false,
  expression = "normal",
  onClick,
}: PixelBotProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [burst, setBurst] = useState(0);

  const eyeX = useMotionValue(0);
  const eyeY = useMotionValue(0);
  const smoothX = useSpring(eyeX, { stiffness: 300, damping: 22, mass: 0.4 });
  const smoothY = useSpring(eyeY, { stiffness: 300, damping: 22, mass: 0.4 });

  const pixel = size / 10; // 10x10 grid
  const pupilX = useTransform(smoothX, [-100, 100], [-pixel * 0.55, pixel * 0.55]);
  const pupilY = useTransform(smoothY, [-100, 100], [-pixel * 0.3, pixel * 0.3]);

  /* Eyes follow the cursor — measured from THIS instance's box (no shared
     DOM id, which broke when two bots were mounted at once), normalized
     and clamped so pupils never leave the eye whites. */
  useEffect(() => {
    if (expression !== "normal") return;
    // rAF-throttled + cached rect (invalidated on scroll/resize): avoids a
    // getBoundingClientRect layout read on every raw mousemove, which was
    // forcing layout during scrolls.
    let rect: DOMRect | null = null;
    let pending: { x: number; y: number } | null = null;
    let raf = 0;

    const invalidate = () => {
      rect = null;
    };
    const apply = () => {
      raf = 0;
      if (!pending || !rootRef.current) return;
      if (!rect) rect = rootRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = pending.x - cx;
      const dy = pending.y - cy;
      // Too far away for eyes to matter — settle at center instead.
      if (Math.abs(dx) > 700 || Math.abs(dy) > 700) {
        if (eyeX.get() !== 0) eyeX.set(0);
        if (eyeY.get() !== 0) eyeY.set(0);
        return;
      }
      eyeX.set(Math.max(-1, Math.min(1, dx / 320)) * 100);
      eyeY.set(Math.max(-1, Math.min(1, dy / 320)) * 100);
    };
    const handleMouse = (e: MouseEvent) => {
      pending = { x: e.clientX, y: e.clientY };
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("mousemove", handleMouse, { passive: true });
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("resize", invalidate);
    return () => {
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("resize", invalidate);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [eyeX, eyeY, expression]);

  /* Click/tap particle burst, keyed so repeated taps re-fire it. */
  const fireBurst = () => setBurst((b) => b + 1);

  // Pixel art grid: 1 = filled, 0 = empty
  const bodyGrid = [
    [0,0,0,1,1,1,1,0,0,0],
    [0,0,1,1,1,1,1,1,0,0],
    [0,1,1,1,1,1,1,1,1,0],
    [1,1,0,1,1,1,1,0,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,1,1,1,1,1,1,0,1],
    [1,0,0,1,1,1,1,0,0,1],
    [0,1,0,0,0,0,0,0,1,0],
    [0,0,1,1,0,0,1,1,0,0],
  ];

  const eyeOffsets = [
    { left: 2 * pixel },
    { left: 6 * pixel },
  ];
  const thinkShift = expression === "thinking" ? { x: -pixel * 0.35, y: -pixel * 0.3 } : { x: 0, y: 0 };

  const bounceDuration = isTyping || expression === "excited" ? 0.45 : 2.2;

  return (
    <motion.div
      ref={rootRef}
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.35}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
      whileDrag={{ scale: 1.15 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => {
        fireBurst();
        onClick?.();
      }}
      className="relative cursor-grab active:cursor-grabbing"
      style={{ width: size, height: size }}
      animate={{
        y: launching ? [0, -size * 0.45, 0] : [0, -2, 0],
        rotate: launching
          ? [0, 360]
          : isDragging
            ? [0, -4, 4, 0]
            : isHovered
              ? [0, -5, 4, -2, 0]
              : 0,
        scale: launching ? [1, 1.25, 1] : 1,
      }}
      transition={{
        y: { duration: launching ? 0.45 : bounceDuration, repeat: launching ? 0 : Infinity, repeatDelay: launching || isTyping ? 0 : 2.6, ease: "easeInOut" },
        rotate: { duration: launching ? 0.45 : 0.7, ease: "easeOut" },
        scale: { duration: 0.45, ease: "easeOut" },
      }}
    >
      {/* Pixel body */}
      <div className="relative" style={{ width: size, height: size }}>
        {bodyGrid.map((row, y) =>
          row.map((cell, x) => {
            if (!cell) return null;
            return (
              <motion.div
                key={`${x}-${y}`}
                className="absolute bg-foreground"
                style={{
                  width: pixel,
                  height: pixel,
                  left: x * pixel,
                  top: y * pixel,
                }}
                animate={{
                  scale: isHovered ? [1, 1.12, 1] : 1,
                  backgroundColor: isHovered ? "#8f8680" : "var(--foreground)",
                }}
                transition={{ duration: 0.25, delay: (x + y) * 0.015 }}
              />
            );
          })
        )}

        {/* Eyes per expression */}
        {eyeOffsets.map((pos, side) => (
          <div key={side} className="absolute" style={{ left: pos.left, top: 3 * pixel }}>
            {expression === "happy" ? (
              /* closed happy eyes: paper slit + ink brow */
              <>
                <div className="absolute bg-paper" style={{ width: 2 * pixel, height: pixel, top: pixel * 0.5 }} />
                <div className="absolute bg-foreground" style={{ width: 2 * pixel, height: pixel * 0.45, top: pixel * 0.95, borderRadius: pixel * 0.4 }} />
              </>
            ) : (
              <>
                {/* eye white */}
                <div className="absolute bg-paper" style={{ width: 2 * pixel, height: 2 * pixel }} />
                {/* pupil — follows cursor; looks up-left when thinking */}
                <motion.div
                  className="absolute bg-foreground"
                  style={{
                    width: pixel,
                    height: expression === "excited" ? pixel * 1.25 : pixel,
                    left: pixel * 0.5 + thinkShift.x,
                    top: pixel * 0.5 + thinkShift.y,
                    x: expression === "normal" ? pupilX : 0,
                    y: expression === "normal" ? pupilY : 0,
                  }}
                  animate={{ scaleY: [1, 0.1, 1] }}
                  transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.05, 0.1], delay: side * 0.12 }}
                />
              </>
            )}
          </div>
        ))}

        {/* Mouth per expression / typing */}
        <motion.div
          className="absolute bg-paper"
          style={{
            left: expression === "thinking" ? 4.5 * pixel : 3 * pixel,
            top: 6 * pixel,
            width: isTyping || expression === "excited" ? 3 * pixel : expression === "happy" ? 5 * pixel : 4 * pixel,
            height:
              expression === "excited" ? pixel * 1.5 :
              isTyping ? pixel :
              expression === "happy" ? pixel * 0.8 : pixel * 0.5,
          }}
          animate={
            isTyping
              ? { width: [3 * pixel, 1.8 * pixel, 2.6 * pixel, 3 * pixel], height: [pixel, pixel * 1.8, pixel] }
              : {}
          }
          transition={{ duration: 0.3, repeat: Infinity }}
        />
      </div>

      {/* Typing sparkles */}
      <AnimatePresence>
        {isTyping && (
          <>
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={`p-${i}`}
                className="absolute bg-emerald-400"
                style={{ width: pixel * 0.5, height: pixel * 0.5, left: "50%", top: 0 }}
                initial={{ opacity: 1, y: 0, x: 0 }}
                animate={{ y: [-10 - i * 8], x: [(i - 1) * 8], opacity: [1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Tap burst particles */}
      <AnimatePresence>
        {burst > 0 && (
          <motion.div key={burst} className="pointer-events-none absolute inset-0" aria-hidden>
            {[...Array(8)].map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              const dist = size * 0.55;
              return (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 bg-foreground"
                  style={{ width: pixel * 0.55, height: pixel * 0.55 }}
                  initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist,
                    opacity: 0,
                    rotate: 180,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                />
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover tooltip */}
      <AnimatePresence>
        {isHovered && !isDragging && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.8 }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-2 py-1 font-mono text-[10px] text-paper"
          >
            Ask me anything!
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
