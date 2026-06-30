"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/components/providers/language-provider";
import {
  BookOpen,
  Mic,
  Palette,
  Shield,
  Sparkles,
  Users,
  Video,
  Wand2,
} from "lucide-react";

const featureKeys = [
  { key: "aiStory" as const, icon: Wand2, color: "from-pink-400 to-rose-500", emoji: "✨" },
  { key: "character" as const, icon: Palette, color: "from-orange-400 to-amber-500", emoji: "🎨" },
  { key: "animation" as const, icon: Video, color: "from-blue-400 to-cyan-500", emoji: "🎬" },
  { key: "safety" as const, icon: Shield, color: "from-green-400 to-emerald-500", emoji: "🛡️" },
  { key: "voice" as const, icon: Mic, color: "from-yellow-400 to-orange-400", emoji: "🎤" },
  { key: "templates" as const, icon: BookOpen, color: "from-indigo-400 to-blue-500", emoji: "📚" },
  { key: "profiles" as const, icon: Users, color: "from-teal-400 to-green-500", emoji: "👨‍👩‍👧" },
  { key: "personalization" as const, icon: Sparkles, color: "from-purple-400 to-fuchsia-500", emoji: "🌟" },
];

export function Features() {
  const { t } = useLanguage();

  return (
    <section id="features" className="py-24 kid-dots-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-5xl mb-4 block animate-bounce-soft">🎨</span>
          <h2 className="heading-fun text-3xl sm:text-4xl text-purple-900 dark:text-white">
            {t.features.title}{" "}
            <span className="rainbow-text">{t.features.titleHighlight}</span>
          </h2>
          <p className="mt-4 text-lg text-purple-600 dark:text-purple-300 max-w-2xl mx-auto">
            {t.features.subtitle}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureKeys.map((feature, i) => {
            const item = t.features.items[feature.key];
            return (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
              >
                <Card className="h-full overflow-hidden">
                  <div className={`h-1.5 bg-gradient-to-r ${feature.color}`} />
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-md`}
                      >
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                      <span className="text-2xl">{feature.emoji}</span>
                    </div>
                    <h3 className="heading-fun text-lg text-purple-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-purple-600/80 dark:text-purple-300/80 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
