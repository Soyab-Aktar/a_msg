"use client";

import { motion, useReducedMotion } from "framer-motion";

type AmbientBackgroundProps = {
  mood: string;
  darkened: boolean;
};

const moodGradient: Record<string, string> = {
  default:
    "from-[#F6F1E8] via-[#F8EFE0] to-[#EEF7F4]",
  rainy:
    "from-[#EAF2F2] via-[#F6F1E8] to-[#DDEBEA]",
  winter:
    "from-[#F2F7F7] via-[#F6F1E8] to-[#E6EEF5]",
  summer:
    "from-[#FFF3D5] via-[#F6F1E8] to-[#F7E4C8]",
  autumn:
    "from-[#F7E3D2] via-[#F6F1E8] to-[#F8EECF]"
};

const shapes = [
  { color: "#1B687D", size: "h-44 w-44", x: "left-[8%]", y: "top-[15%]" },
  { color: "#E7A922", size: "h-28 w-28", x: "right-[12%]", y: "top-[14%]" },
  { color: "#46B1AC", size: "h-36 w-36", x: "right-[18%]", y: "bottom-[16%]" },
  { color: "#DB6E2A", size: "h-24 w-24", x: "left-[14%]", y: "bottom-[18%]" }
];

export function AmbientBackground({ mood, darkened }: AmbientBackgroundProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <motion.div
        className={`absolute inset-0 bg-linear-to-br ${moodGradient[mood] ?? moodGradient.default}`}
        animate={{ opacity: darkened ? 0.26 : 1 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />
      <div className="thai-pattern absolute inset-0 opacity-[0.055]" />
      {shapes.map((shape, index) => (
        <motion.div
          key={shape.color}
          className={`absolute ${shape.size} ${shape.x} ${shape.y} rounded-[40%] blur-[1px]`}
          style={{
            backgroundColor: shape.color,
            opacity: darkened ? 0.08 : 0.14
          }}
          animate={
            reducedMotion
              ? undefined
              : {
                  y: [0, index % 2 === 0 ? -18 : 16, 0],
                  x: [0, index % 2 === 0 ? 12 : -10, 0],
                  rotate: [0, index % 2 === 0 ? 7 : -6, 0]
                }
          }
          transition={{
            duration: 10 + index * 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
      <ParticleField darkened={darkened} />
      <motion.div
        className="absolute inset-0 bg-[#111111]"
        animate={{ opacity: darkened ? 0.58 : 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      <div className="grain" />
    </div>
  );
}

function ParticleField({ darkened }: { darkened: boolean }) {
  const reducedMotion = useReducedMotion();
  const particles = Array.from({ length: 22 }, (_, index) => ({
    id: index,
    left: `${(index * 37) % 100}%`,
    top: `${(index * 53) % 100}%`,
    delay: index * 0.22
  }));

  return (
    <div className="absolute inset-0">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute h-1.5 w-1.5 rounded-full bg-white"
          style={{
            left: particle.left,
            top: particle.top,
            opacity: darkened ? 0.24 : 0.18
          }}
          animate={
            reducedMotion
              ? undefined
              : {
                  y: [0, -24, 0],
                  opacity: darkened ? [0.12, 0.28, 0.12] : [0.08, 0.2, 0.08]
                }
          }
          transition={{
            duration: 5.5,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
