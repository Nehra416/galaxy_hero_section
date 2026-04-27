"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  opacitySpeed: number;
  opacityDirection: number; // 1 = increasing, -1 = decreasing
}

const PARTICLE_COUNT = 28;

function createParticle(canvasWidth: number, canvasHeight: number): Particle {
  return {
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight, // start anywhere vertically
    size: Math.random() * 1.8 + 0.4, // 0.4px to 2.2px
    speedY: Math.random() * 0.4 + 0.15, // upward drift speed
    speedX: (Math.random() - 0.5) * 0.2, // slight horizontal sway
    opacity: Math.random() * 0.5 + 0.1, // 0.1 to 0.6
    opacitySpeed: Math.random() * 0.003 + 0.001,
    opacityDirection: Math.random() > 0.5 ? 1 : -1,
  };
}

export default function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // Reinitialize particles on resize
      particles = Array.from({ length: PARTICLE_COUNT }, () =>
        createParticle(canvas.width, canvas.height),
      );
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fill();

        // Move upward
        p.y -= p.speedY;
        p.x += p.speedX;

        // Breathe opacity
        p.opacity += p.opacitySpeed * p.opacityDirection;
        if (p.opacity >= 0.65 || p.opacity <= 0.05) {
          p.opacityDirection *= -1;
        }

        // Reset when goes off top — reappear at bottom
        if (p.y < -5) {
          p.y = canvas.height + 5;
          p.x = Math.random() * canvas.width;
        }

        // Reset if drifts off sides
        if (p.x < -5) p.x = canvas.width + 5;
        if (p.x > canvas.width + 5) p.x = -5;
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[7]"
    />
  );
}
