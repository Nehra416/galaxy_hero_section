"use client";

import React from "react";
import WaitlistButton from "../components/WaitlistButton";
import BadgePulse from "../components/BadgePulse";
import MagneticButton from "../components/MagneticButton";
import Particles from "../components/Particles";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260217_030345_246c0224-10a4-422c-b324-070b7c0eceda.mp4"
          type="video/mp4"
        />
      </video>

      {/* Black overlay at 50% opacity */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Floating Particles */}
      <Particles />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center px-6 pt-[280px] pb-[102px] max-md:pt-[200px]">
        <div className="flex flex-col items-center gap-[40px]">
          {/* Badge / Pill */}
          <div className="flex items-center gap-[6px] rounded-[20px] border border-white/20 bg-white/10 px-[16px] py-[8px]">
            <BadgePulse />
            <span className="text-[13px] ml-2 font-medium text-white/60">
              Early access available from
            </span>
            <span className="text-[13px] font-medium text-white">
              July 26, 2025
            </span>
          </div>

          {/* Heading */}
          <h1
            className="max-w-[613px] text-center text-[56px] font-medium leading-[1.28] text-transparent max-md:text-[36px]"
            style={{
              backgroundImage:
                "linear-gradient(144.5deg, white 28%, rgba(0,0,0,0) 115%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            Turn your big idea into a stunning website
          </h1>

          {/* Subtitle */}
          <p className="max-w-[680px] text-center text-[15px] font-normal leading-relaxed text-white/70">
            This is a ultimate canvas for your digital vision. Build, launch,
            and scale high-performance websites that captivate your audience
            with a powerful, intuitive editor designed for modern creators.
          </p>

          {/* CTA Button */}
          <MagneticButton strength={0.35}>
            <WaitlistButton variant="light" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
