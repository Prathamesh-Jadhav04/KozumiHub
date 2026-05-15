import type { Variants, Transition } from 'framer-motion'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Animation System
   Reusable motion constants for consistent, premium animations
   ───────────────────────────────────────────────────────────── */

/* ── Base Transitions ─────────────────────────────────────── */

export const TRANSITIONS = {
  /** Fast micro-interactions (buttons, toggles) */
  fast: {
    type: 'tween',
    duration: 0.15,
    ease: 'easeOut',
  } satisfies Transition,

  /** Default UI transitions */
  default: {
    type: 'tween',
    duration: 0.3,
    ease: [0.25, 0.1, 0.25, 1],
  } satisfies Transition,

  /** Smooth content reveals */
  smooth: {
    type: 'tween',
    duration: 0.5,
    ease: [0.16, 1, 0.3, 1],
  } satisfies Transition,

  /** Cinematic page/section transitions */
  cinematic: {
    type: 'tween',
    duration: 0.8,
    ease: [0.16, 1, 0.3, 1],
  } satisfies Transition,

  /** Spring for natural, physical feel */
  spring: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
    mass: 0.8,
  } satisfies Transition,

  /** Bouncy spring for playful interactions */
  bouncy: {
    type: 'spring',
    stiffness: 400,
    damping: 25,
  } satisfies Transition,
} as const

/* ── Reusable Variants ────────────────────────────────────── */

/** Fade in/out */
export const fadeVariants: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: TRANSITIONS.smooth },
  exit:    { opacity: 0, transition: TRANSITIONS.fast },
}

/** Fade up (content reveal from bottom) */
export const fadeUpVariants: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: TRANSITIONS.smooth },
  exit:    { opacity: 0, y: 10, transition: TRANSITIONS.fast },
}

/** Fade down (dropdown, modal entrance) */
export const fadeDownVariants: Variants = {
  hidden:  { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: TRANSITIONS.smooth },
  exit:    { opacity: 0, y: -8, transition: TRANSITIONS.fast },
}

/** Scale in (modal, card expand) */
export const scaleVariants: Variants = {
  hidden:  { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: TRANSITIONS.smooth },
  exit:    { opacity: 0, scale: 0.97, transition: TRANSITIONS.fast },
}

/** Slide in from right (side panel) */
export const slideRightVariants: Variants = {
  hidden:  { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: TRANSITIONS.smooth },
  exit:    { opacity: 0, x: 24, transition: TRANSITIONS.default },
}

/** Slide in from left */
export const slideLeftVariants: Variants = {
  hidden:  { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: TRANSITIONS.smooth },
  exit:    { opacity: 0, x: -24, transition: TRANSITIONS.default },
}

/** Staggered container — children animate in sequence */
export const staggerContainerVariants: Variants = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

/** Staggered child item */
export const staggerItemVariants: Variants = {
  hidden:  { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITIONS.smooth,
  },
}

/** Card hover variants */
export const cardHoverVariants: Variants = {
  rest:  { scale: 1, y: 0 },
  hover: {
    scale: 1.02,
    y: -4,
    transition: TRANSITIONS.spring,
  },
}

/** Image reveal (poster/thumbnail load) */
export const imageRevealVariants: Variants = {
  hidden:  { opacity: 0, scale: 1.05 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

/* ── Page Transition Presets ──────────────────────────────── */

export const PAGE_TRANSITIONS = {
  fadeUp: {
    initial:  { opacity: 0, y: 16 },
    animate:  { opacity: 1, y: 0 },
    exit:     { opacity: 0, y: -8 },
    transition: TRANSITIONS.smooth,
  },
  fade: {
    initial:  { opacity: 0 },
    animate:  { opacity: 1 },
    exit:     { opacity: 0 },
    transition: TRANSITIONS.default,
  },
  scale: {
    initial:  { opacity: 0, scale: 0.98 },
    animate:  { opacity: 1, scale: 1 },
    exit:     { opacity: 0, scale: 1.01 },
    transition: TRANSITIONS.smooth,
  },
} as const

/* ── Viewport Detection Config ────────────────────────────── */

/** Standard config for useInView / whileInView */
export const VIEWPORT_CONFIG = {
  once:   { once: true, margin: '-80px' },
  repeat: { once: false, margin: '-80px' },
  eager:  { once: true, margin: '0px' },
} as const
