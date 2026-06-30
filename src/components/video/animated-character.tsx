"use client";

import { motion, type TargetAndTransition } from "framer-motion";
import type { SceneCharacter, CharacterProfile } from "@/types";
import {
  getCharacterAnimation,
  resolveCharacterVisual,
} from "@/lib/animation/scene-themes";

const positionMap = {
  left: "15%",
  center: "50%",
  right: "85%",
};

const animationVariants: Record<string, TargetAndTransition> = {
  bounce: {
    y: [0, -20, 0],
    transition: { repeat: Infinity, duration: 1.2, ease: "easeInOut" },
  },
  hop: {
    y: [0, -35, 0, -15, 0],
    x: [0, 5, 0, -5, 0],
    transition: { repeat: Infinity, duration: 1.5 },
  },
  wave: {
    rotate: [0, 15, -15, 15, 0],
    transition: { repeat: Infinity, duration: 1.8 },
  },
  brush: {
    x: [0, 8, -8, 8, 0],
    rotate: [0, 5, -5, 0],
    transition: { repeat: Infinity, duration: 0.8 },
  },
  pulse: {
    scale: [1, 1.08, 1],
    transition: { repeat: Infinity, duration: 0.9 },
  },
  wiggle: {
    rotate: [0, -5, 5, -5, 0],
    transition: { repeat: Infinity, duration: 1.2 },
  },
  pop: {
    scale: [1, 1.2, 1],
    transition: { repeat: Infinity, duration: 1.5 },
  },
  sway: {
    x: [0, 6, -6, 0],
    transition: { repeat: Infinity, duration: 2.5, ease: "easeInOut" },
  },
  float: {
    y: [0, -8, 0],
    transition: { repeat: Infinity, duration: 2, ease: "easeInOut" },
  },
  run: {
    x: [0, 20, 0],
    transition: { repeat: Infinity, duration: 0.6 },
  },
  stretch: {
    scaleY: [1, 1.15, 1],
    y: [0, -10, 0],
    transition: { repeat: Infinity, duration: 2 },
  },
  dance: {
    rotate: [0, -10, 10, -10, 0],
    y: [0, -15, 0, -10, 0],
    transition: { repeat: Infinity, duration: 1.2 },
  },
  droop: {
    y: [0, 5, 0],
    transition: { repeat: Infinity, duration: 2 },
  },
};

interface AnimatedCharacterProps {
  character: SceneCharacter;
  profiles: CharacterProfile[];
  isDark?: boolean;
}

export function AnimatedCharacter({ character, profiles }: AnimatedCharacterProps) {
  const visual = resolveCharacterVisual(character.name, profiles);
  const animType = getCharacterAnimation(character.action, character.emotion);
  const anim = animationVariants[animType] || animationVariants.bounce;
  const left = positionMap[character.position] || positionMap.center;

  return (
    <motion.div
      className="absolute bottom-[18%] -translate-x-1/2 flex flex-col items-center"
      style={{ left }}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
    >
      <motion.div animate={anim} className="flex flex-col items-center">
      <div
        className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br ${visual.color} shadow-xl flex items-center justify-center border-4 border-white/60`}
      >
        <span className="text-4xl sm:text-5xl select-none">{visual.emoji}</span>
        {character.emotion === "happy" && (
          <motion.span
            className="absolute -top-2 -right-2 text-lg"
            animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            ✨
          </motion.span>
        )}
      </div>
      <div className="mt-2 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-semibold whitespace-nowrap">
        {character.name}
      </div>
      <motion.div
        className="absolute -bottom-1 w-16 h-3 bg-black/20 rounded-full blur-sm"
        animate={{ scaleX: [1, 0.8, 1] }}
        transition={{ repeat: Infinity, duration: animType === "hop" ? 0.75 : 1.2 }}
      />
      </motion.div>
    </motion.div>
  );
}
