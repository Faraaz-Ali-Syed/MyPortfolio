"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Techy custom cursor: an instant inner dot + a lagging outer ring that grows
// over interactive elements. Only enabled on devices with a fine pointer
// (mouse/trackpad) — touch devices keep their native behaviour.
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 26, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 320, damping: 26, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setHovering(
        !!target?.closest(
          "a, button, input, textarea, select, [role='button'], [data-cursor='hover']"
        )
      );
    };
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* Lagging outer ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          animate={{
            scale: hovering ? 1.9 : down ? 0.7 : 1,
            opacity: hovering ? 1 : 0.55,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-cyan"
          style={{
            width: 34,
            height: 34,
            boxShadow: "0 0 14px rgba(34,211,238,0.55)",
          }}
        />
      </motion.div>

      {/* Instant inner dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{ x, y }}
      >
        <motion.div
          animate={{ scale: down ? 1.6 : 1, opacity: hovering ? 0 : 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 24 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-cyan"
          style={{ width: 7, height: 7, boxShadow: "0 0 8px rgba(34,211,238,0.9)" }}
        />
      </motion.div>
    </>
  );
}
