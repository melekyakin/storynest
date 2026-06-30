"use client";

import { motion } from "framer-motion";
import type { SceneTheme } from "@/lib/animation/scene-themes";

interface SceneBackgroundProps {
  theme: SceneTheme;
  sceneKey: string;
}

export function SceneBackground({ theme, sceneKey }: SceneBackgroundProps) {
  const isDark = theme.mood === "calm" || theme.mood === "magical";

  return (
    <motion.div
      key={sceneKey}
      className={`absolute inset-0 bg-gradient-to-b ${theme.gradient}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {theme.elements.map((el, i) => (
        <motion.span
          key={`${sceneKey}-${i}`}
          className="absolute text-3xl sm:text-5xl select-none pointer-events-none opacity-70"
          style={{
            top: `${15 + (i * 20) % 50}%`,
            left: `${10 + (i * 30) % 75}%`,
          }}
          animate={{
            y: [0, -12, 0],
            rotate: [0, i % 2 === 0 ? 5 : -5, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + i,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        >
          {el}
        </motion.span>
      ))}

      {isDark &&
        Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 60}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.5 + Math.random() * 2, delay: Math.random() * 2 }}
          />
        ))}

      {!isDark && (
        <motion.div
          className="absolute top-[8%] right-[12%] text-5xl sm:text-6xl"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        >
          ☀️
        </motion.div>
      )}

      <div className="absolute bottom-0 left-0 right-0 h-[25%] bg-gradient-to-t from-green-600/30 to-transparent" />
    </motion.div>
  );
}
