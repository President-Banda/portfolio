'use client'

import publicAsset from "./publicAsset";
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import BlogMeta from './BlogMeta'
import styles from '../app/blog/Blog.module.css'

function StoryLink({ post, featured = false }) {
  return (
    <Link
      href={`/blog/posts/${post.slug}`}
      className={`group grid min-w-0 gap-4 rounded-2xl p-4 text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
        featured ? `${styles.feature} sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:items-center sm:p-6` : styles.story
      }`}
    >
      <div className="flex min-w-0 flex-col items-start gap-2.5">
        {featured && <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--accent)]">Latest article</span>}
        <BlogMeta post={post} />
        <h3 className={`font-extrabold leading-tight font-display group-hover:text-[var(--accent)] ${featured ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>
          {post.title}
        </h3>
        {post.subtitle && <p className="text-sm leading-relaxed text-[var(--muted)]">{post.subtitle}</p>}
        <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent)]">
          Read article <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5">→</span>
        </span>
      </div>
      {featured && post.cover && (
        <span className={`${styles.cover} aspect-[16/9] rounded-xl`}>
          <Image
            src={publicAsset(post.cover)}
            alt=""
            fill
            sizes="(min-width: 768px) 31vw, (min-width: 480px) 38vw, 90vw"
            className="object-contain p-1"
          />
        </span>
      )}
    </Link>
  )
}

export default function BlogClient({ posts }) {
  const [query, setQuery] = useState('')
  const [activeCategory, setCategory] = useState('All')
  const categories = ['All', ...new Set(posts.map(post => post.category))]
  const term = query.trim().toLowerCase()
  const filtered = posts.filter(post =>
    (activeCategory === 'All' || post.category === activeCategory) &&
    [post.title, post.subtitle, post.category].some(value => value.toLowerCase().includes(term))
  )
  const browsingAll = activeCategory === 'All' && !term
  const latest = browsingAll ? filtered[0] : null
  const stories = latest ? filtered.slice(1) : filtered

  function resetFilters() {
    setQuery('')
    setCategory('All')
  }

  return (
    <section aria-labelledby="articles-heading">
      <div className="mb-4 rounded-xl border border-[var(--line)] bg-[var(--panel)] p-3 sm:p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id="articles-heading" className="text-xl font-extrabold font-display">Articles</h2>
          <p role="status" className="text-xs font-semibold text-[var(--muted)]">
            {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
          </p>
        </div>
        <div role="search" aria-label="Search blog" className="mt-3 flex items-center gap-2">
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search articles"
            className="min-h-[2.75rem] w-full min-w-0 rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3 text-base text-[var(--ink)] placeholder:text-[var(--muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] sm:text-sm"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="min-h-[2.75rem] shrink-0 px-2 text-sm font-bold text-[var(--accent)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
              Clear search
            </button>
          )}
        </div>
        <div role="group" aria-label="Filter by topic" className="mt-3 flex flex-wrap gap-1.5">
          {categories.map(category => (
            <button
              key={category}
              type="button"
              aria-pressed={category === activeCategory}
              onClick={() => setCategory(category)}
              className={`min-h-[2.5rem] rounded-full border px-3 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                category === activeCategory
                  ? 'border-transparent bg-red-800 text-white dark:bg-sakura dark:text-slate-900'
                  : 'border-[var(--line)] text-[var(--ink)] hover:bg-[var(--wash)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {latest && <StoryLink post={latest} featured />}

      {stories.length > 0 && (
        <ul className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${latest ? 'mt-4' : ''}`}>
          {stories.map(post => (
            <li key={post.slug} className="grid"><StoryLink post={post} /></li>
          ))}
        </ul>
      )}

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--paper)] p-6 text-center">
          <p className="font-bold text-[var(--ink)]">No articles match your search.</p>
          <button type="button" onClick={resetFilters} className="mt-2 min-h-[2.5rem] text-sm font-bold text-[var(--accent)] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
            Clear filters
          </button>
        </div>
      )}
    </section>
  )
}
