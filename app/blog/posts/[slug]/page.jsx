import publicAsset from "../../../../components/publicAsset";
import { Children, isValidElement } from 'react'
import { compiler } from 'markdown-to-jsx'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BlogMeta from '../../../../components/BlogMeta'
import getPostMetaData, { getPost } from '../../../../components/getPostMetaData'
import Scroll from '../../../../components/Scroll'
import FeedbackForm from '../../../../components/FeedbackForm'
import styles from '../../Blog.module.css'

export function generateStaticParams() {
  return getPostMetaData().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return { title: `${post.title} | Albert Banda`, description: post.subtitle }
}

function Table({ children, ...props }) {
  return (
    <div className={styles.tableScroll} role="region" aria-label="Article table" tabIndex={0}>
      <table {...props}>{children}</table>
    </div>
  )
}

function ArticleImage({ src, alt }) {
  // Markdown images may have arbitrary dimensions.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={publicAsset(src)} alt={alt ?? ''} loading="lazy" />
}

const markdownOptions = {
  wrapper: 'div',
  overrides: {
    h1: { component: 'h2' },
    table: { component: Table },
    img: { component: ArticleImage },
  },
}

function headingText(children) {
  return Children.toArray(children).map(child =>
    isValidElement(child) ? headingText(child.props.children) : String(child)
  ).join('')
}

function getOutline(body) {
  return Children.toArray(body.props.children)
    .filter(node => isValidElement(node) && (node.type === 'h2' || node.type === 'h3') && node.props.id)
    .map(node => ({ id: node.props.id, title: headingText(node.props.children), level: node.type }))
}

export default async function Article({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const body = compiler(post.content, markdownOptions)
  const outline = getOutline(body)
  const related = getPostMetaData().filter(entry => entry.slug !== slug && entry.category === post.category).slice(0, 2)

  return (
    <article className="mx-auto min-w-0 max-w-6xl" aria-labelledby="blog-post-title">
      <Scroll />
      <header className={`${styles.feature} mb-5 rounded-2xl px-4 py-5 sm:px-7 sm:py-7`}>
        <BlogMeta post={post} />
        <h1 id="blog-post-title" className="mt-3 max-w-4xl text-2xl font-extrabold leading-tight font-display sm:text-4xl">
          {post.title}
        </h1>
        {post.subtitle && <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">{post.subtitle}</p>}
        <p className="mt-3 text-sm font-bold text-[var(--ink)]">Albert Banda</p>
      </header>

      <div className={`grid min-w-0 gap-4 ${outline.length > 0 ? 'lg:grid-cols-[minmax(0,1fr)_minmax(11rem,16rem)]' : ''}`}>
        {outline.length > 0 && (
          <aside className="min-w-0 lg:col-start-2 lg:row-start-1">
            <nav aria-label="On this page" className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-3.5 lg:sticky lg:top-4">
              <h2 className="text-sm font-extrabold font-display">On this page</h2>
              <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5 lg:flex-col">
                {outline.map(section => (
                  <li key={section.id} className={section.level === 'h3' ? 'lg:pl-2.5' : undefined}>
                    <a href={`#${section.id}`} className="block rounded-sm text-sm leading-snug text-[var(--accent)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        )}

        <div className="min-w-0 rounded-2xl border border-[var(--line)] bg-[var(--panel)] px-4 py-5 sm:px-7 sm:py-7 lg:col-start-1 lg:row-start-1">
          <div className={`${styles.prose} mx-auto max-w-[72ch]`}>
            {body}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <nav aria-label="Related articles" className="mt-5 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4">
          <h2 className="text-lg font-extrabold font-display">Keep reading</h2>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {related.map(entry => (
              <li key={entry.slug}>
                <Link href={`/blog/posts/${entry.slug}`} className="block rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-sm font-bold text-[var(--accent)] hover:bg-[var(--wash)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
                  {entry.title} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4 sm:p-6">
        <FeedbackForm articleTitle={post.title} />
      </div>
    </article>
  )
}
