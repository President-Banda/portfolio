'use client'

import publicAsset from "../../components/publicAsset";
import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Linkedin } from '../../components/_icons/linkedin'
import { Githubk } from '../../components/_icons/github'
import { Twitter } from '../../components/_icons/twitter'
import { Mail } from '../../components/_icons/mail'
import { Tinder } from '../../components/_icons/tinder'
import styles from './Links.module.css'

const socials = [
  {
    name: 'LinkedIn',
    handle: 'albertbanda-tech',
    url: 'https://www.linkedin.com/in/albertbanda-tech',
    description: 'Work history, credentials, and recommendations.',
    icon: <Linkedin />,
    color: 'from-blue-600 to-indigo-700',
  },
  {
    name: 'GitHub',
    handle: 'President-Banda',
    url: 'https://github.com/President-Banda',
    description: 'Code, experiments, and the occasional side quest.',
    icon: <Githubk />,
    color: 'from-slate-700 to-slate-950',
  },
  {
    name: 'Twitter / X',
    handle: '@president_banda',
    url: 'https://twitter.com/president_banda',
    description: 'Cloud snippets, tech opinions, and the occasional hot take.',
    icon: <Twitter />,
    color: 'from-sky-600 to-blue-700',
  },
  {
    name: 'Email',
    handle: 'woof-prevail-grub@duck.com',
    url: 'mailto:woof-prevail-grub@duck.com',
    description: 'Project enquiries, collaborations, and consulting.',
    icon: <Mail />,
    color: 'from-rose-600 to-red-700',
  },
  {
    name: 'Credly',
    handle: 'albert-banda',
    url: 'https://www.credly.com/users/albert-banda/badges',
    description: 'Verified digital badges for AWS, Kubernetes, and more.',
    icon: <span className="text-xl">🏅</span>,
    color: 'from-amber-600 to-orange-800',
  },
]

const tinder = {
  name: 'Tinder',
  handle: 'The joke route',
  icon: <Tinder />,
  color: 'from-pink-600 to-rose-700',
}

const matchMessages = [
  'Error 404: Match not found 💔',
  'Swiped right on too many AWS services 😅',
  'Currently in a committed relationship with Linux 🐧',
  'My type: someone who knows what a VPC is 😏',
  'Loading match... please wait ∞',
]

const panelClass = `${styles.panel} group block w-full rounded-2xl border border-rose-200 bg-white p-3.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 sm:p-4 dark:border-[var(--night-line)] dark:bg-[var(--night-panel)] dark:focus-visible:outline-sakura`

function PanelContent({ item, description, action, wobble = false }) {
  return (
    <span className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3">
      <motion.span
        aria-hidden="true"
        className={`${styles.iconFrame} grid h-10 w-10 place-items-center self-start rounded-lg border border-white/40 bg-gradient-to-br ${item.color} text-lg text-white sm:h-11 sm:w-11`}
        animate={wobble ? { x: [0, -5, 8, -4, 0], rotate: [0, -9, 11, -6, 0] } : { x: 0, rotate: 0 }}
        transition={{ duration: 0.7 }}
      >
        {item.icon}
      </motion.span>
      <span className="min-w-0">
        <span className="block text-base font-extrabold leading-tight text-slate-900 font-display sm:text-lg dark:text-white">
          {item.name}
        </span>
        <span className="block break-all text-xs font-bold text-rose-800 dark:text-sakura">
          {item.handle}
        </span>
        <span className={`${styles.bubble} mt-2 block rounded-lg border border-rose-100 bg-rose-50 px-2.5 py-1.5 text-sm leading-snug text-slate-700 dark:border-[var(--night-line)] dark:bg-[var(--night-raised)] dark:text-slate-100`}>
          {description}
        </span>
      </span>
      <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-sakura-light bg-white text-base leading-none text-red-700 group-hover:bg-sakura-light dark:border-rose-900 dark:bg-slate-900 dark:text-sakura dark:group-hover:bg-rose-950">
        {action}
      </span>
    </span>
  )
}

function TinderPanel() {
  const reduceMotion = useReducedMotion()
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!message) return
    const timeout = window.setTimeout(() => setMessage(''), 4200)
    return () => window.clearTimeout(timeout)
  }, [message])

  return (
    <div className="min-w-0">
      <button
        type="button"
        aria-label="Tinder joke. Swipe right"
        aria-disabled={Boolean(message)}
        onClick={() => {
          if (!message) setMessage(matchMessages[Math.floor(Math.random() * matchMessages.length)])
        }}
        className={`${panelClass} h-full`}
      >
        <PanelContent
          item={tinder}
          description={message || 'Go on. Swipe right. I dare you.'}
          action="♥"
          wobble={Boolean(message) && !reduceMotion}
        />
      </button>
      <span className="sr-only" role="status">{message}</span>
    </div>
  )
}

export default function LinksPage() {
  return (
    <div className="col-span-4 m-2 min-w-0 space-y-5 md:col-span-3 md:col-start-2">
      <section aria-labelledby="links-profile-heading" className={`${styles.identity} rounded-2xl border border-sakura px-4 py-5 sm:px-6 dark:border-rose-900`}>
        <div className="flex flex-wrap items-center gap-4 sm:flex-nowrap sm:gap-6">
          <div className={`${styles.portrait} h-20 w-20 shrink-0 -rotate-3 overflow-hidden rounded-xl border-[3px] border-white bg-white sm:h-24 sm:w-24 dark:border-sakura`}>
            <Image
              src={publicAsset("/images/akatsuki-sage-avatar.png")}
              alt="Albert Banda’s Sage Mode avatar"
              width={112}
              height={112}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h1 id="links-profile-heading" className="text-2xl font-extrabold leading-tight text-slate-900 font-display sm:text-3xl dark:text-white">
              Albert <span className="text-red-700 dark:text-sakura">Banda</span>
            </h1>
            <p className="mt-1 text-sm font-bold text-rose-900 sm:text-base dark:text-sakura">
              System Admin · Backend Engineer · AWS Champion Instructor
            </p>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200">
              I build systems in Lilongwe, Malawi, and teach cloud skills around the world.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="social-links-heading">
        <h2 id="social-links-heading" className="mb-1 text-2xl font-extrabold text-slate-900 font-display dark:text-white">
          Connect <span className="text-red-700 dark:text-sakura">With Me</span>
        </h2>
        <hr className="mb-3 w-10 border-t-4 border-red-700 dark:border-sakura" />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:gap-4">
          {socials.map(social => (
            <Link
              key={social.name}
              href={social.url}
              target={social.url.startsWith('mailto:') ? undefined : '_blank'}
              rel={social.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className={panelClass}
            >
              <PanelContent item={social} description={social.description} action="↗" />
            </Link>
          ))}
          <TinderPanel />
        </div>
      </section>

      <section aria-labelledby="links-about-heading" className="rounded-2xl border border-sakura-light bg-sakura-light/30 p-4 dark:border-[var(--night-line)] dark:bg-[var(--night-panel)]">
        <h2 id="links-about-heading" className="text-lg font-extrabold font-display">
          A little <span className="text-red-700 dark:text-sakura">about me</span>
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          I grew up around teachers and ended up in an AWS classroom. If you want to talk cloud architecture,
          set up training, or share a Linux rabbit hole, my inbox is open.
        </p>
      </section>
    </div>
  )
}
