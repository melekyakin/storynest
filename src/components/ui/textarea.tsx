import { cn } from "@/lib/utils";
import { forwardRef, type TextareaHTMLAttributes } from "react";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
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
      <textarea
        id={id}
        ref={ref}
        suppressHydrationWarning
        className={cn(
          "w-full rounded-2xl border-2 border-purple-200 dark:border-purple-700 bg-white/90 dark:bg-purple-950/80 px-4 py-3 text-gray-900 dark:text-white placeholder:text-purple-300 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-300/30 transition-all resize-none",
          error && "border-red-500",
          className
        )}
        {...props}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
);
Textarea.displayName = "Textarea";

export { Textarea };
