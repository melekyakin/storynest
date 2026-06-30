"use client";

import Link from "next/link";
import { SignInButton, SignUpButton, UserButton, useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { useLanguage } from "@/components/providers/language-provider";
import { APP_NAME } from "@/lib/constants";
import { Menu, X } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";
import { useState } from "react";

export function Navbar() {
  const { isSignedIn } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "#features", label: t.nav.features, emoji: "🎨" },
    { href: "#how-it-works", label: t.nav.howItWorks, emoji: "🚀" },
    { href: "#pricing", label: t.nav.pricing, emoji: "💎" },
    { href: "#faq", label: t.nav.faq, emoji: "❓" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 dark:bg-purple-950/85 backdrop-blur-lg border-b-2 border-pink-200/60 dark:border-purple-700/60">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-3xl group-hover:animate-wiggle">🪺</span>
          <span className="heading-fun text-xl rainbow-text-warm">
            {APP_NAME}
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold text-purple-600 dark:text-purple-200 hover:text-pink-500 dark:hover:text-pink-300 transition-colors heading-fun flex items-center gap-1"
            >
              <span>{link.emoji}</span>
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher />
          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="p-2 rounded-xl hover:bg-pink-100 dark:hover:bg-purple-900 transition-colors text-lg"
            aria-label={resolvedTheme === "dark" ? "Aydınlık mod" : "Karanlık mod"}
          >
            {resolvedTheme === "dark" ? "☀️" : "🌙"}
          </button>

          {isSignedIn ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">🏠 {t.nav.dashboard}</Button>
              </Link>
              <UserButton />
            </>
          ) : (
            <>
              <SignInButton mode="modal">
                <Button variant="ghost" size="sm">{t.nav.signIn}</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button size="sm">✨ {t.nav.getStarted}</Button>
              </SignUpButton>
            </>
          )}
        </div>

        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher variant="compact" />
          <button
            className="p-2 text-2xl"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6 text-purple-600" /> : <Menu className="h-6 w-6 text-purple-600" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t-2 border-pink-100 dark:border-purple-800 bg-white/95 dark:bg-purple-950/95 p-4 space-y-3">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 py-2 text-purple-700 dark:text-purple-200 font-bold heading-fun"
              onClick={() => setMobileOpen(false)}
            >
              <span>{link.emoji}</span>
              {link.label}
            </a>
          ))}
          {!isSignedIn && (
            <div className="flex gap-2 pt-2">
              <SignInButton mode="modal">
                <Button variant="secondary" size="sm" className="flex-1">{t.nav.signIn}</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button size="sm" className="flex-1">✨ {t.nav.getStarted}</Button>
              </SignUpButton>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
