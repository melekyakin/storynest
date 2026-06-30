"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { STORY_LENGTHS, STORY_TEMPLATES, VOICE_TYPES, LANGUAGES, LEARNING_GOALS } from "@/lib/constants";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/ui/playful-background";
import { Loader2, Shield, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useMounted } from "@/hooks/use-mounted";

type LearningGoalKey = keyof typeof import("@/lib/i18n/translations/en").en.learningGoals;
type VoiceKey = keyof typeof import("@/lib/i18n/translations/en").en.voices;
type StoryLangKey = keyof typeof import("@/lib/i18n/translations/en").en.storyLanguages;

const goalIdToKey: Record<string, LearningGoalKey> = {
  colors: "colors",
  numbers: "numbers",
  english: "english",
  alphabet: "alphabet",
  shapes: "shapes",
  manners: "manners",
  emotional: "emotional",
  memory: "memory",
  "problem-solving": "problemSolving",
  creativity: "creativity",
};

export function CreateStoryForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateSlug = searchParams.get("template");
  const { t, locale } = useLanguage();
  const mounted = useMounted();

  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    prompt: "",
    childName: "",
    childAge: 5,
    characters: "",
    educationalGoal: "",
    moralLesson: "",
    storyLength: 4,
    language: "TURKISH",
    voiceType: "FEMALE",
    learningGoals: [] as string[],
    templateCategory: "",
  });

  useEffect(() => {
    if (templateSlug) {
      setForm((prev) => ({ ...prev, templateCategory: templateSlug }));
    }
  }, [templateSlug]);

  const selectedTemplate = STORY_TEMPLATES.find((tpl) => tpl.slug === form.templateCategory);

  const toggleLearningGoal = (id: string) => {
    setForm((prev) => ({
      ...prev,
      learningGoals: prev.learningGoals.includes(id)
        ? prev.learningGoals.filter((g) => g !== id)
        : [...prev.learningGoals, id],
    }));
  };

  const handleGenerate = async () => {
    if (!form.prompt && !selectedTemplate) {
      toast.error(t.create.errorPrompt);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/stories/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          characters: form.characters ? form.characters.split(",").map((c) => c.trim()) : [],
          templateCategory: selectedTemplate
            ? locale === "tr"
              ? selectedTemplate.nameTr
              : selectedTemplate.name
            : undefined,
        }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || t.create.error);
      }

      const data = await res.json();
      toast.success(t.create.success);
      router.push(`/dashboard/watch/${data.storyId}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.create.error);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) {
    return (
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-10 w-64 bg-gray-200 dark:bg-gray-800 rounded-2xl" />
          <div className="h-4 w-96 bg-gray-100 dark:bg-gray-900 rounded-xl" />
          <div className="h-64 bg-gray-100 dark:bg-gray-900 rounded-3xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <PageHeader emoji="✨" title={t.create.title} subtitle={t.create.subtitle} />

      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={cn(
              "flex-1 h-3 rounded-full transition-all",
              step >= s
                ? "bg-gradient-to-r from-pink-400 via-yellow-400 to-orange-400 shadow-sm"
                : "bg-purple-100 dark:bg-purple-900"
            )}
          />
        ))}
      </div>

      {step === 1 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <Card>
            <CardHeader><CardTitle>{t.create.step1}</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {STORY_TEMPLATES.map((template) => (
                  <button
                    key={template.slug}
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        templateCategory:
                          prev.templateCategory === template.slug ? "" : template.slug,
                      }))
                    }
                    className={cn(
                      "flex flex-col items-center gap-1 p-3 rounded-2xl border-2 transition-all",
                      form.templateCategory === template.slug
                        ? "border-pink-400 bg-gradient-to-br from-pink-50 to-yellow-50 dark:from-purple-900/40 dark:to-pink-900/20 scale-105 shadow-md"
                        : "border-purple-100 dark:border-purple-800 hover:border-pink-300 hover:bg-pink-50/50"
                    )}
                  >
                    <span className="text-2xl">{template.icon}</span>
                    <span className="text-xs font-medium text-center line-clamp-2">
                      {locale === "tr" ? template.nameTr : template.name}
                    </span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>{t.create.step2}</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                label={t.create.promptLabel}
                placeholder={t.create.promptPlaceholder}
                rows={4}
                value={form.prompt}
                onChange={(e) => setForm((prev) => ({ ...prev, prompt: e.target.value }))}
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label={t.create.childName}
                  placeholder="Lina"
                  value={form.childName}
                  onChange={(e) => setForm((prev) => ({ ...prev, childName: e.target.value }))}
                />
                <Input
                  label={t.create.childAge}
                  type="number"
                  min={2}
                  max={10}
                  value={form.childAge}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, childAge: parseInt(e.target.value) || 5 }))
                  }
                />
              </div>
              <Input
                label={t.create.characters}
                placeholder={t.create.charactersPlaceholder}
                value={form.characters}
                onChange={(e) => setForm((prev) => ({ ...prev, characters: e.target.value }))}
              />
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button size="lg" onClick={() => setStep(2)}>{t.create.nextLearning}</Button>
          </div>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <Card>
            <CardHeader><CardTitle>{t.create.step3}</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {LEARNING_GOALS.map((goal) => {
                  const key = goalIdToKey[goal.id];
                  const label = key ? t.learningGoals[key] : goal.label;
                  return (
                    <button
                      key={goal.id}
                      onClick={() => toggleLearningGoal(goal.id)}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-2xl border-2 text-sm font-medium transition-all",
                        form.learningGoals.includes(goal.id)
                          ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300"
                          : "border-gray-100 dark:border-gray-800 hover:border-violet-200"
                      )}
                    >
                      <span>{goal.icon}</span>
                      {label}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-4 pt-6">
              <Input
                label={t.create.educationalGoal}
                placeholder={t.create.educationalGoalPlaceholder}
                value={form.educationalGoal}
                onChange={(e) => setForm((prev) => ({ ...prev, educationalGoal: e.target.value }))}
              />
              <Input
                label={t.create.moralLesson}
                placeholder={t.create.moralLessonPlaceholder}
                value={form.moralLesson}
                onChange={(e) => setForm((prev) => ({ ...prev, moralLesson: e.target.value }))}
              />
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="secondary" onClick={() => setStep(1)}>{t.create.back}</Button>
            <Button size="lg" onClick={() => setStep(3)}>{t.create.nextSettings}</Button>
          </div>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <Card>
            <CardHeader><CardTitle>{t.create.step4}</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t.create.storyLength}
                </label>
                <div className="flex flex-wrap gap-2">
                  {STORY_LENGTHS.map((len) => (
                    <button
                      key={len.value}
                      onClick={() => setForm((prev) => ({ ...prev, storyLength: len.value }))}
                      className={cn(
                        "px-4 py-2 rounded-2xl border-2 text-sm font-medium transition-all",
                        form.storyLength === len.value
                          ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30"
                          : "border-gray-100 dark:border-gray-800"
                      )}
                    >
                      {locale === "tr" ? len.labelTr : len.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t.create.language}
                </label>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => setForm((prev) => ({ ...prev, language: lang.id }))}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-2xl border-2 text-sm font-medium transition-all",
                        form.language === lang.id
                          ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30"
                          : "border-gray-100 dark:border-gray-800"
                      )}
                    >
                      {lang.flag} {t.storyLanguages[lang.id as StoryLangKey]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t.create.narrationVoice}
                </label>
                <div className="flex flex-wrap gap-2">
                  {VOICE_TYPES.map((voice) => (
                    <button
                      key={voice.id}
                      onClick={() => setForm((prev) => ({ ...prev, voiceType: voice.id }))}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-2xl border-2 text-sm font-medium transition-all",
                        form.voiceType === voice.id
                          ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30"
                          : "border-gray-100 dark:border-gray-800"
                      )}
                    >
                      {voice.icon} {t.voices[voice.id as VoiceKey]}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-950/30 rounded-2xl border border-green-200 dark:border-green-800">
            <Shield className="h-6 w-6 text-green-600 shrink-0" />
            <p className="text-sm text-green-700 dark:text-green-300">{t.create.safetyNote}</p>
          </div>

          <div className="flex justify-between">
            <Button variant="secondary" onClick={() => setStep(2)}>{t.create.back}</Button>
            <Button size="lg" onClick={handleGenerate} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  {t.create.generating}
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5" />
                  {t.create.generate}
                </>
              )}
            </Button>
          </div>
          {loading && (
            <p className="text-sm text-center text-gray-500 mt-3">{t.create.generatingNote}</p>
          )}
        </motion.div>
      )}
    </div>
  );
}
