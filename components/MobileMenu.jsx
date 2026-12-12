'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useRef, useState } from 'react'

const iconSlot = 'grid h-5 w-5 shrink-0 place-items-center text-xl leading-none'
const holdMs = 450

export default function MobileMenu({ items, pathname }) {
  const dialog = useRef(null)
  const trigger = useRef(null)
  const hold = useRef(null)
  const pressOrigin = useRef(null)
  const backdropPressed = useRef(false)
  const menuId = useId()
  const reducedMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const active = items.find(({ href }) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))) ?? items[0]
  const ActiveIcon = active.Icon

  function cancelHold() {
    window.clearTimeout(hold.current)
    hold.current = null
    pressOrigin.current = null
  }

  function openMenu() {
    cancelHold()
    if (dialog.current.open) return
    dialog.current.showModal()
    setOpen(true)
    dialog.current.querySelector('[aria-current="page"]')?.focus({ preventScroll: true })
  }

  function beginHold(event) {
    if (event.pointerType !== 'touch') return
    cancelHold()
    pressOrigin.current = [event.clientX, event.clientY]
    hold.current = window.setTimeout(openMenu, holdMs)
  }

  function checkHold(event) {
    if (!pressOrigin.current) return
    const [x, y] = pressOrigin.current
    if (Math.hypot(event.clientX - x, event.clientY - y) > 10) cancelHold()
  }

  function moveFocus(event) {
    const { key } = event
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return
    const links = Array.from(dialog.current.querySelectorAll('a'))
    const index = links.indexOf(document.activeElement)
    event.preventDefault()

    if (key === 'Home' || (index < 0 && key === 'ArrowDown')) links[0]?.focus()
    else if (key === 'End' || (index < 0 && key === 'ArrowUp')) links.at(-1)?.focus()
    else links[(index + (key === 'ArrowUp' ? -1 : 1) + links.length) % links.length]?.focus()
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const menu = dialog.current
    function closeOnDesktop(event) {
      if (event.matches) menu.close()
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      window.clearTimeout(hold.current)
    }
  }, [])

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-controls={menuId}
        aria-expanded={open}
        onClick={openMenu}
        onContextMenu={event => { event.preventDefault(); openMenu() }}
        onPointerDown={beginHold}
        onPointerMove={checkHold}
        onPointerUp={cancelHold}
        onPointerCancel={cancelHold}
        onPointerLeave={cancelHold}
        className="fixed bottom-[calc(env(safe-area-inset-bottom)_+_0.75rem)] right-3 z-50 inline-flex min-h-[2.75rem] touch-manipulation select-none items-center gap-2 rounded-full border border-sakura bg-white px-3.5 text-sm font-semibold text-rose-900 shadow-lg shadow-rose-900/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 [-webkit-touch-callout:none] md:hidden dark:border-rose-800 dark:bg-dark-color dark:text-sakura"
      >
        <span className={iconSlot} aria-hidden="true"><ActiveIcon /></span>
        Menu
        <span aria-hidden="true" className="text-xs leading-none">▴</span>
      </button>

      <dialog
        id={menuId}
        ref={dialog}
        aria-labelledby={`${menuId}-heading`}
        onClose={() => {
          setOpen(false)
          if (trigger.current?.getClientRects().length) trigger.current.focus({ preventScroll: true })
        }}
        onKeyDown={moveFocus}
        onPointerDown={event => { backdropPressed.current = event.target === event.currentTarget }}
        onClick={event => {
          if (backdropPressed.current && event.target === event.currentTarget) dialog.current.close()
          backdropPressed.current = false
        }}
        className="fixed inset-auto bottom-[calc(env(safe-area-inset-bottom)_+_4.5rem)] right-3 m-0 max-h-[calc(100dvh_-_5.75rem_-_env(safe-area-inset-bottom))] w-[min(17rem,calc(100vw_-_1.5rem))] overflow-y-auto overscroll-contain rounded-2xl bg-transparent p-0 text-slate-900 backdrop:bg-slate-950/20 md:hidden dark:text-white"
      >
        <motion.div
          initial={false}
          animate={{
            opacity: open ? 1 : 0,
            scale: open ? 1 : 0.92,
            y: open ? 0 : 8,
          }}
          transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 32 }}
          className="origin-bottom-right rounded-2xl border border-sakura-light bg-white p-2 shadow-xl dark:border-rose-900 dark:bg-dark-color"
        >
          <div className="mb-1 flex items-center justify-between border-b border-sakura-light px-2 pb-1 dark:border-rose-950">
            <h2 id={`${menuId}-heading`} className="text-base font-bold font-display">Menu</h2>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => dialog.current.close()}
              className="grid min-h-[2.5rem] min-w-[2.5rem] place-items-center rounded-lg text-lg text-red-700 hover:bg-sakura-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-700 dark:text-sakura dark:hover:bg-rose-950"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            <ul className="space-y-0.5">
              {items.map(({ href, Icon, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active.href === href ? 'page' : undefined}
                    onClick={() => dialog.current.close()}
                    className={`flex min-h-[2.75rem] items-center gap-3 rounded-lg px-3 py-1.5 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-red-700 ${
                      active.href === href
                        ? 'bg-sakura text-rose-950 dark:bg-[var(--night-wash)] dark:text-sakura'
                        : 'text-slate-800 hover:bg-sakura-light dark:text-slate-100 dark:hover:bg-rose-950'
                    }`}
                  >
                    <span className={iconSlot} aria-hidden="true"><Icon /></span>
                    <span className="flex-1">{label === 'About' ? 'About Me' : label}</span>
                    {active.href === href && <span aria-hidden="true" className="text-xs">✓</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>
      </dialog>
    </>
  )
}
