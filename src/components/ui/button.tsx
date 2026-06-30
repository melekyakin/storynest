import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { forwardRef, type ButtonHTMLAttributes } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-2xl font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer btn-bounce heading-fun",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white hover:from-pink-600 hover:via-orange-500 hover:to-yellow-500 shadow-lg shadow-pink-400/30 hover:shadow-pink-400/50 hover:-translate-y-0.5",
        secondary:
          "bg-white dark:bg-purple-950 text-purple-800 dark:text-purple-100 border-2 border-purple-200 dark:border-purple-700 hover:border-pink-400 hover:bg-pink-50 dark:hover:bg-purple-900 shadow-md shadow-purple-100/50",
        ghost:
          "hover:bg-pink-100 dark:hover:bg-purple-900/50 text-pink-600 dark:text-pink-300",
        outline:
          "border-2 border-pink-400 text-pink-600 dark:text-pink-300 hover:bg-pink-50 dark:hover:bg-purple-900/50",
        candy:
          "bg-gradient-to-r from-violet-500 to-blue-500 text-white hover:from-violet-600 hover:to-blue-600 shadow-lg shadow-blue-400/30",
        danger: "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-400/30",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-base",
        lg: "h-14 px-8 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
