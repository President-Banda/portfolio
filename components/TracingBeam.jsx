'use client';

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";

export default function TracingBeam({
  straight = false,
  className = "inset-y-4 left-1 w-3 sm:inset-y-6 sm:left-2 sm:w-5",
  onTrace,
}) {
  const rail = useRef(null);
  const gradientId = useId();
  const [height, setHeight] = useState(0);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: rail,
    offset: straight ? ["start 65%", "end 88%"] : ["start 25%", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 27, restDelta: 0.0001 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setHeight(entry.contentRect.height));
    observer.observe(rail.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!onTrace) return;
    if (reducedMotion || !height) {
      onTrace(-Infinity, false);
      return;
    }

    const start = rail.current.offsetTop;
    const reportTip = value => {
      const distance = Math.min(value, 1) * height;
      onTrace(value > 0 ? start + distance : -Infinity, height - distance <= 1);
    };
    reportTip(progress.get());
    return progress.on("change", reportTip);
  }, [height, onTrace, progress, reducedMotion]);

  const viewHeight = height || 100;
  const path = straight
    ? `M 9 0 V ${viewHeight}`
    : `M 5 5 V 19 Q 5 23 9 27 L 12 30 V ${height - 30} Q 12 ${height - 26} 8 ${height - 22} L 5 ${height - 19} V ${height - 5}`;

  return (
    <div ref={rail} aria-hidden="true" className={`pointer-events-none absolute select-none ${className}`}>
      {(straight || height > 60) && (
        <svg width="100%" height="100%" viewBox={`0 0 18 ${viewHeight}`} preserveAspectRatio="none" className="block overflow-visible fill-none">
          <defs>
            <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={viewHeight}>
              <stop offset="0%" stopColor="currentColor" className="text-rose-800 dark:text-rose-300" />
              <stop offset="48%" stopColor="currentColor" className="text-pink-600 dark:text-pink-400" />
              <stop offset="100%" stopColor="currentColor" className={straight ? "text-rose-700 dark:text-rose-200" : "text-rose-500 dark:text-rose-200"} />
            </linearGradient>
          </defs>
          <path d={path} strokeWidth={straight ? 2 : 1} vectorEffect="non-scaling-stroke" className={straight ? "stroke-rose-300 dark:stroke-rose-800" : "stroke-rose-200 dark:stroke-rose-900"} />
          {straight && height > 0 && reducedMotion !== true && (
            <motion.path
              d={path}
              stroke={`url(#${gradientId})`}
              strokeWidth={9}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: progress }}
              className="opacity-25 motion-reduce:hidden"
            />
          )}
          {height > 0 && reducedMotion !== true && (
            <motion.path
              d={path}
              stroke={`url(#${gradientId})`}
              strokeWidth={straight ? 4 : 2}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: progress }}
              className="motion-reduce:hidden"
            />
          )}
          {!straight && (
            <>
              <circle cx="5" cy="5" r="3" className="fill-rose-600 dark:fill-rose-300" />
              <circle cx="5" cy={height - 5} r="3" className="fill-rose-300 dark:fill-rose-700" />
            </>
          )}
        </svg>
      )}
    </div>
  );
}
