"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { STORY_LENGTHS, VOICE_TYPES, LANGUAGES } from "@/lib/constants";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/ui/playful-background";
import { BookOpen, Loader2, Upload, FileText } from "lucide-react";
import { toast } from "sonner";

type VoiceKey = keyof typeof import("@/lib/i18n/translations/en").en.voices;
type StoryLangKey = keyof typeof import("@/lib/i18n/translations/en").en.storyLanguages;

export function UploadBookForm() {
  const router = useRouter();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [form, setForm] = useState({
    bookTitle: "",
    childName: "",
    childAge: 5,
    storyLength: 4,
    language: "TURKISH",
    voiceType: "FEMALE",
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    const valid =
      selected.type === "application/pdf" ||
      selected.type === "text/plain" ||
      selected.name.endsWith(".pdf") ||
      selected.name.endsWith(".txt");

    if (!valid) {
      toast.error(t.uploadBook.errorFormat);
      return;
    }

    if (selected.size > 10 * 1024 * 1024) {
      toast.error(t.uploadBook.errorSize);
      return;
    }

    setFile(selected);
    if (!form.bookTitle) {
      setForm((prev) => ({
        ...prev,
        bookTitle: selected.name.replace(/\.[^.]+$/, ""),
      }));
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      toast.error(t.uploadBook.errorFile);
      return;
    }

    setLoading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("childAge", String(form.childAge));
      body.append("childName", form.childName);
      body.append("language", form.language);
      body.append("voiceType", form.voiceType);
      body.append("storyLength", String(form.storyLength));
      body.append("bookTitle", form.bookTitle);

      const res = await fetch("/api/books/animate", {
        method: "POST",
        body,
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || t.uploadBook.error);
      }

      const data = await res.json();
      toast.success(t.uploadBook.success);
      router.push(`/dashboard/watch/${data.storyId}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.uploadBook.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <PageHeader emoji="📚" title={t.uploadBook.title} subtitle={t.uploadBook.subtitle} />

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">{t.uploadBook.uploadSection}</CardTitle>
          </CardHeader>
          <CardContent>
            <label
              className={cn(
                "flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-2xl cursor-pointer transition-colors",
                file
                  ? "border-violet-400 bg-violet-50 dark:bg-violet-950/20"
                  : "border-gray-300 dark:border-gray-700 hover:border-violet-400 hover:bg-gray-50 dark:hover:bg-gray-900"
              )}
            >
              <input
                type="file"
                accept=".pdf,.txt,application/pdf,text/plain"
                className="hidden"
                onChange={handleFileChange}
              />
              {file ? (
                <>
                  <FileText className="h-12 w-12 text-violet-500 mb-3" />
                  <p className="font-medium text-gray-900 dark:text-white">{file.name}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {(file.size / 1024).toFixed(0)} KB
                  </p>
                </>
              ) : (
                <>
                  <Upload className="h-12 w-12 text-gray-400 mb-3" />
                  <p className="font-medium text-gray-700 dark:text-gray-300">
                    {t.uploadBook.dropzone}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{t.uploadBook.formats}</p>
                </>
              )}
            </label>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">{t.uploadBook.settingsSection}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t.uploadBook.bookTitle}
              </label>
              <Input
                value={form.bookTitle}
                onChange={(e) => setForm({ ...form, bookTitle: e.target.value })}
                placeholder={t.uploadBook.bookTitlePlaceholder}
                className="mt-1"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t.create.childName}
                </label>
                <Input
                  value={form.childName}
                  onChange={(e) => setForm({ ...form, childName: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t.create.childAge}
                </label>
                <Input
                  type="number"
                  min={2}
                  max={10}
                  value={form.childAge}
                  onChange={(e) =>
                    setForm({ ...form, childAge: parseInt(e.target.value) || 5 })
                  }
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t.create.storyLength}
              </label>
              <div className="flex gap-2 mt-2 flex-wrap">
                {STORY_LENGTHS.map((len) => (
                  <button
                    key={len.value}
                    type="button"
                    onClick={() => setForm({ ...form, storyLength: len.value })}
                    className={cn(
                      "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                      form.storyLength === len.value
                        ? "bg-violet-500 text-white"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                    )}
                  >
                    {len.value} {t.dashboard.min}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t.create.language}
              </label>
              <div className="flex gap-2 mt-2 flex-wrap">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => setForm({ ...form, language: lang.id })}
                    className={cn(
                      "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                      form.language === lang.id
                        ? "bg-violet-500 text-white"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                    )}
                  >
                    {lang.flag} {t.storyLanguages[lang.id as StoryLangKey]}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t.create.narrationVoice}
              </label>
              <div className="flex gap-2 mt-2 flex-wrap">
                {VOICE_TYPES.map((voice) => (
                  <button
                    key={voice.id}
                    type="button"
                    onClick={() => setForm({ ...form, voiceType: voice.id })}
                    className={cn(
                      "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                      form.voiceType === voice.id
                        ? "bg-violet-500 text-white"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                    )}
                  >
                    {voice.icon} {t.voices[voice.id as VoiceKey]}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-sm text-amber-800 dark:text-amber-200 mb-6">
          {t.uploadBook.timeNote}
        </div>

        <Button
          size="lg"
          className="w-full rounded-2xl h-14 text-lg"
          onClick={handleSubmit}
          disabled={loading || !file}
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              {t.uploadBook.generating}
            </>
          ) : (
            <>
              <BookOpen className="h-5 w-5 mr-2" />
              {t.uploadBook.generate}
            </>
          )}
        </Button>
      </motion.div>
    </div>
  );
}
