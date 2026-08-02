import * as React from "react"
import { cn } from "@/lib/utils"
import { motion, HTMLMotionProps } from "framer-motion"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass"
  size?: "sm" | "md" | "lg" | "icon"
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50"
    
    const variants = {
      primary: "bg-primary text-white hover:opacity-90 shadow-sm",
      secondary: "bg-secondary text-foreground hover:opacity-90 shadow-sm",
      outline: "border border-foreground/10 bg-transparent hover:bg-foreground/5 text-foreground",
      ghost: "hover:bg-foreground/5 text-foreground",
      glass: "glass hover:bg-white/40 text-foreground",
    }

    const sizes = {
      sm: "h-9 px-4 py-2",
      md: "h-11 px-6 py-2",
      lg: "h-12 px-8 text-base",
      icon: "h-10 w-10",
    }

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...(props as HTMLMotionProps<"button">)}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
