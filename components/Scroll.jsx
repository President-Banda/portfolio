'use client';
import { motion, useScroll, useTransform } from "framer-motion";

const Scroll = () => {
  const { scrollYProgress } = useScroll();
  const percentage = useTransform(scrollYProgress, value => `${Math.round(value * 100)}%`);
  const opacity = useTransform(scrollYProgress, value => value > 0.02 && value < 0.995 ? 1 : 0);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-1 origin-left bg-red-700"
        style={{ scaleX: scrollYProgress }}
      />

      <motion.span
        style={{ opacity }}
        className="fixed bottom-[calc(5rem_+_env(safe-area-inset-bottom))] right-3 z-40 w-12 h-12 rounded-full bg-red-700 text-white md:bottom-6 md:right-6
                   flex items-center justify-center shadow-lg font-bold text-xs
                   select-none pointer-events-none"
        aria-hidden="true"
      >
        {percentage}
      </motion.span>
    </>
  );
};

export default Scroll;
