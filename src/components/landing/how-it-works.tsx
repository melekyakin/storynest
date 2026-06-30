"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/providers/language-provider";

const stepEmojis = ["✍️", "🤖", "🎬"];
const stepColors = [
  "from-pink-400 to-rose-400",
  "from-blue-400 to-cyan-400",
  "from-yellow-400 to-orange-400",
];
const stepKeys = ["step1", "step2", "step3"] as const;

export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="py-24 kid-sky-bg relative overflow-hidden">
      <div className="absolute top-10 right-10 text-6xl opacity-20 animate-float">🚀</div>
      <div className="absolute bottom-10 left-10 text-5xl opacity-20 animate-wiggle">💡</div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-5xl mb-4 block">🪄</span>
          <h2 className="heading-fun text-3xl sm:text-4xl text-purple-900 dark:text-white">
            {t.howItWorks.title}
          </h2>
          <p className="mt-4 text-lg text-purple-600 dark:text-purple-300">{t.howItWorks.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {stepKeys.map((key, i) => {
            const step = t.howItWorks.steps[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                {i < stepKeys.length - 1 && (
                  <div className="hidden md:block absolute top-14 left-[60%] w-[80%] h-1 rounded-full bg-gradient-to-r from-pink-300 via-yellow-300 to-blue-300 opacity-60" />
                )}
                <div className={`inline-flex items-center justify-center w-28 h-28 rounded-3xl bg-gradient-to-br ${stepColors[i]} shadow-xl mb-6 border-4 border-white dark:border-purple-800`}>
                  <span className="text-5xl">{stepEmojis[i]}</span>
                </div>
                <span className="inline-block px-4 py-1 rounded-full bg-pink-100 dark:bg-purple-900 text-sm font-bold text-pink-600 dark:text-pink-300 heading-fun">
                  {t.common.step} 0{i + 1}
                </span>
                <h3 className="heading-fun text-xl text-purple-900 dark:text-white mt-3 mb-3">
                  {step.title}
                </h3>
                <p className="text-purple-600/80 dark:text-purple-300/80 leading-relaxed">{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
