"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/components/providers/language-provider";
import { PageHeader } from "@/components/ui/playful-background";
import { Copy, Pencil, Search, Trash2, Languages } from "lucide-react";
import { useState } from "react";

const CARD_GRADIENTS = [
  "from-blue-400 to-cyan-400",
  "from-orange-400 to-amber-400",
  "from-purple-400 to-pink-400",
  "from-indigo-400 to-violet-400",
];

export default function LibraryPage() {
  const { t, locale } = useLanguage();
  const [search, setSearch] = useState("");

  const demoStories = locale === "tr"
    ? [
        { id: "1", title: "Lina'nın Diş Fırçalama Macerası", category: "Sağlık", emoji: "🦷", date: t.common.today },
        { id: "2", title: "Paylaşan Sincap", category: "Sosyal", emoji: "🐿️", date: t.common.yesterday },
        { id: "3", title: "Uzayda Sayılar", category: "Matematik", emoji: "🚀", date: `3 ${t.common.daysAgo}` },
        { id: "4", title: "Ay ile Uyku Vakti", category: "Uyku", emoji: "🌙", date: `1 ${t.common.weekAgo}` },
      ]
    : [
        { id: "1", title: "Lina's Brushing Adventure", category: "Health", emoji: "🦷", date: t.common.today },
        { id: "2", title: "The Sharing Squirrel", category: "Social", emoji: "🐿️", date: t.common.yesterday },
        { id: "3", title: "Numbers in Space", category: "Math", emoji: "🚀", date: `3 ${t.common.daysAgo}` },
        { id: "4", title: "Bedtime with Moon", category: "Bedtime", emoji: "🌙", date: `1 ${t.common.weekAgo}` },
      ];

  const filtered = demoStories.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <PageHeader
        emoji="📚"
        title={t.library.title}
        subtitle={`${demoStories.length} ${t.library.storiesCount}`}
      >
        <Link href="/dashboard/create">
          <Button>✨ {t.library.createNew}</Button>
        </Link>
      </PageHeader>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <Input
          placeholder={t.library.search}
          className="pl-12"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((story, i) => (
          <Card key={story.id} className="overflow-hidden hover:shadow-xl transition-all group hover:-translate-y-1">
            <Link href={`/dashboard/watch/${story.id}`}>
              <div className={`aspect-video bg-gradient-to-br ${CARD_GRADIENTS[i % CARD_GRADIENTS.length]} flex items-center justify-center relative`}>
                <span className="text-6xl group-hover:scale-125 transition-transform">{story.emoji}</span>
                <Badge className="absolute top-3 right-3" variant="candy">✅ {t.dashboard.ready}</Badge>
              </div>
            </Link>
            <CardContent className="p-4">
              <Link href={`/dashboard/watch/${story.id}`}>
                <h3 className="font-bold text-purple-900 dark:text-white hover:text-pink-500 transition-colors heading-fun">
                  {story.title}
                </h3>
              </Link>
              <div className="flex items-center gap-2 mt-1 text-sm text-purple-500">
                <span>🏷️ {story.category}</span>
                <span>·</span>
                <span>📅 {story.date}</span>
              </div>
              <div className="flex items-center gap-1 mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                <Button variant="ghost" size="sm" title={t.library.edit}><Pencil className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" title={t.library.duplicate}><Copy className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" title={t.library.translate}><Languages className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" title={t.library.delete} className="text-red-500"><Trash2 className="h-4 w-4" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
