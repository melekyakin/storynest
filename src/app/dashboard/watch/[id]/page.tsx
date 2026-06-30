"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimationPlayer } from "@/components/video/animation-player";
import { useLanguage } from "@/components/providers/language-provider";
import type { CharacterProfile, StoryScene } from "@/types";
import {
  ArrowLeft,
  Download,
  Heart,
  Maximize,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import { cn, formatDuration } from "@/lib/utils";

interface StoryData {
  title: string;
  fullStory: string;
  educationalGoal: string;
  moralLesson: string;
  language: string;
  scenes: StoryScene[];
  characterProfiles: CharacterProfile[];
  safetyScore: number;
}

function getDemoStoryData(locale: string): StoryData {
  if (locale === "tr") {
    return {
      title: "Lina ve Diş Fırçalama Macerası",
      fullStory: "Diş fırçalama hakkında harika bir hikaye...",
      educationalGoal: "Diş fırçalamanın neden önemli olduğunu öğren",
      moralLesson: "Vücudumuza iyi bakmak bizi sağlıklı tutar",
      language: "TURKISH",
      safetyScore: 100,
      characterProfiles: [
        { name: "Lina", type: "human", description: "5 yaşında kız", personality: "Meraklı", appearance: "Kırmızı elbise", voiceSuggestion: "FEMALE" },
        { name: "Pamuk", type: "animal", description: "Tavşan", personality: "Neşeli", appearance: "Beyaz tüylü", voiceSuggestion: "ANIMAL" },
      ],
      scenes: [
        {
          id: 1, title: "Sabah Uyanış", narration: "Lina uyandı ve güneşin içeri süzüldüğünü gördü.",
          background: "Renkli çocuk odası, sabah güneşi", duration: 15,
          characters: [{ name: "Lina", position: "center", action: "stretching", emotion: "sleepy" }],
          cameraAngle: "medium", emotions: {}, animationInstructions: "", soundEffects: ["birds chirping"],
        },
        {
          id: 2, title: "Pamuk Geliyor", narration: "Kapı çaldı. Pamuk tavşan gülümseyerek içeri girdi.",
          background: "Çocuk odası kapısı", duration: 20,
          characters: [
            { name: "Lina", position: "left", action: "waving", emotion: "happy" },
            { name: "Pamuk", position: "right", action: "hopping in", emotion: "excited" },
          ],
          cameraAngle: "wide", emotions: {}, animationInstructions: "", soundEffects: ["door knock"],
        },
        {
          id: 3, title: "Diş Fırçalama", narration: "Lina ve Pamuk birlikte dişlerini fırçaladılar. Dişler parladı!",
          background: "Banyo, renkli diş fırçaları", duration: 25,
          characters: [
            { name: "Lina", position: "center", action: "brushing teeth", emotion: "happy" },
            { name: "Pamuk", position: "right", action: "brushing", emotion: "happy" },
          ],
          cameraAngle: "close-up", emotions: {}, animationInstructions: "", soundEffects: ["brushing sounds", "sparkle"],
        },
        {
          id: 4, title: "Mutlu Son", narration: "Lina artık diş fırçalamayı çok seviyor!",
          background: "Park, güneşli gün", duration: 20,
          characters: [
            { name: "Lina", position: "center", action: "smiling big", emotion: "happy" },
            { name: "Pamuk", position: "right", action: "thumbs up", emotion: "happy" },
          ],
          cameraAngle: "wide", emotions: {}, animationInstructions: "", soundEffects: ["cheering"],
        },
      ],
    };
  }

  return {
    title: "Lina's Brushing Adventure",
    fullStory: "A wonderful story about brushing teeth...",
    educationalGoal: "Learn why brushing teeth is important",
    moralLesson: "Taking care of our body keeps us healthy",
    language: "ENGLISH",
    safetyScore: 100,
    characterProfiles: [
      { name: "Lina", type: "human", description: "5 year old girl", personality: "Curious", appearance: "Red dress", voiceSuggestion: "FEMALE" },
      { name: "Cotton", type: "animal", description: "Rabbit", personality: "Cheerful", appearance: "White fur", voiceSuggestion: "ANIMAL" },
    ],
    scenes: [
      {
        id: 1, title: "Morning Wake Up", narration: "Lina woke up and saw the sunshine streaming in.",
        background: "Colorful bedroom, morning light", duration: 15,
        characters: [{ name: "Lina", position: "center", action: "stretching", emotion: "sleepy" }],
        cameraAngle: "medium", emotions: {}, animationInstructions: "", soundEffects: ["birds chirping"],
      },
      {
        id: 2, title: "Cotton Arrives", narration: "There was a knock. Cotton the rabbit hopped in with a smile.",
        background: "Bedroom door", duration: 20,
        characters: [
          { name: "Lina", position: "left", action: "waving", emotion: "happy" },
          { name: "Cotton", position: "right", action: "hopping in", emotion: "excited" },
        ],
        cameraAngle: "wide", emotions: {}, animationInstructions: "", soundEffects: ["door knock"],
      },
      {
        id: 3, title: "Brushing Time", narration: "They brushed their teeth together. The teeth sparkled!",
        background: "Bathroom with colorful toothbrushes", duration: 25,
        characters: [
          { name: "Lina", position: "center", action: "brushing teeth", emotion: "happy" },
          { name: "Cotton", position: "right", action: "brushing", emotion: "happy" },
        ],
        cameraAngle: "close-up", emotions: {}, animationInstructions: "", soundEffects: ["brushing sounds", "sparkle"],
      },
      {
        id: 4, title: "Happy Ending", narration: "Lina now loves brushing teeth every day!",
        background: "Sunny park", duration: 20,
        characters: [
          { name: "Lina", position: "center", action: "smiling big", emotion: "happy" },
          { name: "Cotton", position: "right", action: "thumbs up", emotion: "happy" },
        ],
        cameraAngle: "wide", emotions: {}, animationInstructions: "", soundEffects: ["cheering"],
      },
    ],
  };
}

export default function WatchPage() {
  const params = useParams();
  const { t, locale } = useLanguage();
  const [story, setStory] = useState<StoryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [currentScene, setCurrentScene] = useState(0);
  const [progress, setProgress] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const playerContainerRef = useCallback((node: HTMLDivElement | null) => {
    if (node && isFullscreen) {
      node.requestFullscreen?.().catch(() => {});
    }
  }, [isFullscreen]);

  useEffect(() => {
    async function fetchStory() {
      try {
        const res = await fetch(`/api/stories/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setStory(data);
        } else {
          setStory(getDemoStoryData(locale));
        }
      } catch {
        setStory(getDemoStoryData(locale));
      } finally {
        setLoading(false);
      }
    }
    fetchStory();
  }, [params.id, locale]);

  const seekToScene = (index: number) => {
    if (!story) return;
    let elapsed = 0;
    for (let i = 0; i < index; i++) {
      elapsed += story.scenes[i]?.duration || 15;
    }
    setProgress(elapsed);
    setCurrentScene(index);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse text-gray-500">{t.watch.loading}</div>
      </div>
    );
  }

  if (!story) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">{t.watch.notFound}</p>
        <Link href="/dashboard/library"><Button className="mt-4">{t.watch.backToLibrary}</Button></Link>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-8 max-w-5xl mx-auto">
      <Link href="/dashboard/library" className="inline-flex items-center gap-2 text-gray-500 hover:text-violet-600 mb-6">
        <ArrowLeft className="h-4 w-4" />
        {t.watch.backToLibrary}
      </Link>

      <div ref={playerContainerRef} className="mb-4">
        <AnimationPlayer
          story={{
            title: story.title,
            language: story.language,
            scenes: story.scenes,
            characterProfiles: story.characterProfiles || [],
          }}
          playing={playing}
          currentScene={currentScene}
          showSubtitles={showSubtitles}
          speed={speed}
          onSceneChange={setCurrentScene}
          onProgress={setProgress}
          onDurationUpdate={setTotalDuration}
          onPlaybackEnd={() => setPlaying(false)}
          className="mb-2"
        />

        <div className="px-2 mt-2">
          <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full">
            <div
              className="h-full bg-violet-500 rounded-full transition-all"
              style={{ width: `${totalDuration > 0 ? (progress / totalDuration) * 100 : 0}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>{formatDuration(Math.floor(progress))}</span>
            <span>{formatDuration(totalDuration)}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mb-6">
        <Button variant="ghost" size="icon" onClick={() => seekToScene(Math.max(0, currentScene - 1))}>
          <SkipBack className="h-5 w-5" />
        </Button>
        <Button
          size="icon"
          className="h-14 w-14 rounded-full"
          onClick={() => {
            if (!playing && currentScene === story.scenes.length - 1 && progress >= totalDuration - 1) {
              seekToScene(0);
            }
            setPlaying(!playing);
          }}
        >
          {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-0.5" />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => seekToScene(Math.min(story.scenes.length - 1, currentScene + 1))}
        >
          <SkipForward className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
        <Button variant="secondary" size="sm" onClick={() => setShowSubtitles(!showSubtitles)}>
          {showSubtitles ? t.watch.ccOn : t.watch.ccOff}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setSpeed(speed === 1 ? 0.85 : speed === 0.85 ? 1.15 : 1)}
        >
          {speed}x {t.watch.speed}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
          <Maximize className="h-4 w-4" /> {t.watch.fullscreen}
        </Button>
        <Button variant="secondary" size="sm">
          <Download className="h-4 w-4" /> {t.watch.download}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsFavorite(!isFavorite)}
          className={cn(isFavorite && "text-red-500")}
        >
          <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
          {t.watch.favorite}
        </Button>
        <Button variant="secondary" size="sm" onClick={() => setPlaying(true)}>
          <Volume2 className="h-4 w-4" /> {t.watch.audio}
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{story.title}</h3>
            <div className="flex gap-2 mb-4 flex-wrap">
              <Badge variant="success">{t.watch.safety}: {story.safetyScore}%</Badge>
              <Badge>{story.scenes.length} {t.watch.scenes}</Badge>
              <Badge variant="info">🎬 Animasyon</Badge>
              <Badge variant="info">🔊 Sesli Anlatım</Badge>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{story.fullStory}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-4">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{t.watch.educationalGoal}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{story.educationalGoal}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">{t.watch.moralLesson}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{story.moralLesson}</p>
            </div>
            {story.characterProfiles?.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Karakterler</h4>
                <div className="flex flex-wrap gap-2">
                  {story.characterProfiles.map((c) => (
                    <span key={c.name} className="px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-sm">
                      {c.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{t.watch.scenes}</h4>
              <div className="space-y-2">
                {story.scenes.map((scene, i) => (
                  <button
                    key={scene.id}
                    onClick={() => { seekToScene(i); setPlaying(true); }}
                    className={cn(
                      "w-full text-left p-3 rounded-xl text-sm transition-colors",
                      currentScene === i
                        ? "bg-violet-50 dark:bg-violet-950/30 text-violet-700"
                        : "hover:bg-gray-50 dark:hover:bg-gray-800"
                    )}
                  >
                    <span className="font-medium">{scene.id}. {scene.title}</span>
                    <span className="text-gray-400 ml-2">({scene.duration}s)</span>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
