'use client'

import { MotionConfig } from 'framer-motion'

export default function Wrapper({ children }) {
  return (
    <div className="mx-3 mb-3 grid grid-cols-4 gap-2 pt-2 pb-[calc(4.75rem_+_env(safe-area-inset-bottom))] md:mx-4 md:grid-cols-[8.5rem_repeat(3,minmax(0,1fr))] md:overflow-x-clip md:py-3 md:[&:has(>[data-compact=true])]:grid-cols-[3rem_repeat(3,minmax(0,1fr))]">
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </div>
  )
}
