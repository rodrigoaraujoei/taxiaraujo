'use client'

import { motion, useAnimationControls, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Fades content in when it scrolls into view (Motion, transform + opacity only).
 *
 * The server renders it visible, so without JavaScript, for search engines and for anything
 * already on screen nothing is hidden. Only content below the fold is hidden after hydration
 * and revealed once. With "reduce motion" it only fades, without moving.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const controls = useAnimationControls()
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    controls.set(reduce ? { opacity: 0 } : { opacity: 0, y: 24 })
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        void controls.start({
          opacity: 1,
          y: 0,
          transition: { duration: reduce ? 0.2 : 0.4, ease, delay: reduce ? 0 : delay },
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [controls, reduce, delay])

  return (
    <motion.div ref={ref} animate={controls} className={className}>
      {children}
    </motion.div>
  )
}
