"use client"

import { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { useTheme } from "next-themes"
import { Menu, Moon, Sun, X } from "lucide-react"
import { Bio } from "@/data/constants"

const SECTIONS = [
  { id: "top", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "now", label: "Now" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
]

const EASING = "cubic-bezier(0.22, 1, 0.36, 1)"

function Monogram({ className }: { className: string }) {
  return <span className={`font-display leading-none text-fg ${className}`}>RB<span className="text-red">.</span></span>
}

/* ------------------------------------------------------------------ reveal */
// Plays one short entrance the first time a [data-reveal] element scrolls in. Content is never hidden
// beforehand, so it stays readable without JS, in print and with reduced motion.
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const seen = new WeakSet<Element>()
    const io = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect, rootBounds } of entries) {
        const first = !seen.has(target)
        seen.add(target)
        if (!isIntersecting) continue
        io.unobserve(target)
        // already on screen at load, or jumped past: leave it alone
        if (first || boundingClientRect.top < (rootBounds?.height ?? innerHeight) / 2) continue
        target.animate([{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: EASING })
      }
    })
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}

/* --------------------------------------------------------------------- nav */
function useActiveSection() {
  const [active, setActive] = useState("top")
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      const passed = SECTIONS.filter((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight * 0.4)
      setActive((atEnd ? SECTIONS : passed).at(-1)?.id ?? "top")
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
    }
  }, [])
  return active
}

function Clock() {
  const [time, setTime] = useState("--:--:--")
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-US", { timeZone: "America/Phoenix", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return <div className="whitespace-nowrap">Tempe, AZ · {time}</div>
}

export function Nav() {
  const active = useActiveSection()
  const menu = useRef<HTMLDialogElement>(null)
  const iconBtn = "flex h-11 w-11 items-center justify-center rounded-full border border-fg/20"

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col justify-between overflow-y-auto border-r border-fg/10 bg-ink px-6 py-8 font-mono lg:flex">
        <div>
          <Monogram className="text-3xl" />
          <div className="mt-2 text-xs text-fg/70">{Bio.role}</div>
        </div>
        <nav aria-label="Sections" className="border-l border-fg/15">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={active === s.id ? "true" : undefined}
              className="-ml-px flex min-h-11 items-center border-l-2 border-transparent pl-5 text-sm text-fg/70 transition-colors hover:text-fg aria-[current]:border-lime aria-[current]:text-fg"
            >
              {s.label}
            </a>
          ))}
        </nav>
        <div className="text-xs text-fg/70">
          <Clock />
          <div className="mt-1">Open to relocation</div>
        </div>
      </aside>

      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center gap-3 border-b border-fg/10 bg-ink pl-6 font-mono lg:hidden">
        <Monogram className="text-2xl" />
        <span className="text-xs text-fg/70">{SECTIONS.find((s) => s.id === active)?.label}</span>
        <button onClick={() => menu.current?.showModal()} aria-label="Open menu" aria-haspopup="dialog" className={`absolute right-[4.75rem] ${iconBtn}`}>
          <Menu size={18} aria-hidden />
        </button>
      </header>

      {/* native dialog: focus stays inside, Escape closes it, focus returns to the button.
          Not hidden at lg: hiding an open modal would leave the page inert. */}
      <dialog ref={menu} aria-label="Menu" className="menu m-0 h-dvh max-h-none w-full max-w-none bg-ink px-6 text-fg">
        <button onClick={() => menu.current?.close()} aria-label="Close menu" className={`absolute right-5 top-2.5 ${iconBtn}`}>
          <X size={18} aria-hidden />
        </button>
        <nav aria-label="Sections" className="flex min-h-full flex-col justify-center py-16">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => menu.current?.close()}
              aria-current={active === s.id ? "true" : undefined}
              className="flex min-h-14 items-center border-b border-fg/10 font-display text-4xl aria-[current]:text-lime"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </dialog>
    </>
  )
}

/* ------------------------------------------------------------ theme toggle */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  useEffect(() => setMounted(true), [])
  const dark = mounted ? resolvedTheme === "dark" : true

  // circular reveal that grows out of the button (View Transitions API); falls back to an instant switch
  const toggle = async () => {
    const next = dark ? "light" : "dark"
    if (!document.startViewTransition || !btn.current || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next)
      return
    }
    const b = btn.current.getBoundingClientRect()
    const x = b.left + b.width / 2
    const y = b.top + b.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const t = document.startViewTransition(() => {
      document.documentElement.classList.toggle("dark", next === "dark")
      flushSync(() => setTheme(next))
    })
    try {
      await t.ready
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: EASING, pseudoElement: "::view-transition-new(root)" }
      )
    } catch {
      // transition was skipped (e.g. tab hidden); the theme has already switched
    }
  }

  return (
    <button
      ref={btn}
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="fixed right-5 top-2.5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-fg/20 bg-ink transition-colors hover:border-fg/60 lg:left-[11.75rem] lg:right-auto lg:top-6"
    >
      {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  )
}
