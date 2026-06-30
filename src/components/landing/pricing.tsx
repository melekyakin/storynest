"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PRICING } from "@/lib/constants";
import { useLanguage } from "@/components/providers/language-provider";
import { Check } from "lucide-react";
import { AuthCTA } from "@/components/auth/auth-cta";

export function Pricing() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="py-24 kid-sky-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-5xl mb-4 block">💎</span>
          <h2 className="heading-fun text-3xl sm:text-4xl text-purple-900 dark:text-white">
            {t.pricing.title}
          </h2>
          <p className="mt-4 text-lg text-purple-600 dark:text-purple-300">{t.pricing.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Card className="h-full">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{t.common.free}</h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-extrabold text-gray-900 dark:text-white">$0</span>
                  <span className="text-gray-500 ml-2">/ {t.pricing.free}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {t.pricing.freeFeatures.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                      <Check className="h-5 w-5 text-green-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <AuthCTA>
                  <Button variant="secondary" className="w-full" size="lg">
                    {t.pricing.getStartedFree}
                  </Button>
                </AuthCTA>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <Card className="h-full border-2 border-pink-400 relative overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-pink-400 via-yellow-400 to-orange-400" />
              <div className="absolute top-3 right-3 bg-gradient-to-r from-pink-500 to-orange-400 text-white text-xs font-bold px-4 py-1.5 rounded-full heading-fun shadow-md">
                ⭐ {t.pricing.mostPopular}
              </div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{t.common.premium}</h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
                    ${PRICING.premium.price}
                  </span>
                  <span className="text-gray-500 ml-2">/ {t.pricing.month}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {t.pricing.premiumFeatures.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                      <Check className="h-5 w-5 text-violet-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <AuthCTA>
                  <Button className="w-full" size="lg">{t.pricing.startPremium}</Button>
                </AuthCTA>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
