'use client'

import * as React from 'react'
import {
  motion,
  AnimatePresence,
  useInView,
  type Variants,
  type MotionProps,
  type Transition,
} from 'framer-motion'
import {
  fadeVariants,
  fadeUpVariants,
  fadeDownVariants,
  scaleVariants,
  staggerContainerVariants,
  staggerItemVariants,
  TRANSITIONS,
  VIEWPORT_CONFIG,
} from '@/constants/animations'
import { cn } from '@/lib/utils'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Motion Wrappers
   Semantic animation components for consistent motion language
   ───────────────────────────────────────────────────────────── */

/* ── Shared Types ─────────────────────────────────────────────── */

interface BaseMotionProps extends MotionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
}

/* ── FadeIn ───────────────────────────────────────────────────── */

export function FadeIn({ children, className, delay = 0, duration = 0.5, ...props }: BaseMotionProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeVariants}
      transition={{ ...TRANSITIONS.smooth, delay, duration }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/* ── FadeUp ───────────────────────────────────────────────────── */

export function FadeUp({ children, className, delay = 0, duration = 0.5, ...props }: BaseMotionProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUpVariants}
      transition={{ ...TRANSITIONS.smooth, delay, duration }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/* ── FadeDown ─────────────────────────────────────────────────── */

export function FadeDown({ children, className, delay = 0, ...props }: BaseMotionProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeDownVariants}
      transition={{ ...TRANSITIONS.smooth, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/* ── ScaleIn ──────────────────────────────────────────────────── */

export function ScaleIn({ children, className, delay = 0, ...props }: BaseMotionProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={scaleVariants}
      transition={{ ...TRANSITIONS.smooth, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/* ── RevealOnScroll ───────────────────────────────────────────── */
/**
 * Animates children when they scroll into view.
 * Uses Framer Motion's whileInView for native scroll detection.
 */

export interface RevealOnScrollProps extends Omit<BaseMotionProps, 'variants'> {
  variant?: 'fade' | 'fadeUp' | 'fadeDown' | 'scale'
  once?: boolean
  margin?: string
}

const variantMap: Record<string, Variants> = {
  fade:     fadeVariants,
  fadeUp:   fadeUpVariants,
  fadeDown: fadeDownVariants,
  scale:    scaleVariants,
}

export function RevealOnScroll({
  children,
  className,
  variant = 'fadeUp',
  delay = 0,
  once = true,
  margin = '-80px',
  ...props
}: RevealOnScrollProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin }}
      variants={variantMap[variant]}
      transition={{ ...TRANSITIONS.smooth, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/* ── StaggerContainer ─────────────────────────────────────────── */
/**
 * Parent container that staggers children animations.
 * Pair with StaggerItem for each child.
 */

export interface StaggerContainerProps extends BaseMotionProps {
  staggerDelay?: number
  delayChildren?: number
  once?: boolean
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.08,
  delayChildren = 0.1,
  once = true,
  ...props
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-60px' }}
      variants={{
        hidden:  { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: staggerDelay, delayChildren },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/* ── StaggerItem ──────────────────────────────────────────────── */

export function StaggerItem({ children, className, ...props }: Omit<BaseMotionProps, 'delay'>) {
  return (
    <motion.div
      variants={staggerItemVariants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/* ── PresenceWrapper ──────────────────────────────────────────── */
/**
 * Wraps AnimatePresence for exit animations.
 * Use when conditionally mounting/unmounting components.
 */

export interface PresenceWrapperProps {
  show: boolean
  children: React.ReactNode
  variant?: 'fade' | 'fadeUp' | 'scale'
}

export function PresenceWrapper({ show, children, variant = 'fade' }: PresenceWrapperProps) {
  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          key="presence"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={variantMap[variant]}
          transition={TRANSITIONS.default}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ── HoverCard ────────────────────────────────────────────────── */
/**
 * Subtle scale + lift on hover. Use on interactive cards.
 */

export interface HoverCardMotionProps extends Omit<BaseMotionProps, 'delay'> {
  scale?: number
  lift?: number
}

export function HoverCardMotion({
  children,
  className,
  scale = 1.02,
  lift = 4,
  ...props
}: HoverCardMotionProps) {
  return (
    <motion.div
      whileHover={{ scale, y: -lift }}
      whileTap={{ scale: 0.98 }}
      transition={TRANSITIONS.spring}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/* ── PageTransition ───────────────────────────────────────────── */
/**
 * Wrap page content for smooth route transition animations.
 * Place at the top level of each page component.
 */

export function PageTransition({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={TRANSITIONS.smooth}
      className={cn('w-full', className)}
    >
      {children}
    </motion.div>
  )
}

/* ── TextReveal ───────────────────────────────────────────────── */
/**
 * Splits text by word and animates each word in sequence.
 * For cinematic title reveals. Keep usage minimal.
 */

export interface TextRevealProps {
  text: string
  className?: string
  delay?: number
  staggerDelay?: number
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

export function TextReveal({
  text,
  className,
  delay = 0,
  staggerDelay = 0.05,
  as: Tag = 'h2',
}: TextRevealProps) {
  const words = text.split(' ')

  return (
    <Tag className={cn('overflow-hidden', className)}>
      <motion.span
        className="inline-flex flex-wrap gap-[0.25em]"
        initial="hidden"
        animate="visible"
        variants={{
          hidden:  {},
          visible: { transition: { staggerChildren: staggerDelay, delayChildren: delay } },
        }}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="inline-block"
            variants={{
              hidden:  { opacity: 0, y: '0.5em' },
              visible: { opacity: 1, y: '0em', transition: { ...TRANSITIONS.smooth } },
            }}
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  )
}
