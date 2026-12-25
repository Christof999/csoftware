import type { Variants } from 'framer-motion'

export const fadeInUp: Variants = {
  hidden: { y: 12 },
  visible: (i: number) => ({
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
}
