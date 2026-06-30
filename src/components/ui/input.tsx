import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        ref={ref}
        suppressHydrationWarning
        className={cn(
          "w-full rounded-2xl border-2 border-purple-200 dark:border-purple-700 bg-white/90 dark:bg-purple-950/80 px-4 py-3 text-gray-900 dark:text-white placeholder:text-purple-300 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-300/30 transition-all",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
          className
        )}
        {...props}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
);
Input.displayName = "Input";

export { Input };
