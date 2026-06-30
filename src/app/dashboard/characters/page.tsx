"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { VOICE_TYPES } from "@/lib/constants";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";
import { Plus, Wand2 } from "lucide-react";
import { toast } from "sonner";

type VoiceKey = keyof typeof import("@/lib/i18n/translations/en").en.voices;

export default function CharactersPage() {
  const { t, locale } = useLanguage();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    type: "human",
    hair: "",
    clothes: "",
    personality: "",
    voice: "FEMALE",
  });

  const demoCharacters = locale === "tr"
    ? [
        { id: "1", name: "Pamuk", type: "animal", emoji: "🐰", personality: "Neşeli, yardımsever" },
        { id: "2", name: "Lina", type: "human", emoji: "👧", personality: "Meraklı, oyuncu" },
      ]
    : [
        { id: "1", name: "Cotton", type: "animal", emoji: "🐰", personality: "Cheerful, helpful" },
        { id: "2", name: "Lina", type: "human", emoji: "👧", personality: "Curious, playful" },
      ];

  const typeLabels = locale === "tr"
    ? { human: "insan", animal: "hayvan", fantasy: "fantastik" }
    : { human: "human", animal: "animal", fantasy: "fantasy" };

  const handleCreate = () => {
    if (!form.name) {
      toast.error(t.characters.errorName);
      return;
    }
    toast.success(t.characters.success);
    setShowForm(false);
    setForm({ name: "", type: "human", hair: "", clothes: "", personality: "", voice: "FEMALE" });
  };

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Wand2 className="h-8 w-8 text-violet-600" />
            {t.characters.title}
          </h1>
          <p className="text-gray-500 mt-1">{t.characters.subtitle}</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="h-5 w-5" />
          {t.characters.newCharacter}
        </Button>
      </div>

      {showForm && (
        <Card className="mb-8">
          <CardHeader><CardTitle>{t.characters.createTitle}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label={t.characters.name} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Pamuk" />
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t.characters.type}</label>
                <div className="flex gap-2">
                  {(["human", "animal", "fantasy"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setForm({ ...form, type })}
                      className={cn(
                        "px-4 py-2 rounded-2xl border-2 text-sm capitalize",
                        form.type === type ? "border-violet-500 bg-violet-50" : "border-gray-200"
                      )}
                    >
                      {typeLabels[type]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label={t.characters.hair} value={form.hair} onChange={(e) => setForm({ ...form, hair: e.target.value })} placeholder={t.characters.hairPlaceholder} />
              <Input label={t.characters.clothes} value={form.clothes} onChange={(e) => setForm({ ...form, clothes: e.target.value })} placeholder={t.characters.clothesPlaceholder} />
            </div>
            <Input label={t.characters.personality} value={form.personality} onChange={(e) => setForm({ ...form, personality: e.target.value })} placeholder={t.characters.personalityPlaceholder} />
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t.characters.voice}</label>
              <div className="flex flex-wrap gap-2">
                {VOICE_TYPES.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setForm({ ...form, voice: v.id })}
                    className={cn(
                      "px-3 py-1.5 rounded-xl border-2 text-sm",
                      form.voice === v.id ? "border-violet-500 bg-violet-50" : "border-gray-200"
                    )}
                  >
                    {v.icon} {t.voices[v.id as VoiceKey]}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <Button onClick={handleCreate}>{t.characters.create}</Button>
              <Button variant="secondary" onClick={() => setShowForm(false)}>{t.characters.cancel}</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {demoCharacters.map((char) => (
          <Card key={char.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center text-3xl">
                {char.emoji}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">{char.name}</h3>
                <p className="text-sm text-gray-500 capitalize">{typeLabels[char.type as keyof typeof typeLabels]}</p>
                <p className="text-sm text-gray-400">{char.personality}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
