"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { IconChevronDown } from "@tabler/icons-react";

interface NavLinkProps {
  label: string;
}

export default function NavLink({ label }: NavLinkProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center gap-[6px] group cursor-pointer"
    >
      {/* Label + underline container */}
      <span className="relative flex flex-col items-start">
        <span className="text-[14px] font-medium text-white leading-none">
          {label}
        </span>

        {/* Underline draw — left to right */}
        <motion.span
          className="absolute -bottom-[3px] left-0 h-[1px] bg-white rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: hovered ? "100%" : "0%" }}
          transition={{
            duration: 0.22,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </span>

      {/* Chevron — rotates 180deg on hover */}
      <motion.span
        animate={{ rotate: hovered ? 180 : 0 }}
        transition={{
          duration: 0.25,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex items-center justify-center"
      >
        <IconChevronDown size={14} stroke={1.5} className="text-white" />
      </motion.span>
    </button>
  );
}
