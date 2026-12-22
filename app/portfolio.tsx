import type { ReactNode } from "react"
import { about, Bio, caseStudies, education, experiences, now, offTheClock, skills, smallerThings } from "@/data/constants"
import { Reveal, TopBar } from "./chrome"

const external = { target: "_blank", rel: "noreferrer" }
const LINK = "inline-flex min-h-11 min-w-11 items-center font-semibold underline decoration-lime decoration-[3px] underline-offset-4 transition-colors hover:decoration-fg"
// the 12-column index grid every row and section sits on
const GRID = "gutter lg:grid lg:grid-cols-12 lg:gap-x-6"

// `backticks` in the copy become mono numbers
const rich = (text: string) =>
  text.split("`").map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap font-mono text-[0.94em] font-medium">{part}</span> : part))

/* -------------------------------------------------------------------- hero */
function Hero() {
  const [first, last] = Bio.name.split(" ")
  return (
    <section id="top" className={`${GRID} pb-6 pt-3 lg:pb-9 lg:pt-5`}>
      <h1 className="sr-only">{Bio.name}, backend and ML systems engineer</h1>
      <div aria-hidden className="col-span-5 select-none overflow-hidden font-display text-[25.5vw] leading-[0.86] sm:text-[8.25rem] lg:text-[min(8.6vw,8.25rem)]">
        <div className="hero-name lg:whitespace-nowrap">
          {first} <span className="text-red">{last}</span>
        </div>
      </div>
      <div className="col-span-7 mt-4 max-w-[46rem] lg:mt-1">
        <p className="text-xl font-medium leading-snug text-pretty lg:text-2xl lg:leading-snug">{Bio.intro}</p>
        <p className="mt-3 text-pretty">{Bio.facts.join(" ")}</p>
        <div className="mt-2 flex flex-wrap gap-x-6">
          <a href={Bio.resume} {...external} className={LINK}>Resume</a>
          <a href={Bio.github} {...external} className={LINK}>GitHub</a>
          <a href={Bio.linkedin} {...external} className={LINK}>LinkedIn</a>
          <a href={`mailto:${Bio.email}`} className={LINK}>Email</a>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------- work */
type Case = (typeof caseStudies)[number]

// one block per leader-kill trial, filled when the cluster got a new leader
function Trials({ total, before, after }: { total: number; before: number; after: number }) {
  return (
    <figure className="mt-6">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2">
        {([["Before", before], ["After", after]] as const).map(([label, n]) => (
          <div key={label} className="contents">
            <span>{label}</span>
            <span aria-hidden className="flex gap-0.5">
              {Array.from({ length: total }, (_, i) => <span key={i} className={`h-5 flex-1 ${i < n ? "bg-lime" : "bg-fg/15"}`} />)}
            </span>
            <span className="text-right font-mono text-[0.94em] font-medium">{n} of {total}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-[0.95rem] leading-normal text-fg/70">Each block is one trial where I killed the leader. Filled means a new leader took over.</figcaption>
    </figure>
  )
}

function Row({ c }: { c: Case }) {
  return (
    <details id={c.id} className="project border-t-2 border-fg">
      {/* no heading in here: some screen readers drop headings inside a summary, so it sits in the body */}
      <summary className="gutter grid grid-cols-[minmax(0,1fr)_1.25rem] items-baseline gap-x-6 gap-y-0.5 py-3.5 lg:grid-cols-12 lg:py-4">
        <span className="project-title text-xl font-semibold leading-tight tracking-tight lg:col-span-5 lg:text-[1.625rem]">{c.title}</span>
        <span className="hidden text-fg/70 lg:col-span-3 lg:block">{c.kind}</span>
        <span className="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:pr-9">{rich(c.result)}</span>
        <span aria-hidden className="project-mark col-start-2 row-span-2 row-start-1 self-center justify-self-end lg:col-start-12 lg:row-span-1" />
      </summary>
      <div className={`${GRID} pb-10 pt-3 lg:pb-14 lg:pt-5`}>
        <h3 className="sr-only">{c.title}</h3>
        <div className="col-span-5 lg:pr-6">
          <p className="mb-4 text-fg/70 lg:hidden">{c.kind}</p>
          <h4 className="font-semibold">Problem</h4>
          <p className="text-xl font-medium leading-snug text-pretty lg:text-2xl lg:leading-snug">{c.problem}</p>
          {c.trials && <Trials {...c.trials} />}
          {c.tools && <p className="mt-6 text-fg/70">{c.tools}</p>}
        </div>
        <div className="col-span-7 mt-6 max-w-[42rem] space-y-5 lg:mt-0">
          {c.story.map(([title, text]) => (
            <div key={title}>
              <h4 className="font-semibold">{title}</h4>
              <p>{rich(text)}</p>
            </div>
          ))}
          {c.link && <a href={c.link[1]} {...external} className={LINK}>{c.link[0]}<span className="sr-only"> for {c.title}</span></a>}
        </div>
      </div>
    </details>
  )
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">Work</h2>
      <div className="border-b-2 border-fg">{caseStudies.map((c) => <Row key={c.id} c={c} />)}</div>
      <div data-reveal className="gutter pb-14 pt-6 lg:pb-16">
        <h3 className="font-semibold">Smaller things</h3>
        <ul className="mt-3 grid gap-x-6 gap-y-5 sm:grid-cols-2 xl:grid-cols-[1.45fr_1fr_1fr_1.2fr]">
          {smallerThings.map((p) => (
            <li key={p.title} className="text-[0.95rem] leading-normal">
              <h4 className="font-semibold">{p.title}</h4>
              <p className="max-w-[32rem] text-fg/80">{rich(p.desc)}</p>
              <div className="flex gap-5">
                {p.links.map(([label, href]) => <a key={href} href={href} {...external} className={LINK}>{label}<span className="sr-only"> for {p.title}</span></a>)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- sections */
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t-2 border-fg">
      <div data-reveal className={`${GRID} pb-14 pt-6 lg:pb-20 lg:pt-8`}>
        <h2 id={`${id}-title`} className="col-span-5 text-[1.75rem] font-semibold leading-tight tracking-tight lg:text-4xl">{title}</h2>
        <div className="col-span-7 mt-4 max-w-[44rem] lg:mt-1">{children}</div>
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 text-lg leading-relaxed">{about.map((t) => <p key={t}>{t}</p>)}</div>
    </Section>
  )
}

function Now() {
  return (
    <Section id="now" title="Now">
      <ul className="space-y-1.5 text-xl font-medium leading-snug lg:text-2xl lg:leading-snug">{now.map((t) => <li key={t}>{t}</li>)}</ul>
      <h3 className="mt-8 font-semibold">Off the clock</h3>
      <p>{offTheClock}</p>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-9">
        {experiences.map((e) => (
          <div key={e.company}>
            <h3 className="text-xl font-semibold leading-tight">{e.company}</h3>
            <p className="mt-1 text-fg/70">{e.role}, {e.date}</p>
            <ul className="mt-3 space-y-3">{e.points.map((t) => <li key={t}>{rich(t)}</li>)}</ul>
          </div>
        ))}
        <div>
          <h3 className="text-xl font-semibold leading-tight">Tools I use</h3>
          <dl className="mt-3 grid gap-x-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-y-2">
            {skills.map(([k, v]) => (
              <div key={k} className="mb-3 sm:contents">
                <dt className="text-fg/70">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" title="Education">
      <div className="space-y-7">
        {education.map((e) => (
          <div key={e.degree}>
            <h3 className="text-xl font-semibold leading-tight">{e.degree}</h3>
            <p className="mt-1 text-fg/70">{e.school}, {e.date}</p>
            <p className="mt-1">{rich(`\`${e.gpa}\` GPA. ${e.note}.`)}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="text-lg">I&apos;m looking for 2027 new grad roles and I&apos;m open to relocating.</p>
      <a href={`mailto:${Bio.email}`} className={`${LINK} mt-2 text-xl sm:text-3xl`}>{Bio.email}</a>
      <div className="mt-3 flex flex-wrap gap-x-6">
        {[["Resume", Bio.resume], ["GitHub", Bio.github], ["LinkedIn", Bio.linkedin]].map(([label, href]) => <a key={label} href={href} {...external} className={LINK}>{label}</a>)}
      </div>
    </Section>
  )
}

/* -------------------------------------------------------------------- page */
export default function Portfolio() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-fg focus:px-4 focus:py-3 focus:text-ink">Skip to work</a>
      <TopBar />
      <Reveal />
      <main className="text-[1.0625rem] leading-relaxed">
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
