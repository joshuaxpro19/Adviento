import type { CSSProperties } from "react";

const particles = [
  { left: 9, top: 24, size: 3, delay: 0, duration: 12 },
  { left: 18, top: 68, size: 2, delay: 1.8, duration: 14 },
  { left: 28, top: 14, size: 2, delay: 3.2, duration: 16 },
  { left: 37, top: 84, size: 3, delay: 0.7, duration: 13 },
  { left: 48, top: 38, size: 2, delay: 4.1, duration: 17 },
  { left: 58, top: 76, size: 2, delay: 2.4, duration: 15 },
  { left: 66, top: 18, size: 3, delay: 5.2, duration: 18 },
  { left: 76, top: 58, size: 2, delay: 1.1, duration: 12 },
  { left: 86, top: 32, size: 2, delay: 3.8, duration: 16 },
  { left: 92, top: 80, size: 3, delay: 0.4, duration: 14 },
  { left: 13, top: 46, size: 1.5, delay: 5.8, duration: 19 },
  { left: 71, top: 90, size: 1.5, delay: 2.9, duration: 15 },
];

export function Atmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 44% at 50% 18%, rgba(213, 174, 114, 0.22), transparent 68%), radial-gradient(46% 38% at 8% 98%, rgba(114, 47, 62, 0.12), transparent 72%), radial-gradient(42% 40% at 94% 72%, rgba(41, 72, 59, 0.11), transparent 72%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 38%, rgba(56, 43, 43, 0.09) 100%)",
        }}
      />
      <div className="paper-grain absolute inset-0" />
      {particles.map((particle, index) => {
        const style: CSSProperties = {
          left: `${particle.left}%`,
          top: `${particle.top}%`,
          width: particle.size,
          height: particle.size,
          animation: `drift ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
        };

        return (
          <span
            key={index}
            className="absolute rounded-full bg-gold shadow-[0_0_10px_rgba(213,174,114,0.8)] will-change-transform"
            style={style}
          />
        );
      })}
    </div>
  );
}
