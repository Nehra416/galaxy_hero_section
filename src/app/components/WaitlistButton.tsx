"use client";

import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface WaitlistButtonProps {
  variant?: "dark" | "light";
}

export default function WaitlistButton({
  variant = "dark",
}: WaitlistButtonProps) {
  const [hovered, setHovered] = useState(false);
  const shimmerX = useMotionValue(-100);

  // Trigger shimmer sweep on hover
  useEffect(() => {
    if (hovered) {
      shimmerX.set(-100);
      animate(shimmerX, 200, {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      });
    }
  }, [hovered]);

  const isDark = variant === "dark";

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      // Breathing glow — idle animation
      animate={{
        boxShadow: hovered
          ? isDark
            ? "0 0 20px 4px rgba(255,255,255,0.25)"
            : "0 0 24px 6px rgba(255,255,255,0.35)"
          : "0 0 0px 0px rgba(255,255,255,0)",
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative rounded-full"
      style={{
        padding: "0.6px", // outer border thickness
        background: "rgba(255,255,255,1)",
        // For dark variant — thin white border outer shell
        backgroundImage: isDark
          ? "linear-gradient(rgba(255,255,255,0.8), rgba(255,255,255,0.3))"
          : "linear-gradient(rgba(255,255,255,1), rgba(255,255,255,0.85))",
      }}
    >
      {/* Inner pill */}
      <div
        className="relative overflow-hidden rounded-full"
        style={{
          backgroundColor: isDark ? "#000000" : "#ffffff",
          paddingTop: "11px",
          paddingBottom: "11px",
          paddingLeft: "29px",
          paddingRight: "29px",
        }}
      >
        {/* Top glow streak — always visible */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2"
          style={{
            width: "60%",
            height: "1px",
            background: isDark
              ? "linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)"
              : "linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)",
            filter: "blur(1px)",
          }}
        />

        {/* Shimmer sweep — diagonal white streak on hover */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isDark
              ? "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.28) 50%, transparent 65%)"
              : "linear-gradient(105deg, transparent 30%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0.18) 50%, rgba(0,0,0,0.12) 55%, transparent 70%)",
            x: shimmerX,
            skewX: -15,
          }}
        />

        {/* Button text */}
        <span
          className="relative z-10 text-[14px] font-medium leading-none"
          style={{ color: isDark ? "#ffffff" : "#000000" }}
        >
          Join Waitlist
        </span>
      </div>
    </motion.div>
  );
}
