import type { Transition, Variants } from 'motion/react';

/**
 * Centralized Motion Design system for AULEVORA — Academia Digital.
 * All easing curves, springs, entrance/exit variants, and scroll choreography
 * live here so every route and component shares a cohesive physical feel.
 */
export const AULEVORA_EASE = [0.22, 1, 0.36, 1] as const;

export const AULEVORA_SPRING: Transition = {
  type: 'spring',
  stiffness: 320,
  damping: 28,
  mass: 0.85,
};

export const AULEVORA_FAST_SPRING: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
};

export const PAGE_ROUTE_VARIANTS: Variants = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: AULEVORA_EASE },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: AULEVORA_EASE },
  },
};

export const SECTION_REVEAL_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: AULEVORA_EASE },
  },
};

export const STAGGER_CONTAINER_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export const STAGGER_ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.48, ease: AULEVORA_EASE },
  },
};

export const MASK_LINE_VARIANTS: Variants = {
  hidden: { y: '105%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.65, ease: AULEVORA_EASE },
  },
};

export const QUIZ_QUESTION_VARIANTS: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 32 : -32,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.32, ease: AULEVORA_EASE },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -28 : 28,
    transition: { duration: 0.2, ease: AULEVORA_EASE },
  }),
};

export const CERTIFICATE_UNLOCK_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: AULEVORA_EASE,
      staggerChildren: 0.08,
    },
  },
};
