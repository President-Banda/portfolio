'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Education } from './_icons/education'
import { Hobbies } from './_icons/hobbies'
import { Info } from './_icons/info'
import { Links } from './_icons/links'
import { Work } from './_icons/work'
import { Projects } from './_icons/projects'
import { Blog } from './_icons/blog'
import MobileMenu from './MobileMenu'

const navItems = [
  { href: '/',              Icon: Info,         label: 'About'          },
  { href: '/work',          Icon: Work,         label: 'Work'           },
  { href: '/projects',      Icon: Projects,     label: 'Projects'       },
  { href: '/education',     Icon: Education,    label: 'Education'      },
  { href: '/interests',     Icon: Hobbies,      label: 'Interests'      },
  { href: '/links',         Icon: Links,        label: 'Links'          },
  { href: '/blog',          Icon: Blog,         label: 'Blog'           },
]

const iconSlotClass = 'grid h-5 w-5 shrink-0 place-items-center text-base leading-none'

const Menu = () => {
  const pathname = usePathname()
  const compact = /^\/projects\/?$/.test(pathname) || pathname.startsWith('/blog/posts/')

  return (
    <>
      <nav aria-label="Main navigation" data-compact={compact || undefined} className="sticky top-3 z-20 hidden flex-col gap-0.5 self-start md:flex">
        {navItems.map(({ href, Icon, label }) => {
          const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
          const name = label === 'About' ? 'About Me' : label
          return (
            <Link
              key={href}
              href={href}
              aria-label={compact ? name : undefined}
              aria-current={active ? 'page' : undefined}
              className={`group relative flex min-h-[2.5rem] items-center rounded-r-lg border-l-2 py-1.5 text-sm font-semibold transition-colors
                focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-700
                ${compact ? 'justify-center' : 'gap-1.5 px-2'}
                ${active
                  ? 'border-red-700 bg-sakura-light text-rose-900 dark:border-sakura dark:bg-rose-950/60 dark:text-sakura'
                  : 'border-transparent text-slate-700 hover:bg-sakura-light/70 dark:text-slate-200 dark:hover:bg-white/5'
                }`}
            >
              <span aria-hidden="true" className={iconSlotClass}><Icon /></span>
              {compact ? (
                <span aria-hidden="true" className="pointer-events-none absolute left-full top-1/2 ml-2 hidden -translate-y-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs text-white shadow-sm group-focus-visible:block group-hover:block dark:bg-slate-100 dark:text-slate-900">
                  {name}
                </span>
              ) : name}
            </Link>
          )
        })}
      </nav>

      <MobileMenu key={pathname} items={navItems} pathname={pathname} />
    </>
  )
}

export default Menu
