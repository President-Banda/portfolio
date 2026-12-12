'use client'
import publicAsset from "./publicAsset";
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"

const jokes = [
  { emoji: "📄", text: "Hold on, let me dust this off..." },
  { emoji: "🚀", text: "Warning: may cause immediate hire." },
  { emoji: "🏆", text: "Nine AWS certs. Yes, I have a problem." },
  { emoji: "☁️", text: "It's stored in the cloud. Obviously." },
  { emoji: "🐧", text: "Currently in a committed relationship with Linux." },
  { emoji: "😎", text: "Spoiler: it's pretty impressive." },
  { emoji: "⏳", text: "Loading credentials... 100% complete." },
  { emoji: "🧠", text: "No Comic Sans were harmed making this CV." },
]

const titleSegments = [
  { text: 'System ',   red: false },
  { text: 'Admin',     red: true  },
  { text: ', ',   red: false },
  { text: 'Backend ',  red: false },
  { text: 'Engineer',  red: true  },
  { text: ', ',   red: false },
  { text: 'AWS ',      red: false },
  { text: 'Specialist', red: true },
  { text: ' & Champion ', red: false },
  { text: 'Instructor', red: true },
]

export default function Intro() {
  const [joke, setJoke] = useState(null)
  const jokeTimeout = useRef(null)
  const portrait = useRef(null)
  const portraitVisible = useInView(portrait)

  useEffect(() => () => clearTimeout(jokeTimeout.current), [])

  const handleCvClick = () => {
    const random = jokes[Math.floor(Math.random() * jokes.length)]
    setJoke(random)
    clearTimeout(jokeTimeout.current)
    jokeTimeout.current = setTimeout(() => setJoke(null), 2500)
  }

  return (
    <>
      {/* ── Title ── */}
      <div className="portfolio-panel col-span-4 md:col-start-2 md:col-span-2 m-2 border border-solid border-sakura-light rounded-lg p-4 leading-relaxed">
        <motion.h1
          className="font-semibold text-2xl sm:text-3xl md:text-5xl leading-snug font-display"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
        >
          {titleSegments.map((seg, i) => (
            <motion.span
              key={i}
              className={seg.red ? 'text-red-700 dark:text-sakura' : ''}
              variants={{
                hidden:  { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
              }}
            >
              {seg.text}
            </motion.span>
          ))}
        </motion.h1>
        <motion.hr
          className="border-t-4 border-gray-700 dark:border-rose-400/70 mt-6 w-32"
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
        />
      </div>

      {/* ── About text + CV button ── */}
      <div className="portfolio-panel col-span-4 md:col-start-2 md:col-span-2 m-2 border border-solid border-sakura-light rounded-lg p-4 leading-relaxed">
        {[
          "My origin story starts at The Polytechnic, where I learned to code while studying for my BSc in Information Technology. For my final-year project, I built a network monitoring tool for the campus ICT team. As a student, I also taught web development to kids and teens.",
          "These days I build backend services and run cloud infrastructure from Lilongwe. I’ve built tools for community reporting and deployed a digital library, then trained staff to run it themselves. I like my deployments boring, so I automate them, monitor them, and make them easy to roll back.",
          "The teaching arc stuck. As a Champion AWS Authorized Instructor, I’ve taught learners in 18+ countries with an average course rating of 4.80/5. Closer to home, I founded the Lilongwe Cloud Community and helped bring 35+ people together for a free cloud meetup.",
          <span key="skyview">
            I also founded and run{' '}
            <a
              href="https://skyviewanalytics.dev/"
              className="rounded-sm font-bold text-red-700 underline decoration-red-700/40 underline-offset-4 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current dark:text-sakura"
            >
              SkyView Analytics Center
            </a>
            . We help teams in Malawi host and run their applications, build AI infrastructure, and get hands-on with cloud technology.
          </span>,
        ].map((para, i) => (
          <motion.p
            key={i}
            className="mb-4 text-base text-gray-700 last-of-type:mb-0 max-md:text-justify max-md:hyphens-auto md:text-lg dark:text-gray-300"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 + i * 0.15, ease: 'easeOut' }}
          >
            {para}
          </motion.p>
        ))}

        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <div aria-live="polite" className="grid min-h-[2lh] w-full place-items-center text-base md:text-lg">
            <AnimatePresence mode="wait">
              {joke && (
                <motion.span
                  key={joke.text}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="text-sm font-semibold text-red-700 dark:text-red-400"
                >
                  {joke.emoji} {joke.text}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <motion.button
            type="button"
            onClick={handleCvClick}
            className="min-h-[3.5rem] min-w-[10rem] shrink-0 rounded-xl bg-red-700 px-7 py-3 text-base font-bold text-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-700 dark:bg-rose-800 dark:focus-visible:outline-sakura sm:px-9 sm:text-lg"
            whileHover={{ scale: 1.06, backgroundColor: '#991b1b' }}
            whileTap={{ scale: 0.93 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
          >
            Curriculum Vitae
          </motion.button>
        </motion.div>
      </div>

      {/* ── Photo (desktop only) ── */}
      <div className="hidden md:block col-start-4 col-span-1 -mt-48">
        <div ref={portrait} className="about-portrait" data-visible={portraitVisible}>
          <div className="bg-sakura dark:bg-rose-900/45 rounded-xl scale-90 bg-opacity-50">
            <div className="bg-sakura-light dark:bg-slate-700/80 rounded-xl -rotate-6 bg-opacity-50">
              <Image
                src={publicAsset("/images/albert_gown.jpg")}
                alt="Albert Banda"
                width={500}
                height={500}
                loading="lazy"
                className="transition duration-100 rounded-xl shadow-inner scale-90 origin-center -rotate-12 motion-safe:hover:rotate-6 motion-safe:hover:origin-top"
                sizes="(min-width: 1600px) 470px, (min-width: 768px) 30vw, 1px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Core Values ── */}
      <div className="col-span-4 md:col-start-2 md:col-span-2 m-2">
        <motion.p
          className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          My Core Values
        </motion.p>
        <motion.div
          className="grid grid-cols-3 gap-2"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 1.35 } } }}
        >
          {['Respect', 'Integrity', 'Humour'].map(value => (
            <motion.div
              key={value}
              className="portfolio-panel border border-solid border-sakura-light rounded-lg p-3 text-center font-medium text-sm md:text-base cursor-default"
              variants={{
                hidden:  { opacity: 0, scale: 0.75 },
                visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 320, damping: 20 } },
              }}
              whileHover={{ scale: 1.07, borderColor: '#b91c1c' }}
            >
              <span className="text-red-700 dark:text-sakura">&apos;</span>
              {value}
              <span className="text-red-700 dark:text-sakura">&apos;</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  )
}
