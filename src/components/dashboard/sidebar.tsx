"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import { APP_NAME } from "@/lib/constants";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { useLanguage } from "@/components/providers/language-provider";
import { useTheme } from "@/components/providers/theme-provider";
import {
  BookOpen,
  Home,
  PlusCircle,
  Settings,
  Upload,
  Users,
  Wand2,
} from "lucide-react";

const navKeys = [
  { href: "/dashboard", key: "home" as const, icon: Home, emoji: "🏠", color: "nav-home", gradient: "from-blue-400 to-cyan-400" },
  { href: "/dashboard/create", key: "createStory" as const, icon: PlusCircle, emoji: "✨", color: "nav-create", gradient: "from-pink-400 to-rose-400" },
  { href: "/dashboard/upload-book", key: "uploadBook" as const, icon: Upload, emoji: "📚", color: "nav-upload", gradient: "from-orange-400 to-amber-400" },
  { href: "/dashboard/library", key: "library" as const, icon: BookOpen, emoji: "📖", color: "nav-library", gradient: "from-purple-400 to-violet-500" },
  { href: "/dashboard/characters", key: "characters" as const, icon: Wand2, emoji: "🎭", color: "nav-characters", gradient: "from-green-400 to-emerald-400" },
  { href: "/dashboard/children", key: "childProfiles" as const, icon: Users, emoji: "👶", color: "nav-children", gradient: "from-yellow-400 to-orange-300" },
  { href: "/dashboard/settings", key: "settings" as const, icon: Settings, emoji: "⚙️", color: "nav-settings", gradient: "from-indigo-400 to-purple-400" },
];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-purple-200 dark:border-purple-700 bg-white/80 dark:bg-purple-900/40 text-sm font-bold text-purple-700 dark:text-purple-200 hover:border-pink-300 transition-colors heading-fun"
      aria-label={isDark ? "Aydınlık mod" : "Karanlık mod"}
    >
      <span className="text-lg">{isDark ? "☀️" : "🌙"}</span>
      {isDark ? "Aydınlık Mod" : "Karanlık Mod"}
    </button>
  );
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r-2 border-purple-200/60 dark:border-purple-800/40 bg-white/80 dark:bg-purple-950/80 backdrop-blur-md h-screen sticky top-0 z-10">
      <div className="p-6 border-b-2 border-purple-100 dark:border-purple-800/40">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="text-4xl group-hover:animate-wiggle transition-transform">🪺</span>
          <div>
            <span className="heading-fun text-xl rainbow-text-warm block leading-tight">
              {APP_NAME}
            </span>
            <span className="text-xs text-purple-500 dark:text-purple-300">✨ Hikaye Dünyası</span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1.5">
        {navKeys.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all heading-fun",
                isActive
                  ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg shadow-purple-300/30 scale-[1.02]`
                  : "text-purple-700 dark:text-purple-200 hover:bg-purple-50 dark:hover:bg-purple-900/40"
              )}
            >
              <span className="text-lg">{item.emoji}</span>
              {t.sidebar[item.key]}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t-2 border-purple-100 dark:border-purple-800/40 space-y-3">
        <LanguageSwitcher className="w-full justify-center" />
        <ThemeToggle />
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 dark:from-purple-900/30 dark:to-pink-900/20">
          <UserButton />
          <div className="text-sm">
            <p className="font-bold text-purple-900 dark:text-white heading-fun">{t.sidebar.myAccount}</p>
            <p className="text-purple-500 text-xs">🌟 {t.sidebar.freePlan}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-purple-950/90 backdrop-blur-lg border-t-2 border-purple-200 dark:border-purple-800 px-2 py-2 shadow-[0_-4px_20px_rgba(155,93,229,0.15)]">
      <div className="flex justify-around">
        {navKeys.slice(0, 5).map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href);
          const label = t.sidebar[item.key];
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 p-2 rounded-2xl text-xs font-bold transition-all",
                isActive
                  ? "text-pink-500 scale-110"
                  : "text-purple-400"
              )}
            >
              <span className="text-xl">{item.emoji}</span>
              <span className="truncate max-w-[56px] heading-fun">{label.split(" ")[0]}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
