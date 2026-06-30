"use client";

import Link from "next/link";
import { APP_NAME } from "@/lib/constants";
import { useLanguage } from "@/components/providers/language-provider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-br from-purple-900 via-purple-950 to-indigo-950 text-purple-200 py-16 relative overflow-hidden">
      <div className="absolute inset-0 kid-stars-bg opacity-30 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl animate-bounce-soft">🪺</span>
              <span className="heading-fun text-2xl text-white rainbow-text-warm">{APP_NAME}</span>
            </div>
            <p className="text-sm text-purple-300">{t.footer.tagline}</p>
            <div className="flex gap-2 mt-4 text-2xl">
              {["🌟", "🎨", "📚", "🎬"].map((e, i) => (
                <span key={i} className="opacity-70 hover:opacity-100 transition-opacity">{e}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 heading-fun">🎯 {t.footer.product}</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-yellow-300 transition-colors">✨ {t.nav.features}</a></li>
              <li><a href="#pricing" className="hover:text-yellow-300 transition-colors">💎 {t.nav.pricing}</a></li>
              <li><Link href="/dashboard" className="hover:text-yellow-300 transition-colors">🏠 {t.nav.dashboard}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 heading-fun">📖 {t.footer.resources}</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#faq" className="hover:text-yellow-300 transition-colors">❓ {t.nav.faq}</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">🛡️ {t.footer.safetyPolicy}</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">🎓 {t.footer.forEducators}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 heading-fun">📋 {t.footer.legal}</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-yellow-300 transition-colors">{t.footer.privacy}</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">{t.footer.terms}</a></li>
              <li><a href="#" className="hover:text-yellow-300 transition-colors">{t.footer.coppa}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-purple-700/50 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-purple-400">&copy; {new Date().getFullYear()} {APP_NAME}. {t.footer.rights}</p>
          <div className="flex gap-4 text-sm">
            <span>{t.footer.madeWith}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
