"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/components/providers/language-provider";

const EXAMPLE_GRADIENTS = [
  "from-blue-400 to-cyan-400",
  "from-orange-400 to-amber-400",
  "from-purple-400 to-pink-400",
  "from-indigo-400 to-violet-400",
];

export function Testimonials() {
  const { t, locale } = useLanguage();

  const examples = locale === "tr"
    ? [
        { title: "Lina'nın Diş Fırçalama Macerası", category: "Sağlık" },
        { title: "Paylaşan Sincap", category: "Sosyal" },
        { title: "Uzayda Sayılar", category: "Matematik" },
        { title: "Ay ile Uyku Vakti", category: "Uyku" },
      ]
    : [
        { title: "Lina's Brushing Adventure", category: "Health" },
        { title: "The Sharing Squirrel", category: "Social" },
        { title: "Numbers in Space", category: "Math" },
        { title: "Bedtime with Moon", category: "Bedtime" },
      ];

  const avatars = ["👩", "👨‍🏫", "👩‍⚕️"];

  return (
    <>
      <section id="examples" className="py-24 kid-dots-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-5xl mb-4 block animate-bounce-soft">🎬</span>
            <h2 className="heading-fun text-3xl sm:text-4xl text-purple-900 dark:text-white">
              {t.examples.title}
            </h2>
            <p className="mt-4 text-lg text-purple-600 dark:text-purple-300">{t.examples.subtitle}</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {examples.map((example, i) => (
              <motion.div
                key={example.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-1">
                  <div className={`aspect-video bg-gradient-to-br ${EXAMPLE_GRADIENTS[i]} flex items-center justify-center relative`}>
                    <span className="text-6xl group-hover:scale-125 transition-transform animate-bounce-soft">
                      {["🦷", "🐿️", "🚀", "🌙"][i]}
                    </span>
                    <span className="absolute bottom-2 right-2 bg-white/90 text-purple-800 text-xs font-bold px-3 py-1 rounded-full heading-fun">
                      {["4 min", "3 min", "5 min", "6 min"][i]}
                    </span>
                  </div>
                  <CardContent className="p-4">
                    <p className="font-bold text-purple-900 dark:text-white heading-fun">{example.title}</p>
                    <p className="text-sm text-purple-500">🏷️ {example.category}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 kid-sky-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-5xl mb-4 block">💬</span>
            <h2 className="heading-fun text-3xl sm:text-4xl text-purple-900 dark:text-white">
              {t.testimonials.title}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {t.testimonials.items.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <span key={j} className="text-amber-400">★</span>
                      ))}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">&quot;{item.text}&quot;</p>
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{avatars[i]}</span>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{item.name}</p>
                        <p className="text-sm text-gray-500">{item.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
