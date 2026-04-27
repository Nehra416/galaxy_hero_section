"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const TAIL_COUNT = 10;

export default function CometCursor() {
  const [isMobile, setIsMobile] = useState(false);
  const [dots, setDots] = useState<{ x: number; y: number }[]>(
    Array(TAIL_COUNT).fill({ x: -200, y: -200 }),
  );
  const mouseX = useRef(-200);
  const mouseY = useRef(-200);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsMobile(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Trail update loop — each dot chases the one before it
    let animId: number;
    const positions = Array(TAIL_COUNT).fill({ x: -200, y: -200 });

    const loop = () => {
      // First dot chases mouse
      positions[0] = {
        x: mouseX.current,
        y: mouseY.current,
      };

      // Each subsequent dot chases the one before it
      for (let i = 1; i < TAIL_COUNT; i++) {
        positions[i] = {
          x: positions[i].x + (positions[i - 1].x - positions[i].x) * 0.45,
          y: positions[i].y + (positions[i - 1].y - positions[i].y) * 0.45,
        };
      }

      setDots([...positions]);
      animId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (isMobile) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      {dots.map((dot, i) => {
        // Each dot gets smaller and more transparent toward the tail
        const progress = i / TAIL_COUNT; // 0 = head, 1 = tail
        const size = Math.max(2, 10 * (1 - progress)); // 10px → 2px
        const opacity = 1 - progress * 0.85; // 1 → 0.15

        return (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: dot.x,
              top: dot.y,
              opacity,
              transform: "translate(-50%, -50%)",
              // Slight glow on head dot only
              boxShadow: i === 0 ? "0 0 8px 2px rgba(255,255,255,0.6)" : "none",
            }}
          />
        );
      })}
    </div>
  );
}
