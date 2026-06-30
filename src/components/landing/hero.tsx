"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { AuthCTA } from "@/components/auth/auth-cta";
import { useLanguage } from "@/components/providers/language-provider";
import { Play, Shield, Sparkles } from "lucide-react";

const FLOATING = ["🌟", "🎈", "🦋", "🌈", "⭐", "🎨"];

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden kid-sky-bg kid-stars-bg">
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-400/25 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl animate-float" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl" />

      {FLOATING.map((emoji, i) => (
        <motion.span
          key={i}
          className="absolute text-3xl opacity-30 select-none pointer-events-none"
          style={{
            top: `${10 + (i * 14) % 70}%`,
            left: `${5 + (i * 17) % 85}%`,
          }}
          animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3 + i * 0.5, delay: i * 0.3 }}
          aria-hidden
        >
          {emoji}
        </motion.span>
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/90 dark:bg-purple-950/80 backdrop-blur rounded-full px-5 py-2.5 mb-6 border-2 border-pink-200 dark:border-pink-800 shadow-md">
            <Shield className="h-4 w-4 text-green-500" />
            <span className="text-sm font-bold text-purple-700 dark:text-pink-200 heading-fun">
              🛡️ {t.hero.badge}
            </span>
          </div>

          <h1 className="heading-fun text-4xl sm:text-5xl lg:text-6xl text-purple-900 dark:text-white leading-tight">
            {t.hero.title}{" "}
            <span className="rainbow-text block sm:inline">
              {t.hero.titleHighlight}
            </span>
          </h1>

          <p className="mt-6 text-lg text-purple-700/80 dark:text-purple-200 max-w-lg leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <AuthCTA>
              <Button size="lg">
                <Sparkles className="h-5 w-5" />
                {t.hero.cta}
              </Button>
            </AuthCTA>
            <Link href="#examples">
              <Button variant="secondary" size="lg">
                <Play className="h-5 w-5" />
                {t.hero.watchExamples}
              </Button>
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-4 text-sm text-purple-600 dark:text-purple-300">
            <div className="flex -space-x-2">
              {["🧒", "👧", "👦", "👶", "🐰"].map((emoji, i) => (
                <span
                  key={i}
                  className="w-10 h-10 rounded-full bg-white dark:bg-purple-900 border-2 border-pink-200 dark:border-pink-700 flex items-center justify-center text-lg shadow-sm animate-bounce-soft"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {emoji}
                </span>
              ))}
            </div>
            <span className="font-medium">{t.hero.trusted}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-pink-400/30 border-4 border-white dark:border-purple-700 aspect-video bg-gradient-to-br from-pink-400 via-orange-300 to-yellow-300 animate-rainbow-border p-1">
            <div className="absolute inset-1 rounded-[1.25rem] bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center text-white p-8">
              <motion.div
                animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="text-7xl mb-4"
              >
                🐰
              </motion.div>
              <p className="heading-fun text-2xl text-center">&quot;{t.hero.demoTitle}&quot;</p>
              <p className="text-pink-100 mt-2 text-center text-sm">{t.hero.demoSubtitle}</p>
              <div className="mt-6 flex gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-2 rounded-full transition-all ${i === 1 ? "w-8 bg-yellow-300" : "w-4 bg-white/40"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <motion.div
            animate={{ rotate: [0, 8, -8, 0], y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -top-5 -right-5 bg-white dark:bg-purple-900 rounded-2xl shadow-xl p-4 border-2 border-yellow-300"
          >
            <span className="text-3xl">✨</span>
            <p className="text-xs font-bold mt-1 heading-fun text-purple-700 dark:text-yellow-200">{t.hero.aiGenerated}</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
            className="absolute -bottom-5 -left-5 bg-white dark:bg-purple-900 rounded-2xl shadow-xl p-4 border-2 border-green-300"
          >
            <span className="text-3xl">🛡️</span>
            <p className="text-xs font-bold mt-1 heading-fun text-purple-700 dark:text-green-200">{t.hero.safetyChecked}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
