"use client";

import React from "react";

interface WaitlistButtonProps {
  variant?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}

export default function WaitlistButton({
  variant = "dark",
  className = "",
  onClick,
}: WaitlistButtonProps) {
  const isDark = variant === "dark";

  return (
    <button
      onClick={onClick}
      className={`
        relative inline-flex items-center justify-center rounded-full
        border-[0.6px] border-white/100
        ${className}
      `}
    >
      {/* Top glow streak */}
      <div
        className="pointer-events-none absolute -top-px left-1/2 h-3 w-[70%] -translate-x-1/2 rounded-full"
        style={{
          background: "linear-gradient(to bottom, rgba(255,255,255,0.7), transparent)",
          filter: "blur(4px)",
        }}
      />

      {/* Inner pill */}
      <span
        className={`
          rounded-full px-[29px] py-[11px] text-[14px] font-medium
          transition-colors duration-200
          ${
            isDark
              ? "bg-black text-white"
              : "bg-white text-black"
          }
        `}
      >
        Join Waitlist
      </span>
    </button>
  );
}
