"use client";

import React from "react";
import { IconChevronDown } from "@tabler/icons-react";
import WaitlistButton from "../components/WaitlistButton";

const navLinks = [
  { label: "Get Started", href: "#" },
  { label: "Developers", href: "#" },
  { label: "Features", href: "#" },
  { label: "Resources", href: "#" },
];

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-[120px] py-[20px] max-md:px-6 max-md:py-4">
      {/* Left: Logo + Nav Links */}
      <div className="flex items-center gap-0">
        {/* Logo */}
        <div className="mr-[30px] flex items-center">
          <div className="flex h-[25px] w-[187px] items-center text-[20px] font-bold tracking-tight text-white">
            NEHRA
          </div>
        </div>

        {/* Nav Links — hidden on mobile */}
        <div className="hidden items-center gap-[30px] md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group flex items-center gap-[14px] text-[14px] font-medium text-white"
            >
              <span>{link.label}</span>
              <IconChevronDown size={14} stroke={2} className="text-white" />
            </a>
          ))}
        </div>
      </div>

      {/* Right: Join Waitlist */}
      <WaitlistButton variant="dark" />
    </nav>
  );
}
