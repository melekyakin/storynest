"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LANGUAGES, LEARNING_GOALS } from "@/lib/constants";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";
import { Plus, Users } from "lucide-react";
import { toast } from "sonner";

type LearningGoalKey = keyof typeof import("@/lib/i18n/translations/en").en.learningGoals;
type StoryLangKey = keyof typeof import("@/lib/i18n/translations/en").en.storyLanguages;

const goalIdToKey: Record<string, LearningGoalKey> = {
  colors: "colors", numbers: "numbers", english: "english", alphabet: "alphabet",
  shapes: "shapes", manners: "manners", emotional: "emotional", memory: "memory",
  "problem-solving": "problemSolving", creativity: "creativity",
};

export default function ChildrenPage() {
  const { t, locale } = useLanguage();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "", age: 5, interests: "", language: "TURKISH", learningGoals: [] as string[],
  });

  const demoProfiles = locale === "tr"
    ? [{ id: "1", name: "Lina", age: 5, interests: ["hayvanlar", "resim"], language: "TURKISH", emoji: "👧" }]
    : [{ id: "1", name: "Lina", age: 5, interests: ["animals", "drawing"], language: "TURKISH", emoji: "👧" }];

  const handleCreate = () => {
    if (!form.name) { toast.error(t.children.errorName); return; }
    toast.success(t.children.success);
    setShowForm(false);
  };

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Users className="h-8 w-8 text-violet-600" />
            {t.children.title}
          </h1>
          <p className="text-gray-500 mt-1">{t.children.subtitle}</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="h-5 w-5" />
          {t.children.addChild}
        </Button>
      </div>

      {showForm && (
        <Card className="mb-8">
          <CardHeader><CardTitle>{t.children.newProfile}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label={t.children.name} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input label={t.children.age} type="number" min={2} max={10} value={form.age} onChange={(e) => setForm({ ...form, age: parseInt(e.target.value) || 5 })} />
            </div>
            <Input label={t.children.interests} placeholder={t.children.interestsPlaceholder} value={form.interests} onChange={(e) => setForm({ ...form, interests: e.target.value })} />
            <div>
              <label className="block text-sm font-medium mb-2">{t.children.preferredLanguage}</label>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((lang) => (
                  <button key={lang.id} onClick={() => setForm({ ...form, language: lang.id })}
                    className={cn("px-3 py-1.5 rounded-xl border-2 text-sm", form.language === lang.id ? "border-violet-500 bg-violet-50" : "border-gray-200")}>
                    {lang.flag} {t.storyLanguages[lang.id as StoryLangKey]}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">{t.children.learningGoals}</label>
              <div className="flex flex-wrap gap-2">
                {LEARNING_GOALS.map((goal) => {
                  const key = goalIdToKey[goal.id];
                  return (
                    <button key={goal.id}
                      onClick={() => setForm({ ...form, learningGoals: form.learningGoals.includes(goal.id) ? form.learningGoals.filter((g) => g !== goal.id) : [...form.learningGoals, goal.id] })}
                      className={cn("px-3 py-1.5 rounded-xl border-2 text-sm", form.learningGoals.includes(goal.id) ? "border-violet-500 bg-violet-50" : "border-gray-200")}>
                      {goal.icon} {key ? t.learningGoals[key] : goal.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex gap-3">
              <Button onClick={handleCreate}>{t.children.save}</Button>
              <Button variant="secondary" onClick={() => setShowForm(false)}>{t.children.cancel}</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {demoProfiles.map((child) => (
          <Card key={child.id}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">{child.emoji}</span>
                <div>
                  <h3 className="text-xl font-bold">{child.name}</h3>
                  <p className="text-gray-500">{child.age} {t.children.yearsOld}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">{t.children.interestsLabel}:</span> {child.interests.join(", ")}</p>
                <p><span className="font-medium">{t.children.languageLabel}:</span> {t.storyLanguages[child.language as StoryLangKey]}</p>
              </div>
              <Button variant="secondary" size="sm" className="mt-4">{t.children.edit}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
