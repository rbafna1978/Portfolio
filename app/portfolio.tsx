import type { ReactNode } from "react"
import { about, Bio, caseStudies, education, experiences, now, offTheClock, skills, smallerThings } from "@/data/constants"
import { Nav, Reveal, ThemeToggle } from "./chrome"

const external = { target: "_blank", rel: "noreferrer" }

/* -------------------------------------------------------------------- hero */
function Hero() {
  const [first, last] = Bio.name.split(" ")
  const btn = "inline-flex min-h-11 items-center justify-center rounded-full border font-mono text-xs transition-colors sm:px-5 sm:text-sm"
  const ghost = `${btn} border-fg/30 hover:border-fg`
  return (
    <section id="top" className="flex flex-col justify-center px-6 pb-12 pt-24 lg:min-h-[88svh] lg:px-12 lg:py-16">
      <h1 className="sr-only">{Bio.name}, backend and ML systems engineer</h1>
      <div aria-hidden className="select-none overflow-hidden font-display text-[calc((100vw-3rem)/3.7)] leading-[0.86] lg:text-[min(17vw,14rem)]">
        <div className="hero-name flex flex-wrap gap-x-[0.22em]">
          <span>{first}</span>
          <span className="text-red">{last}</span>
        </div>
      </div>
      <p className="mt-6 max-w-[42rem] text-lg leading-relaxed text-pretty sm:text-xl lg:mt-8 lg:text-2xl lg:leading-normal">{Bio.intro}</p>
      <ul className="mt-5 flex flex-col gap-x-8 gap-y-1 font-mono text-sm sm:flex-row lg:text-base">
        {Bio.facts.map((f) => (
          <li key={f} className="flex items-center gap-2.5">
            <span aria-hidden className="h-2 w-2 bg-lime" />{f}
          </li>
        ))}
      </ul>
      <div className="mt-7 grid grid-cols-4 gap-2 sm:flex sm:gap-3">
        <a href={Bio.resume} {...external} className={`${btn} border-lime bg-lime text-ink hover:border-fg hover:bg-fg`}>Resume</a>
        <a href={Bio.github} {...external} className={ghost}>GitHub</a>
        <a href={Bio.linkedin} {...external} className={ghost}>LinkedIn</a>
        <a href={`mailto:${Bio.email}`} className={ghost}>Email</a>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ shared */
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-fg/10 px-6 py-16 lg:px-12 lg:py-20">
      <h2 id={`${id}-title`} data-reveal className="font-display text-5xl leading-none sm:text-6xl">{title}</h2>
      {children}
    </section>
  )
}

function TextLinks({ links, title }: { links: string[][]; title: string }) {
  return links.map(([label, href]) => (
    <a key={href} href={href} {...external} className="inline-flex min-h-11 min-w-11 items-center font-mono text-sm underline decoration-fg/40 underline-offset-4 transition-colors hover:decoration-lime">
      {label}<span className="sr-only"> for {title}</span>
    </a>
  ))
}

/* -------------------------------------------------------------------- work */
type Case = (typeof caseStudies)[number]

// one mark per leader-kill trial, filled when the cluster got a new leader
function Trials({ total, before, after }: { total: number; before: number; after: number }) {
  return (
    <div className="mt-5 space-y-3 font-mono text-xs">
      {([["Before", before], ["After", after]] as const).map(([label, n]) => (
        <div key={label}>
          <div className="flex justify-between"><span className="text-fg/70">{label}</span><span>{n} of {total}</span></div>
          <div aria-hidden className="mt-1.5 flex gap-0.5">
            {Array.from({ length: total }, (_, i) => <span key={i} className={`h-4 flex-1 rounded-[2px] ${i < n ? "bg-lime" : "bg-fg/15"}`} />)}
          </div>
        </div>
      ))}
    </div>
  )
}

function CaseStudy({ c }: { c: Case }) {
  return (
    <article data-reveal className="grid gap-x-12 gap-y-6 border-t border-fg/10 py-10 first:border-t-0 xl:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="xl:col-start-1">
        <h3 className="font-display text-4xl leading-none">{c.title}</h3>
        <p className="mt-2 font-mono text-sm text-fg/70">{c.context}</p>
      </div>
      <div className="xl:col-start-2 xl:row-span-2 xl:row-start-1">
        <p>
          <span className="block font-display text-6xl leading-none" style={{ color: c.hue }}>{c.headline.value}</span>
          <span className="mt-1.5 block text-sm text-fg/70">{c.headline.label}</span>
        </p>
        {c.trials && <Trials {...c.trials} />}
        <dl className="mt-5 font-mono text-xs">
          {c.stats.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-t border-fg/10 py-2">
              <dt className="text-fg/70">{k}</dt>
              <dd className="shrink-0 text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="max-w-[44rem] xl:col-start-1">
        <dl className="space-y-4">
          {c.story.map(([k, v]) => (
            <div key={k} className="grid gap-x-6 gap-y-1 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
              <dt className="font-mono text-sm text-fg/70 sm:leading-relaxed">{k}</dt>
              <dd className="leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
        {(c.tags.length > 0 || c.links.length > 0) && (
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 sm:pl-40">
            <TextLinks links={c.links} title={c.title} />
            <span className="font-mono text-xs text-fg/70">{c.tags.join(", ")}</span>
          </div>
        )}
      </div>
    </article>
  )
}

function Work() {
  return (
    <Section id="work" title="Work">
      <div className="mt-2">{caseStudies.map((c) => <CaseStudy key={c.id} c={c} />)}</div>
      <h3 data-reveal className="mt-6 font-display text-3xl">Smaller things</h3>
      <ul className="mt-3 max-w-[64rem]">
        {smallerThings.map((p) => (
          <li key={p.title} className="grid gap-x-6 border-t border-fg/10 py-3 md:grid-cols-[14rem_minmax(0,1fr)_7rem] md:items-baseline">
            <h4 className="font-semibold">{p.title}</h4>
            <p className="text-fg/80">{p.desc}</p>
            <div className="flex gap-5 md:justify-end"><TextLinks links={p.links} title={p.title} /></div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* --------------------------------------------------------------- about, now */
function About() {
  return (
    <Section id="about" title="About">
      <div data-reveal className="mt-8 max-w-[42rem] space-y-5 text-lg leading-relaxed">
        {about.map((t) => <p key={t}>{t}</p>)}
      </div>
    </Section>
  )
}

function Now() {
  return (
    <Section id="now" title="Now">
      <div data-reveal className="mt-8 grid max-w-[64rem] gap-x-12 gap-y-8 md:grid-cols-2">
        <ul className="space-y-3 text-lg">
          {now.map((t) => (
            <li key={t} className="flex gap-3"><span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 bg-lime" />{t}</li>
          ))}
        </ul>
        <div>
          <h3 className="font-mono text-sm text-fg/70">Off the clock</h3>
          <p className="mt-2 leading-relaxed">{offTheClock}</p>
        </div>
      </div>
    </Section>
  )
}

/* --------------------------------------------- experience, education, contact */
function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="mt-6 max-w-[64rem]">
        {experiences.map((e) => (
          <article key={e.company} data-reveal className="grid gap-x-12 gap-y-3 border-t border-fg/10 py-7 first:border-t-0 md:grid-cols-[15rem_minmax(0,1fr)]">
            <div>
              <h3 className="font-semibold">{e.company}</h3>
              <p className="text-sm text-fg/80">{e.role}</p>
              <p className="mt-1 font-mono text-xs text-fg/70">{e.date}</p>
            </div>
            <ul className="space-y-3 leading-relaxed">
              {e.points.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <h3 data-reveal className="mt-4 font-display text-3xl">Tools I use</h3>
      <dl className="mt-3 max-w-[64rem]">
        {skills.map(([k, v]) => (
          <div key={k} className="grid gap-x-12 gap-y-1 border-t border-fg/10 py-3 md:grid-cols-[15rem_minmax(0,1fr)]">
            <dt className="font-mono text-sm text-fg/70">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" title="Education">
      <div className="mt-6 max-w-[64rem]">
        {education.map((e) => (
          <div key={e.degree} data-reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3 border-t border-fg/10 py-6 first:border-t-0">
            <div>
              <h3 className="text-xl font-semibold">{e.degree}</h3>
              <p className="text-fg/80">{e.school}</p>
              <p className="mt-1 font-mono text-xs text-fg/70">{e.date}. {e.note}</p>
            </div>
            <p className="font-display text-5xl leading-none">{e.gpa} <span className="font-mono text-sm text-fg/70">GPA</span></p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div data-reveal>
        <p className="mt-8 max-w-[42rem] text-lg leading-relaxed">
          I&apos;m looking for a 2027 new grad role and I&apos;m open to relocating. Email is the best way to reach me.
        </p>
        <a href={`mailto:${Bio.email}`} className="mt-5 inline-flex min-h-11 items-center text-xl font-semibold underline decoration-red decoration-2 underline-offset-8 transition-colors hover:decoration-fg sm:text-3xl">{Bio.email}</a>
        <div className="mt-6 flex flex-wrap gap-x-8">
          <TextLinks title={Bio.name} links={[["Resume", Bio.resume], ["GitHub", Bio.github], ["LinkedIn", Bio.linkedin]]} />
        </div>
      </div>
      <p className="mt-16 font-mono text-xs text-fg/70">© {Bio.name}</p>
    </Section>
  )
}

/* -------------------------------------------------------------------- page */
export default function Portfolio() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-fg focus:px-4 focus:py-3 focus:text-ink">Skip to work</a>
      <Nav />
      <ThemeToggle />
      <Reveal />
      <main className="lg:pl-64">
        <Hero />
        <Work />
        <About />
        <Now />
        <Experience />
        <Education />
        <Contact />
      </main>
    </>
  )
}
