"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedCharacter } from "./animated-character";
import { SceneBackground } from "./scene-background";
import { speakWithBrowser, stopBrowserSpeech } from "@/lib/ai/voice";
import { playSoundEffect, resolveSfxType, playBackgroundAmbience } from "@/lib/animation/sound-effects";
import { enrichScene, type EnrichedScene } from "@/lib/animation/scene-themes";
import type { CharacterProfile, StoryScene } from "@/types";
import { cn } from "@/lib/utils";

export interface AnimationStoryData {
  title: string;
  language: string;
  scenes: StoryScene[];
  characterProfiles: CharacterProfile[];
}

interface AnimationPlayerProps {
  story: AnimationStoryData;
  playing: boolean;
  currentScene: number;
  showSubtitles: boolean;
  speed: number;
  onSceneChange: (index: number) => void;
  onProgress: (seconds: number) => void;
  onDurationUpdate: (total: number) => void;
  onPlaybackEnd: () => void;
  className?: string;
}

export function AnimationPlayer({
  story,
  playing,
  currentScene,
  showSubtitles,
  speed,
  onSceneChange,
  onProgress,
  onDurationUpdate,
  onPlaybackEnd,
  className,
}: AnimationPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sceneStartRef = useRef(0);
  const ambienceStopRef = useRef<(() => void) | null>(null);
  const [enrichedScenes, setEnrichedScenes] = useState<EnrichedScene[]>([]);
  const [audioWarning, setAudioWarning] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const scenes = story.scenes.map((s) =>
      enrichScene(s, (s as EnrichedScene).narrationAudio)
    );
    setEnrichedScenes(scenes);
    const total = scenes.reduce((acc, s) => acc + (s.duration || 15), 0);
    onDurationUpdate(total);
  }, [story.scenes, onDurationUpdate]);

  const scene = enrichedScenes[currentScene];
  const hasSceneImage = Boolean(scene?.imageUrl);

  useEffect(() => {
    setImageLoaded(false);
  }, [currentScene, scene?.imageUrl]);

  const playSceneAudio = useCallback(
    (sceneIndex: number) => {
      const s = enrichedScenes[sceneIndex];
      if (!s) return;

      stopBrowserSpeech();
      setAudioWarning(false);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }

      s.soundEffects?.forEach((fx, i) => {
        setTimeout(() => playSoundEffect(resolveSfxType(fx)), i * 200);
      });

      const onNarrationEnd = () => {
        if (sceneIndex < enrichedScenes.length - 1) {
          onSceneChange(sceneIndex + 1);
        } else {
          onPlaybackEnd();
        }
      };

      if (s.narrationAudio) {
        const audio = new Audio(s.narrationAudio);
        audio.playbackRate = speed;
        audio.onloadedmetadata = () => {
          if (audio.duration && isFinite(audio.duration)) {
            const updated = [...enrichedScenes];
            if (updated[sceneIndex]) {
              updated[sceneIndex] = {
                ...updated[sceneIndex],
                duration: Math.ceil(audio.duration / speed),
                audioDuration: audio.duration,
              };
              setEnrichedScenes(updated);
              const total = updated.reduce((acc, sc) => acc + (sc.duration || 15), 0);
              onDurationUpdate(total);
            }
          }
        };
        audio.onended = onNarrationEnd;
        audio.onerror = () => {
          setAudioWarning(true);
          speakWithBrowser(s.narration, story.language, speed, onNarrationEnd);
        };
        audio.play().catch(() => {
          setAudioWarning(true);
          speakWithBrowser(s.narration, story.language, speed, onNarrationEnd);
        });
        audioRef.current = audio;
      } else {
        setAudioWarning(true);
        speakWithBrowser(s.narration, story.language, speed, onNarrationEnd);
      }
    },
    [enrichedScenes, story.language, speed, onSceneChange, onPlaybackEnd, onDurationUpdate]
  );

  useEffect(() => {
    if (playing && enrichedScenes.length > 0) {
      sceneStartRef.current = Date.now();
      playSceneAudio(currentScene);

      if (!ambienceStopRef.current && scene) {
        ambienceStopRef.current = playBackgroundAmbience(scene.backgroundTheme.mood, 0.02);
      }

      const interval = setInterval(() => {
        let elapsed = 0;
        for (let i = 0; i < currentScene; i++) {
          elapsed += enrichedScenes[i]?.duration || 15;
        }
        const sceneElapsed = ((Date.now() - sceneStartRef.current) / 1000) * speed;
        onProgress(elapsed + sceneElapsed);
      }, 100);

      return () => clearInterval(interval);
    }

    stopBrowserSpeech();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (ambienceStopRef.current) {
      ambienceStopRef.current();
      ambienceStopRef.current = null;
    }
  }, [playing, currentScene, enrichedScenes, playSceneAudio, speed, onProgress, scene]);

  useEffect(() => {
    return () => {
      stopBrowserSpeech();
      ambienceStopRef.current?.();
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  if (!scene) {
    return (
      <div className={cn("aspect-video rounded-3xl bg-gray-200 animate-pulse", className)} />
    );
  }

  const sceneDuration = scene.duration || 15;

  return (
    <div className={cn("relative rounded-3xl overflow-hidden aspect-video shadow-2xl bg-black", className)}>
      <AnimatePresence mode="wait">
        {hasSceneImage ? (
          <motion.div
            key={`img-${currentScene}`}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1.12, x: "-3%" }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.8 },
              scale: { duration: sceneDuration, ease: "linear" },
              x: { duration: sceneDuration, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={scene.imageUrl}
              alt={scene.title}
              onLoad={() => setImageLoaded(true)}
              className={cn(
                "w-full h-full object-cover transition-opacity duration-500",
                imageLoaded ? "opacity-100" : "opacity-0"
              )}
            />
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gradient-to-br from-violet-900 to-indigo-900 animate-pulse" />
            )}
          </motion.div>
        ) : (
          <SceneBackground
            key={`bg-${currentScene}`}
            theme={scene.backgroundTheme}
            sceneKey={`scene-${currentScene}`}
          />
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 z-[5]" />

      {!hasSceneImage && (
        <div className="absolute inset-0 z-10">
          {scene.characters?.map((char, i) => (
            <AnimatedCharacter
              key={`${currentScene}-${char.name}-${i}`}
              character={char}
              profiles={story.characterProfiles}
            />
          ))}
        </div>
      )}

      <div className="absolute top-4 left-4 right-4 z-20">
        <motion.h2
          key={`title-${currentScene}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-lg sm:text-xl font-bold text-white drop-shadow-lg text-center"
        >
          {scene.title}
        </motion.h2>
      </div>

      {showSubtitles && (
        <motion.div
          key={`sub-${currentScene}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-16 left-4 right-4 z-20"
        >
          <div className="mx-auto max-w-lg px-4 py-3 rounded-2xl bg-black/60 backdrop-blur-md text-white text-center text-sm sm:text-base leading-relaxed">
            {scene.narration}
          </div>
        </motion.div>
      )}

      {audioWarning && (
        <div className="absolute top-14 left-4 right-4 z-30 flex justify-center">
          <span className="text-xs px-3 py-1 rounded-full bg-amber-500/90 text-white">
            HD ses için OPENAI_API_KEY ekleyin
          </span>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/80 to-transparent p-4">
        <div className="flex items-center justify-between text-white/80 text-xs">
          <span>{story.title}</span>
          <span>
            {currentScene + 1} / {enrichedScenes.length}
          </span>
        </div>
      </div>

      {!playing && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/25">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-xl"
          >
            <span className="text-2xl ml-1">▶</span>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export function useAnimationProgress(scenes: StoryScene[]) {
  const [progress, setProgress] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);

  const seekToScene = useCallback(
    (index: number) => {
      let elapsed = 0;
      for (let i = 0; i < index; i++) {
        elapsed += scenes[i]?.duration || 15;
      }
      setProgress(elapsed);
      return elapsed;
    },
    [scenes]
  );

  return { progress, setProgress, totalDuration, setTotalDuration, seekToScene };
}
