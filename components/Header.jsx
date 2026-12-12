'use client'
import publicAsset from "./publicAsset";
import { useEffect, useState } from "react"
import { Moon } from "./_icons/moon"
import { Sun } from "./_icons/sun"
import Image from "next/image"
import Link from "next/link"
import { Linkedin } from "./_icons/linkedin"
import { Githubk } from "./_icons/github"
import { Aws } from "./_icons/aws"
import styles from "./Header.module.css"

const shortcuts = [
  { href: "https://www.credly.com/users/albert-banda/badges", label: "Credly badges", Icon: Aws },
  { href: "https://github.com/President-Banda", label: "GitHub", Icon: Githubk },
  { href: "https://www.linkedin.com/in/albertbanda-tech", label: "LinkedIn", Icon: Linkedin },
]

const controlClass = "grid h-[2.6rem] w-[2.6rem] shrink-0 place-items-center rounded-lg border border-rose-200 bg-white/80 text-slate-900 hover:bg-sakura-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 dark:border-rose-900 dark:bg-dark-color dark:text-sakura dark:hover:bg-rose-950"

export default function Header() {
  const [darkMode, setDarkMode] = useState(false)

  function applyMode(dark) {
    document.documentElement.classList.toggle('dark', dark)
    setDarkMode(dark)
  }

  function switchMode() {
    const dark = !document.documentElement.classList.contains('dark')
    applyMode(dark)
    try { localStorage.setItem('darkMode', String(dark)) } catch {}
  }

  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    function syncPreference() {
      let saved = null
      try { saved = localStorage.getItem('darkMode') } catch {}
      applyMode(saved === null ? system.matches : saved === 'true')
    }
    syncPreference()
    system.addEventListener('change', syncPreference)
    window.addEventListener('storage', syncPreference)
    return () => {
      system.removeEventListener('change', syncPreference)
      window.removeEventListener('storage', syncPreference)
    }
  }, [])

  return (
    <header className={`${styles.banner} flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-b border-sakura px-3 py-3 sm:px-5 md:flex-nowrap md:py-3.5 dark:border-rose-950`}>
      <Link href="/" className="inline-flex min-h-[2.75rem] min-w-0 items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">
        <Image
          src={publicAsset("/images/akatsuki-sage-avatar.png")}
          alt=""
          width={56}
          height={56}
          className={`${styles.portrait} h-12 w-12 shrink-0 rounded-lg border-2 border-white bg-white sm:h-14 sm:w-14 dark:border-sakura`}
        />
        <span className={`${styles.title} flex min-w-0 flex-col leading-tight`}>
          <span className="font-display text-[clamp(1.4rem,4vw,2.1rem)] font-extrabold leading-none tracking-tight text-slate-900 dark:text-white">
            Albert <span className="text-rose-800 dark:text-sakura">Banda</span>
          </span>
          <span className="mt-1 text-xs font-semibold text-rose-900 dark:text-rose-200">
            president
          </span>
        </span>
      </Link>

      <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
        {shortcuts.map(({ href, label, Icon }) => (
          <Link key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={controlClass}>
            <Icon />
          </Link>
        ))}
        <button
          type="button"
          onClick={switchMode}
          aria-label="Toggle dark mode"
          aria-pressed={Boolean(darkMode)}
          className={controlClass}
        >
          {darkMode ? <Sun /> : <Moon />}
        </button>
      </div>
    </header>
  )
}
