const categoryColors = {
  AWS: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200',
  'ML & AI': 'bg-violet-100 text-violet-900 dark:bg-violet-950 dark:text-violet-200',
  Infrastructure: 'bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-200',
  Fundamentals: 'bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-200',
}

export default function BlogMeta({ post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[var(--muted)]">
      <span className={`rounded-md px-2 py-0.5 font-bold ${categoryColors[post.category] ?? categoryColors.AWS}`}>
        {post.category}
      </span>
      {post.date && <span>{post.date}</span>}
      <span>{post.readTime} min read</span>
    </div>
  )
}
