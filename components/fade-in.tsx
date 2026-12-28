import type {ReactNode} from "react";
// The "react-client" version also works inside Server Components (used by app/not-found.tsx)
import * as motion from "motion/react-client";

// Fades its children in while they rise 12px, once, when they first appear.
// easeIn: starts slowly, then speeds up.
// Give neighbors a slightly larger `delay` each to make them appear one after another.
// People who ask for less motion see everything at once (.fade-in in globals.css).

type FadeInProps = {
  /** Seconds to wait before starting. */
  delay?: number;
  /** Set to false to show the children right away. */
  animated?: boolean;
  className?: string;
  children: ReactNode;
};

export function FadeIn({
  delay = 0,
  animated = true,
  className = "",
  children,
}: FadeInProps) {
  return (
    <motion.div
      initial={animated ? {opacity: 0, y: 12} : false}
      animate={{opacity: 1, y: 0}}
      transition={{duration: 0.6, delay, ease: "easeIn"}}
      className={`fade-in ${className}`}
    >
      {children}
    </motion.div>
  );
}
