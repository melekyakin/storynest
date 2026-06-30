"use client";

import { cn } from "@/lib/utils";

const FLOATING_ITEMS = [
  { emoji: "⭐", className: "top-[8%] left-[5%] text-2xl animate-twinkle", delay: "0s" },
  { emoji: "🌈", className: "top-[15%] right-[8%] text-3xl animate-float-slow", delay: "0.5s" },
  { emoji: "🎈", className: "top-[45%] left-[3%] text-2xl animate-float", delay: "1s" },
  { emoji: "✨", className: "top-[60%] right-[5%] text-xl animate-twinkle", delay: "1.5s" },
  { emoji: "🦋", className: "bottom-[20%] left-[8%] text-2xl animate-float-slow", delay: "0.3s" },
  { emoji: "🌟", className: "bottom-[30%] right-[10%] text-xl animate-twinkle", delay: "0.8s" },
  { emoji: "🎨", className: "top-[35%] right-[3%] text-2xl animate-wiggle", delay: "0s" },
  { emoji: "📚", className: "bottom-[10%] left-[15%] text-2xl animate-bounce-soft", delay: "0.2s" },
];

interface PlayfulBackgroundProps {
  variant?: "sky" | "dots" | "stars";
  showFloaters?: boolean;
  className?: string;
}

export function PlayfulBackground({
  variant = "sky",
  showFloaters = true,
  className,
}: PlayfulBackgroundProps) {
  const bgClass =
    variant === "dots"
      ? "kid-dots-bg"
      : variant === "stars"
        ? "kid-stars-bg kid-sky-bg"
        : "kid-sky-bg";

  return (
    <div className={cn("fixed inset-0 -z-10 overflow-hidden pointer-events-none", bgClass, className)}>
      {showFloaters &&
        FLOATING_ITEMS.map((item, i) => (
          <span
            key={i}
            className={cn("absolute opacity-40 select-none", item.className)}
            style={{ animationDelay: item.delay }}
            aria-hidden
          >
            {item.emoji}
          </span>
        ))}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-pink-300/20 blur-3xl" />
      <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-blue-300/20 blur-3xl" />
      <div className="absolute -bottom-32 right-1/4 w-72 h-72 rounded-full bg-yellow-300/20 blur-3xl" />
    </div>
  );
}

export function PageHeader({
  emoji,
  title,
  subtitle,
  children,
}: {
  emoji: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div className="flex items-start gap-4">
        <span className="text-5xl animate-bounce-soft shrink-0">{emoji}</span>
        <div>
          <h1 className="heading-fun text-2xl lg:text-3xl text-gray-900 dark:text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-base">{subtitle}</p>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}
