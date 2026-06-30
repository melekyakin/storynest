import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "info" | "danger" | "candy";
  className?: string;
}

const variants = {
  default: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-200 border border-purple-200 dark:border-purple-700",
  success: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-200 border border-green-200",
  warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-200 border border-yellow-300",
  info: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200 border border-blue-200",
  danger: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-200 border border-red-200",
  candy: "bg-gradient-to-r from-pink-400 to-orange-400 text-white border-0 shadow-sm",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold heading-fun",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
