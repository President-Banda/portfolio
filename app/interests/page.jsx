'use client'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import styles from './Interests.module.css'

const categories = [
  {
    title: "Intellectual",
    icon: "🧠",
    color: "from-violet-600 to-purple-700 dark:from-violet-950 dark:to-purple-900",
    borderColor: "border-violet-300 dark:border-violet-700",
    items: [
      { label: "Programming", desc: "Building tools, APIs, and systems" },
      { label: "Automation", desc: "Making repetitive things disappear" },
      { label: "Reading", desc: "Tech blogs, docs, and the odd novel" },
      { label: "Research", desc: "Digging deep into new technologies" },
      { label: "AI & ML", desc: "Following advancements in machine learning" },
      { label: "Cloud Architecture", desc: "Designing scalable systems on AWS" },
    ],
  },
  {
    title: "Casual",
    icon: "🎮",
    color: "from-pink-700 to-rose-700 dark:from-pink-950 dark:to-rose-900",
    borderColor: "border-pink-300 dark:border-pink-700",
    items: [
      { label: "Anime", desc: "Naruto, Attack on Titan, Jujutsu Kaisen..." },
      { label: "Gaming", desc: "PC gaming when the mood strikes" },
      { label: "Movies", desc: "Sci-fi, action, and the occasional documentary" },
      { label: "Music", desc: "Whatever plays in the background" },
      { label: "Linux Tweaking", desc: "Config files are a form of art" },
      { label: "Customization", desc: "Making tech look and feel perfect" },
    ],
  },
  {
    title: "Physical",
    icon: "💪",
    color: "from-emerald-700 to-teal-800 dark:from-emerald-950 dark:to-teal-900",
    borderColor: "border-emerald-300 dark:border-emerald-700",
    items: [
      { label: "Gym", desc: "Consistency over intensity" },
      { label: "Volleyball", desc: "Favourite team sport" },
      { label: "Football", desc: "Casual kick-around when the opportunity arises" },
      { label: "Walking", desc: "The original think-time activity" },
    ],
  },
  {
    title: "Misc.",
    icon: "✨",
    color: "from-amber-700 to-orange-800 dark:from-amber-950 dark:to-orange-900",
    borderColor: "border-amber-300 dark:border-amber-700",
    items: [
      { label: "Twitter / X", desc: "Tech news and the occasional hot take" },
      { label: "Cleaning", desc: "A tidy desk is a tidy mind" },
      { label: "Sleep", desc: "Underrated performance optimization" },
      { label: "Teaching", desc: "Explaining things makes you understand them better" },
      { label: "System Tuning", desc: "Squeezing performance out of everything" },
    ],
  },
]

const techStack = [
  "Linux", "AWS", "Docker", "Kubernetes", "Next.js", "Laravel",
  "Terraform", "Python", "Bash", "PostgreSQL", "GitHub Actions", "Nginx",
]

const holdSeconds = 5
const settleSeconds = 1.45
const cardStagger = 0.23
const introSeconds = holdSeconds + settleSeconds + cardStagger * (categories.length - 1)

function lineStrength(seconds, delay = 0) {
  const release = Math.max(0, Math.min(1, (seconds - holdSeconds - delay) / settleSeconds))
  return 1 - release * release * (3 - 2 * release)
}

function measureFormation(grid) {
  const cards = Array.from(grid.children, frame => ({ frame, card: frame.firstElementChild }))
  const width = grid.clientWidth
  const planeScale = card => Math.min(0.8, (width * 0.25) / card.offsetWidth)
  const tallestPlane = Math.max(...cards.map(({ card }) => card.offsetHeight * planeScale(card)))
  const height = Math.ceil(tallestPlane + 95)

  return {
    height,
    gridHeight: grid.offsetHeight,
    cards: cards.map(({ frame, card }, index) => ({
      x: width * (0.13 + index * 0.238) - frame.offsetLeft - card.offsetLeft - card.offsetWidth / 2,
      y: height / 2 - (index - 1.5) * 15 - frame.offsetTop - card.offsetTop - card.offsetHeight / 2,
      scale: planeScale(card),
    })),
  }
}

function InterestCard({ category, index, scrollWave, timeline, position, isMoving, landed }) {
  const header = useRef(null)
  const headerVisible = useInView(header)
  const phaseShift = index * 0.72
  const formation = useTransform(timeline, seconds => lineStrength(seconds, index * cardStagger))
  const wave = useTransform(() => {
    const idle = Math.sin(timeline.get() * 0.55 * Math.PI - phaseShift)
    return idle * 0.55 + scrollWave.get() * Math.cos(phaseShift)
  })
  const x = useTransform(() => (position?.x ?? 0) * formation.get())
  const y = useTransform(() => ((position?.y ?? 0) + wave.get() * 10) * formation.get())
  const rotateX = useTransform(() => (10 + wave.get() * 8) * formation.get())
  const rotateY = useTransform(() => (-27 + wave.get() * 5) * formation.get())
  const rotateZ = useTransform(formation, [0, 1], [0, -5])
  const scale = useTransform(() => 1 + ((position?.scale ?? 1) - 1) * formation.get())

  return (
    <motion.div className="relative flow-root min-w-0" style={isMoving ? { x, y } : { x: 0, y: 0 }}>
      <motion.article
        data-intro={isMoving}
        style={isMoving
          ? { scale, rotateX, rotateY, rotateZ, transformPerspective: 900 }
          : { scale: 1, rotateX: 0, rotateY: 0, rotateZ: 0, transformPerspective: 0 }}
        className={`glassmorphic-container relative min-w-0 overflow-hidden rounded-2xl border ${category.borderColor} transition-shadow duration-300 hover:shadow-xl`}
      >
        <header ref={header} className={`relative isolate flex items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r ${category.color} px-5 py-4`}>
          <div className={styles.headerLines} data-visible={headerVisible} aria-hidden="true" />
          <span className="relative text-3xl" aria-hidden="true">{category.icon}</span>
          <h2 className="relative text-xl font-extrabold tracking-wide text-white font-display">{category.title}</h2>
        </header>
        <div className="grid grid-cols-1 gap-2 p-4">
          {category.items.map(item => (
            <div
              key={item.label}
              className="group/item flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-200 hover:bg-sakura-light dark:hover:bg-white/5"
            >
              <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-red-700 dark:bg-rose-400 motion-safe:transition-transform motion-safe:group-hover/item:scale-125" />
              <div>
                <span className="block text-sm font-semibold leading-tight text-gray-900 dark:text-white">{item.label}</span>
                <span className="text-xs text-gray-600 dark:text-gray-400">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.stars} aria-hidden="true" data-landed={landed} style={{ '--card-index': index }}>
          {Array.from({ length: 4 }, (_, corner) => <span key={corner} className={styles.star} />)}
        </div>
      </motion.article>
    </motion.div>
  )
}

const Interests = () => {
  const reduceMotion = useReducedMotion()
  const stage = useRef(null)
  const grid = useRef(null)
  const inView = useInView(stage, { once: true })
  const [layout, setLayout] = useState(null)
  const [landed, setLanded] = useState(false)
  const [linesPaused, setLinesPaused] = useState(false)
  const isMoving = inView && layout !== null && !landed && !reduceMotion
  const timeline = useMotionValue(0)
  const stageHeight = useTransform(() => {
    const strength = lineStrength(timeline.get())
    return layout ? layout.gridHeight + (layout.height - layout.gridHeight) * strength : 0
  })
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const scale = useTransform(velocity, [-1800, 0, 1800], [-1, 0, 1])
  const scrollWave = useSpring(scale, { stiffness: 155, damping: 22 })

  useEffect(() => {
    if (reduceMotion || landed) return
    const element = grid.current
    const observer = new ResizeObserver(() => {
      if (element.clientWidth > 0) setLayout(measureFormation(element))
    })
    observer.observe(element)
    for (const card of element.children) observer.observe(card)
    return () => observer.disconnect()
  }, [landed, reduceMotion])

  useEffect(() => {
    if (!isMoving) return
    const animation = animate(timeline, introSeconds, {
      duration: introSeconds,
      ease: 'linear',
      onComplete: () => setLanded(true),
    })
    return () => animation.stop()
  }, [isMoving, timeline])

  return (
    <>
      {/* Category cards grid */}
      <section aria-labelledby="interests-heading" data-lines-paused={linesPaused} className="col-span-4 m-2 min-w-0 md:col-span-3 md:col-start-2">
        <div className="flex flex-wrap items-center justify-between gap-2 px-2">
          <h1 id="interests-heading" className="text-2xl font-extrabold font-display">Interests</h1>
          <button
            type="button"
            onClick={() => setLinesPaused(paused => !paused)}
            className="panel-control min-h-9 rounded-full border border-sakura-light px-3 text-xs font-bold text-red-700 hover:bg-sakura-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-700 motion-reduce:hidden dark:text-sakura dark:hover:bg-white/5"
          >
            {linesPaused ? 'Resume header lines' : 'Pause header lines'}
          </button>
        </div>
        <motion.div ref={stage} style={{ height: isMoving ? stageHeight : 'auto' }} className={isMoving ? 'overflow-hidden' : undefined}>
          <div ref={grid} className="relative grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
            {categories.map((category, index) => (
              <InterestCard
                key={category.title}
                category={category}
                index={index}
                scrollWave={scrollWave}
                timeline={timeline}
                position={layout?.cards[index]}
                isMoving={isMoving}
                landed={landed}
              />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Tech I play with */}
      <motion.div
        className={`${styles.motionContent} portfolio-panel col-span-4 md:col-start-2 md:col-span-3 m-2 border border-solid border-sakura-light rounded-lg p-5`}
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <span className="font-extrabold text-xl font-display block mb-1">
          Tech I <span className="text-red-700 dark:text-sakura">Play With</span>
        </span>
        <hr className="border-t-4 border-red-700 dark:border-rose-400 mb-4 w-10" />
        <motion.div
          className="flex flex-wrap gap-2"
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.05 } } }}
        >
          {techStack.map((tech, idx) => (
            <motion.span
              key={idx}
              variants={reduceMotion ? undefined : {
                hidden:  { opacity: 0, scale: 0.7 },
                visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 350, damping: 18 } },
              }}
              whileHover={reduceMotion ? undefined : { scale: 1.12, backgroundColor: '#b91c1c', color: '#fff' }}
              className={`${styles.motionContent} px-3 py-1.5 tech-pill bg-sakura text-gray-800 text-sm font-semibold rounded-full cursor-default`}
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* Fun fact */}
      <motion.div
        className={`${styles.motionContent} portfolio-panel col-span-4 md:col-start-2 md:col-span-3 m-2 border border-solid border-sakura-light rounded-lg p-5 bg-gradient-to-r from-sakura to-sakura-light dark:from-dark-color dark:to-dark-color`}
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="flex items-start gap-3">
          <motion.span
            className="text-2xl flex-shrink-0"
            animate={reduceMotion ? undefined : { rotate: [0, 20, -10, 15, 0] }}
            transition={{ duration: 1.5 }}
          >
            💡
          </motion.span>
          <div>
            <span className="font-extrabold font-display text-base text-gray-900 dark:text-white block mb-1">Fun fact</span>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
              Both my parents are teachers — my mum teaches nursery school, my dad teaches primary school.
              Neither pushed me into teaching, but here I am: an AWS Champion Authorized Instructor.
              Apparently, it runs in the blood.
            </p>
          </div>
        </div>
      </motion.div>
    </>
  )
}

export default Interests
