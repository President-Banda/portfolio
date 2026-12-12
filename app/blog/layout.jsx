'use client'

import publicAsset from "../../components/publicAsset";
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './Blog.module.css'

export default function BlogLayout({ children }) {
  const isPost = usePathname().startsWith('/blog/posts/')

  return (
    <div className={`${styles.shell} col-span-4 m-2 min-w-0 md:col-span-3 md:col-start-2`}>
      <header className={`${styles.masthead} mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-4 sm:px-6 ${isPost ? '' : 'sm:py-6'}`}>
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <Image src={publicAsset("/images/akatsuki-sage-avatar.png")} width={52} height={52} alt="" className="size-11 shrink-0 -rotate-3 rounded-lg border-2 border-white shadow-sm sm:size-[52px]" />
          <div>
            {isPost ? (
              <Link href="/blog" className="font-extrabold text-lg font-display text-[var(--ink)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
                Albert&apos;s Blog
              </Link>
            ) : (
              <h1 className="text-2xl font-extrabold leading-tight font-display sm:text-4xl">
                Albert&apos;s <span className="text-[var(--accent)]">Blog</span>
              </h1>
            )}
            <p className="mt-0.5 text-sm text-[var(--muted)]">Cloud, infrastructure, and lessons from the terminal</p>
          </div>
        </div>
        {isPost && (
          <Link href="/blog" className="inline-flex min-h-[2.5rem] items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 text-sm font-bold text-[var(--accent)] hover:bg-[var(--wash)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
            <span aria-hidden="true">←</span> All articles
          </Link>
        )}
      </header>

      {children}

      <footer className="mt-7 border-t border-[var(--line)] pb-4 pt-3 text-center text-xs text-[var(--muted)]">
        Written by{' '}
        <Link href="/" className="font-bold text-[var(--accent)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
          Albert Banda
        </Link>
      </footer>
    </div>
  )
}
