"use client";

export default function BadgePulse() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Outer pulse ring — slower, larger */}
      <span
        className="absolute inline-flex rounded-full bg-white"
        style={{
          width: "12px",
          height: "12px",
          opacity: 0,
          animation: "ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite",
        }}
      />

      {/* Inner pulse ring — faster, tighter */}
      <span
        className="absolute inline-flex rounded-full bg-white"
        style={{
          width: "8px",
          height: "8px",
          opacity: 0,
          animation: "ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite 0.4s",
        }}
      />

      {/* Solid center dot */}
      <span
        className="relative inline-flex rounded-full bg-white"
        style={{ width: "5px", height: "5px" }}
      />
    </div>
  );
}
