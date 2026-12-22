"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { CIRCLE, Ink } from "./ink"

const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "now", label: "Now" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
]

/* ------------------------------------------------------------------ reveal */
// Plays one short entrance the first time a [data-reveal] element scrolls in. Content is never hidden
// beforehand, so it stays readable without JS, in print and with reduced motion. [data-draw] strokes are drawn instead.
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
        const frames = target.matches("[data-draw]")
          ? [{ clipPath: "inset(-20% 100% -20% 0)" }, { clipPath: "inset(-20% -5% -20% 0)" }]
          : [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }]
        target.animate(frames, { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" })
      }
    })
    document.querySelectorAll("[data-reveal], [data-draw]").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}

/* --------------------------------------------------------------------- nav */
function useActiveSection() {
  const [active, setActive] = useState("")
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      const passed = SECTIONS.filter((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight * 0.4)
      setActive((atEnd ? SECTIONS : passed).at(-1)?.id ?? "")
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
  const [time, setTime] = useState("--:--")
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-US", { timeZone: "America/Phoenix", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return <div className="hand whitespace-nowrap">Tempe, AZ {time}</div>
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const dark = mounted ? resolvedTheme === "dark" : true
  return (
    <button onClick={() => setTheme(dark ? "light" : "dark")} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} className="flex h-11 w-11 items-center justify-center transition-colors hover:text-lime">
      {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  )
}

// Native button commands open and close the menu without JS; onClick covers browsers that lack them.
const command = (command: string) => ({ command, commandfor: "menu" })

export function TopBar() {
  const active = useActiveSection()
  const menu = useRef<HTMLDialogElement>(null)
  const current = (id: string) => (active === id ? "true" : undefined)

  return (
    <header className="gutter sticky top-0 z-40 flex h-14 items-center justify-between bg-ink">
      <Clock />
      <div className="-mr-3 flex items-center gap-1">
        <nav aria-label="Sections" className="hidden gap-6 pr-3 lg:flex">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={current(s.id)} className="inline-flex min-h-11 min-w-11 items-center justify-center decoration-lime decoration-[3px] underline-offset-4 transition-colors hover:text-lime aria-[current]:underline">{s.label}</a>
          ))}
        </nav>
        <button {...command("show-modal")} onClick={() => menu.current?.open || menu.current?.showModal()} aria-haspopup="dialog" className="min-h-11 px-3 lg:hidden">Menu</button>
        <ThemeToggle />
      </div>

      {/* native dialog: focus stays inside, Escape or a tap outside closes it, focus returns to the button.
          Not hidden at lg: hiding an open modal would leave the page inert. */}
      <dialog ref={menu} id="menu" aria-label="Menu" className="menu" {...{ closedby: "any" }} onClick={(e) => {
        // a tap beside the page, or on a section, closes it
        if (e.target === e.currentTarget || (e.target as Element).closest("a")) e.currentTarget.close()
      }}>
        <div className="menu-page taped">
          <div className="paper torn px-5 pt-7">
            <div className="flex items-center justify-between">
              <p className="title text-[3rem]!">Contents</p>
              <button {...command("close")} onClick={() => menu.current?.close()} aria-label="Close menu" className="menu-mark relative -mr-2 flex h-12 w-12 items-center justify-center text-red">
                <Ink box="0 0 24 24" d="M3 2Q12 13 22 21M21 3Q11 12 2 22" className="w-6" />
                <Ink stretch box="0 0 200 50" d={CIRCLE} className="menu-circle" />
              </button>
            </div>
            <nav aria-label="Sections" className="menu-lines mt-3">
              {SECTIONS.map((s, i) => (
                <a key={s.id} href={`#${s.id}`} aria-current={current(s.id)} className="menu-mark flex min-h-[3.25rem] items-center text-xl font-semibold">
                  <span aria-hidden className="hand w-[4.5rem] flex-none">p. 0{i + 1}</span>
                  <span className="relative">
                    {s.label}
                    <Ink stretch box="0 0 200 14" d="M3 8Q60 2 110 7T197 5M14 12Q90 7 170 11" className="menu-underline" />
                    <Ink stretch box="0 0 200 50" d={CIRCLE} className="menu-circle" />
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </dialog>
    </header>
  )
}
