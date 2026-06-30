"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { PageHeader } from "@/components/ui/playful-background";
import { STORY_TEMPLATES } from "@/lib/constants";
import { useLanguage } from "@/components/providers/language-provider";
import { BookOpen, Clock, PlusCircle, TrendingUp, Video } from "lucide-react";

const STAT_GRADIENTS = [
  "from-pink-400 to-rose-400",
  "from-blue-400 to-cyan-400",
  "from-yellow-400 to-orange-400",
  "from-green-400 to-emerald-400",
];

const STAT_EMOJIS = ["📚", "🎬", "⏰", "🌟"];

export default function DashboardPage() {
  const { t, locale } = useLanguage();

  const recentStories = locale === "tr"
    ? [
        { id: "1", title: "Lina'nın Diş Fırçalama Macerası", status: "READY", duration: 240, emoji: "🦷", color: "from-blue-300 to-cyan-400" },
        { id: "2", title: "Paylaşan Sincap", status: "READY", duration: 180, emoji: "🐿️", color: "from-orange-300 to-amber-400" },
        { id: "3", title: "Uzayda Sayılar", status: "GENERATING", duration: 0, emoji: "🚀", color: "from-purple-400 to-pink-400" },
      ]
    : [
        { id: "1", title: "Lina's Brushing Adventure", status: "READY", duration: 240, emoji: "🦷", color: "from-blue-300 to-cyan-400" },
        { id: "2", title: "The Sharing Squirrel", status: "READY", duration: 180, emoji: "🐿️", color: "from-orange-300 to-amber-400" },
        { id: "3", title: "Numbers in Space", status: "GENERATING", duration: 0, emoji: "🚀", color: "from-purple-400 to-pink-400" },
      ];

  const stats = [
    { label: t.dashboard.storiesCreated, value: "12", icon: BookOpen },
    { label: t.dashboard.videosWatched, value: "48", icon: Video },
    { label: t.dashboard.storiesToday, value: "1/3", icon: Clock },
    { label: t.dashboard.learningProgress, value: "78%", icon: TrendingUp },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <PageHeader
        emoji="👋"
        title={t.dashboard.welcome}
        subtitle={t.dashboard.welcomeSubtitle}
      >
        <div className="flex items-center gap-3">
          <LanguageSwitcher variant="compact" className="lg:hidden" />
          <Link href="/dashboard/create">
            <Button size="lg">
              <PlusCircle className="h-5 w-5" />
              {t.dashboard.createNew}
            </Button>
          </Link>
        </div>
      </PageHeader>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="overflow-hidden">
              <div className={`h-1.5 bg-gradient-to-r ${STAT_GRADIENTS[i]}`} />
              <CardContent className="p-5 flex items-center gap-4">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${STAT_GRADIENTS[i]} text-white shadow-md`}>
                  <span className="text-2xl">{STAT_EMOJIS[i]}</span>
                </div>
                <div>
                  <p className="heading-fun text-3xl text-purple-900 dark:text-white">{stat.value}</p>
                  <p className="text-sm text-purple-600 dark:text-purple-300 font-medium">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                🎬 {t.dashboard.recentStories}
              </CardTitle>
              <Link href="/dashboard/library">
                <Button variant="ghost" size="sm">{t.dashboard.viewAll} →</Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentStories.map((story) => (
                <Link
                  key={story.id}
                  href={`/dashboard/watch/${story.id}`}
                  className="flex items-center gap-4 p-4 rounded-2xl hover:bg-pink-50 dark:hover:bg-purple-900/30 transition-all hover:scale-[1.01] border-2 border-transparent hover:border-pink-200 dark:hover:border-purple-700"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${story.color} flex items-center justify-center text-3xl shadow-md`}>
                    {story.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-purple-900 dark:text-white truncate heading-fun">{story.title}</p>
                    <p className="text-sm text-purple-500">
                      {story.duration > 0
                        ? `⏱️ ${Math.floor(story.duration / 60)} ${t.dashboard.min}`
                        : `✨ ${t.dashboard.generating}`}
                    </p>
                  </div>
                  <Badge variant={story.status === "READY" ? "success" : "warning"}>
                    {story.status === "READY" ? `✅ ${t.dashboard.ready}` : `⏳ ${t.dashboard.generating}`}
                  </Badge>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                ✨ {t.dashboard.quickTemplates}
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              {STORY_TEMPLATES.slice(0, 8).map((template) => (
                <Link
                  key={template.slug}
                  href={`/dashboard/create?template=${template.slug}`}
                  className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-gradient-to-br hover:from-pink-50 hover:to-purple-50 dark:hover:from-purple-900/30 dark:hover:to-pink-900/20 transition-all hover:scale-105 text-center border-2 border-transparent hover:border-pink-200 dark:hover:border-purple-700"
                >
                  <span className="text-3xl">{template.icon}</span>
                  <span className="text-xs font-bold text-purple-700 dark:text-purple-200 line-clamp-2 heading-fun">
                    {locale === "tr" ? template.nameTr : template.name}
                  </span>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
