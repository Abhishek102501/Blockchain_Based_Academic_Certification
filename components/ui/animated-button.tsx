"use client"

import type * as React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type AnimatedButtonProps = React.ComponentProps<typeof Button> & {
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
}

export function AnimatedButton({ iconLeft, iconRight, children, className, ...props }: AnimatedButtonProps) {
  return (
    <motion.div
      className="w-full min-w-0 sm:w-auto"
      whileHover={{ y: -1, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20, mass: 0.5 }}
    >
      <Button className={cn("w-full sm:w-auto", className)} {...props}>
        {iconLeft ? <span className="mr-2 inline-flex items-center">{iconLeft}</span> : null}
        {children}
        {iconRight ? <span className="ml-2 inline-flex items-center">{iconRight}</span> : null}
      </Button>
    </motion.div>
  )
}
