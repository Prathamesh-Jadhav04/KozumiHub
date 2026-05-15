'use client'

/**
 * Motion Components
 *
 * Thin wrappers around Framer Motion primitives.
 * Centralizes animation imports and provides consistent defaults.
 *
 * Usage:
 *   import { MotionDiv } from '@/components/motion/motion-div'
 *   <MotionDiv initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
 *
 * Why wrappers?
 * - Framer Motion is a client-side library; these wrappers are 'use client'
 * - Lets us add global animation presets/overrides in one place
 * - Easier to swap animation library in future if needed
 */

export { motion as MotionDiv } from 'framer-motion'

// Re-export specific motion components for convenience
export {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useScroll,
  useSpring,
  useInView,
  useAnimation,
  type Variants,
  type MotionProps,
  type Transition,
} from 'framer-motion'
