"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-gold text-black shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:bg-[#F3E5AB] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] font-bold",
    outline: "border border-gold text-gold hover:bg-gold/10 font-medium",
    ghost: "text-text-muted hover:text-gold bg-transparent",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      className={cn(
        "px-6 py-3 rounded-full uppercase tracking-wider text-sm transition-colors duration-300",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
