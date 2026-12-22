import type { CSSProperties, ReactNode } from "react"
import { about, Bio, caseStudies, education, experiences, now, skills, smallerThings } from "@/data/constants"
import { Reveal, TopBar } from "./chrome"

const external = { target: "_blank", rel: "noreferrer" }
const LINK = "inline-flex min-h-11 min-w-11 items-center font-semibold underline decoration-[3px] underline-offset-[5px] transition-colors hover:decoration-red"
const tilt = (deg: number, extra?: Record<string, string>) => ({ rotate: `${deg}deg`, ...extra }) as CSSProperties

// `backticks` in the copy get the highlighter
const rich = (text: string) => text.split("`").map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))

/* ---------------------------------------------------------------- drawing */
// roughens every .ink stroke
const Wobble = () => (
  <svg width="0" height="0" className="absolute" aria-hidden>
    <filter id="wobble" x="-10%" y="-30%" width="120%" height="160%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
      <feDisplacementMap in="SourceGraphic" scale="5" />
    </filter>
  </svg>
)

function Ink({ box, d, stretch, className = "", style }: { box: string; d: string; stretch?: boolean; className?: string; style?: CSSProperties }) {
  return <svg aria-hidden viewBox={box} preserveAspectRatio={stretch ? "none" : undefined} className={`ink ${className}`} style={style}><path d={d} /></svg>
}

const Ring = ({ children }: { children: ReactNode }) => (
  <span className="circled">{children}<Ink stretch box="0 0 200 50" d="M22 9Q100-3 180 10Q206 26 170 41Q90 54 18 40Q-10 24 34 6Q70 0 120 3" /></span>
)

// five-bar gates, with a fixed wobble so every render matches
function Tally({ n, className = "" }: { n: number; className?: string }) {
  let d = "", x = 6
  const w = (i: number, k: number) => Math.sin(i * 7.3 + k * 3.1) * 2.6
  const p = (...v: number[]) => v.map((a) => a.toFixed(1)).join(" ")
  for (let i = 0; i < n; i++) {
    if (i % 5 === 4) { d += `M${p(x - 45 + w(i, 1), 35 + w(i, 2))}L${p(x - 3 + w(i, 3), 9 + w(i, 4))}`; x += 14 }
    else { d += `M${p(x + w(i, 1), 5 + w(i, 2))}Q${p(x + w(i, 5), 22, x + w(i, 3), 40 + w(i, 4))}`; x += 11 }
  }
  const width = Math.max(x, 30)
  return <Ink box={`0 0 ${width} 44`} d={d} className={`max-w-full text-blue ${className}`} style={{ width: width * 1.1 }} />
}

const Trials = ({ before, after }: { before: number; after: number }) => (
  <div aria-hidden className="my-2 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2">
    <span className="hand">before</span><Tally n={before} />
    <span className="hand">after</span><Tally n={after} />
  </div>
)

const scribble = (w: number) => `M3 6L${w} 4M4 13L${w - 3} 12M3 20L${w - 1} 19`
function Bars({ rows, max }: { rows: readonly (readonly [string, number, string, string])[]; max: number }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4">
      {rows.map(([label, value, text, color]) => (
        <div key={label} className="contents">
          <span className="hand">{label}</span>
          <Ink stretch box="0 0 400 24" d={scribble((value / max) * 396)} className={`h-6 w-full ${color}`} />
          <span className="text-xl font-semibold">{text}</span>
        </div>
      ))}
    </div>
  )
}

const NumberLine = ({ className = "" }: { className?: string }) => (
  <div aria-hidden className={className}>
    <div className="relative">
      <Ink stretch box="0 0 260 40" d="M4 20Q130 16 256 21M5 11V29M130 10V28M255 11V30" className="h-10 w-full" />
      <Ink box="0 0 24 24" d="M2 1L22 23M22 0L2 22" className="absolute top-2 w-6 -translate-x-1/2 text-red" style={{ left: "81%" }} />
    </div>
    <div className="hand grid grid-cols-3"><span>0</span><span className="text-center whitespace-nowrap">0.5 is chance</span><span className="text-right">1</span></div>
  </div>
)

const Cluster = () => (
  <>
    <div className="relative max-w-[26rem]">
      <svg viewBox="0 0 420 330" role="img" aria-label="Sketch of a five-node cluster with its leader crossed out" className="ink w-full">
        <path className="opacity-55" d="M210 62L352 150M210 62L68 150M206 66L122 276M214 66L298 276" />
        <path d="M210 22Q252 24 251 63Q248 104 208 103Q168 100 170 60Q174 22 216 24M350 116Q388 118 387 152Q384 188 348 187Q314 184 316 148Q320 116 356 118M68 116Q106 118 105 152Q102 188 66 187Q32 184 34 148Q38 116 74 118M122 242Q160 244 159 278Q156 314 120 313Q86 310 88 274Q92 242 128 244M298 242Q336 244 335 278Q332 314 296 313Q262 310 264 274Q268 242 304 244" />
        <path className="text-red" d="M168 18L254 108M256 20L166 106" />
      </svg>
      <p className="hand hand-red absolute left-[64%] top-0">leader, SIGKILLed</p>
    </div>
    <p className="hand mt-3">5 nodes. someone else has to take over</p>
  </>
)

/* -------------------------------------------------------------------- hero */
type Case = (typeof caseStudies)[number]
const byId = Object.fromEntries(caseStudies.map((c) => [c.id, c])) as Record<string, Case>

function Scrap({ id, area, className, deg, delay, title, children, extra }: { id: string; area: string; className: string; deg: number; delay: number; title?: string; children?: ReactNode; extra?: Record<string, string> }) {
  return (
    <a href={`#${id}`} className={`scrap settle ${className}`} style={tilt(deg, { gridArea: area, "--d": `${delay}s`, ...extra })}>
      <strong className="block text-xl font-semibold leading-tight">{title ?? byId[id].title}</strong>
      {children}
      <span className="block">{rich(byId[id].result)}</span>
    </a>
  )
}

function Hero() {
  const [first, last] = Bio.name.split(" ")
  const [before, after] = Bio.intro.split("what happens when things fail.")
  return (
    <section id="top" className="gutter pb-10 lg:pb-6">
      <h1 className="sr-only">{Bio.name}, backend and ML systems engineer</h1>
      <div className="hero">
        <div aria-hidden className="mt-7 select-none self-end whitespace-nowrap font-display text-[22vw] leading-[0.86] lg:mt-10 lg:text-[min(16.2vw,15rem,25vh)]" style={tilt(-2, { gridArea: "name", transformOrigin: "left bottom" })}>
          {first}{" "}
          <span className="relative text-red">{last}<Ink stretch box="0 0 400 30" d="M4 16Q90 4 190 13T396 8M30 25Q170 13 330 21" className="absolute inset-x-0 bottom-0 h-3 w-full text-fg lg:bottom-1 lg:h-5" /></span>
        </div>

        <div className="paper taped settle mt-10 px-6 pb-3 pt-7 lg:mt-8 lg:self-start lg:px-8" style={tilt(1, { gridArea: "who" })}>
          <p className="lead text-xl font-medium leading-snug text-pretty lg:text-[1.4rem] lg:leading-snug">{before}<mark>what happens when things fail.</mark>{after}</p>
          <p className="mt-3 text-pretty">MS CS at ASU, <Ring>graduating May 2027,</Ring> {Bio.wants}</p>
          <div className="mt-1 flex flex-wrap gap-x-5">
            <a href={Bio.resume} {...external} className={LINK}>Resume</a>
            <a href={Bio.github} {...external} className={LINK}>GitHub</a>
            <a href={Bio.linkedin} {...external} className={LINK}>LinkedIn</a>
            <a href={`mailto:${Bio.email}`} className={LINK}>Email</a>
          </div>
        </div>

        <div className="relative mr-6 mt-10 lg:mr-0 lg:mt-7 lg:self-start" style={{ gridArea: "raft" }}>
          <Scrap id="raft" area="auto" className="paper taped px-6 pb-5 pt-5" deg={-2} delay={0.06} extra={{ "--tape-x": "-28px", "--tape-r": "-34deg" }}><Trials before={2} after={20} /></Scrap>
          <div aria-hidden className="start"><span className="hand hand-red">start here</span><Ink box="0 0 72 128" d="M2 118Q54 124 46 10M32 24L46 6L60 22" className="h-full w-full" /></div>
        </div>

        <Scrap id="riskstream" area="risk" className="sticky-note mt-9 px-5 pb-6 pt-5 max-lg:ml-10 lg:mt-3 lg:self-start" deg={2.5} delay={0.12}>
          <Ink stretch box="0 0 400 24" d={scribble((225 / 600) * 396)} className="mt-3 h-5 w-full" />
          <Ink stretch box="0 0 400 24" d={scribble(396)} className="mb-2 mt-2 h-5 w-full text-blue" />
        </Scrap>

        <Scrap id="f1" area="f1" className="mt-9 lg:mt-7 lg:self-start" deg={-1.4} delay={0.18}><NumberLine className="mb-1 mt-1" /></Scrap>

        <Scrap id="nba" area="nba" className="slip taped mt-10 px-6 py-5 max-lg:mr-10 lg:ml-20 lg:mt-7 lg:self-start" deg={1.8} delay={0.24} title="NBA game outcomes" extra={{ "--tape-x": "60%", "--tape-r": "9deg" }} />

        <Scrap id="focus" area="focus" className="paper torn mt-9 px-6 pt-5 max-lg:ml-8 lg:mt-5 lg:self-start" deg={-2.2} delay={0.3}><span className="hand hand-red block py-1">{byId.focus.note}</span></Scrap>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------- work */
const drawings: Record<string, ReactNode> = {
  raft: <Cluster />,
  riskstream: <Bars max={600} rows={[["before", 225, "225/s", "text-fg"], ["after", 600, "600/s", "text-blue"]]} />,
  f1: <NumberLine />,
  nba: (
    <div>
      <Tally n={25} /><Tally n={25} className="my-3" /><Tally n={18} />
      <p className="mt-3">That&apos;s 68 of every 100 games, called right.</p>
    </div>
  ),
  focus: <Bars max={50} rows={[["ours", 22, "22%", "text-red"], ["plain", 41, "41%", "text-fg"]]} />,
}

function Project({ c, layout, lean }: { c: Case; layout: string; lean: number }) {
  const [[, built], [, result], [lastTitle, last]] = c.story
  return (
    <article id={c.id} aria-labelledby={`${c.id}-title`} className={`spread spread-${layout} max-lg:space-y-9`}>
      <div className="head">
        <h3 id={`${c.id}-title`} className="title">{c.title}</h3>
        <p className="hand mt-3">{c.kind}</p>
      </div>
      <div className="problem">
        <h4 className="font-semibold">Problem</h4>
        <p className="text-xl font-medium leading-snug text-pretty lg:text-2xl lg:leading-snug">{c.problem}</p>
      </div>
      {c.correction && (
        <p className="fix text-3xl font-semibold leading-tight lg:pl-6 lg:text-[2.6rem]" style={tilt(-2.5)}>
          {c.correction[0]} <del><span className="sr-only">Old claim: </span>{c.correction[1]}<svg aria-hidden data-draw viewBox="0 0 400 40" preserveAspectRatio="none" className="ink"><path d="M2 24Q120 12 398 18M10 30Q200 20 390 27" /></svg></del>{" "}
          <ins className="hand hand-red mt-1 block text-[2.7rem]! lg:ml-10 lg:text-[3.7rem]!"><span className="sr-only">Corrected: </span>{c.correction[2]}</ins>
        </p>
      )}
      <div className="built">
        <h4 className="font-semibold">What I built</h4>
        <p>{rich(built)}</p>
        {c.tools && <p className="mt-3 text-fg/70">{c.tools}</p>}
        {c.link && <a href={c.link[1]} {...external} className={`${LINK} mt-1`}>{c.link[0]}<span className="sr-only"> for {c.title}</span></a>}
      </div>
      <div className="drawing">
        {drawings[c.id]}
        {c.note && <p className="hand hand-red mt-6 text-[2rem]!" style={tilt(-2)}>{c.note}</p>}
      </div>
      <div data-reveal className="result paper taped px-6 pb-7 pt-8 lg:px-9" style={tilt(lean)}>
        <h4 className="font-semibold">Result</h4>
        {c.trials && <Trials {...c.trials} />}
        <p>{rich(result)}</p>
      </div>
      <div data-reveal className="learned sticky-note px-6 pb-8 pt-6 max-lg:ml-8" style={tilt(-lean * 1.8)}>
        <h4 className="font-semibold">{lastTitle}</h4>
        {lastTitle === "What I learned" && <p className="hand hand-red mb-1">the pundit&apos;s take:</p>}
        <p>{rich(last)}</p>
      </div>
    </article>
  )
}

const scraps = ["sticky-note", "", "slip", "paper torn"]
function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="gutter pt-12 lg:pt-16">
      <h2 id="work-title" className="sr-only">Work</h2>
      <div className="space-y-24 lg:space-y-32">
        {caseStudies.map((c, i) => <Project key={c.id} c={c} layout={"abcbc"[i]} lean={[-1.2, 1, -1, 1.3, -1.4][i]} />)}
      </div>
      <h3 className="title mt-24 text-[3.25rem]! lg:mt-32">Smaller things</h3>
      <ul className="mt-8 grid items-start gap-7 sm:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1.15fr]">
        {smallerThings.map((p, i) => (
          <li key={p.title} className={`${scraps[i]} px-6 pb-3 pt-5 ${i % 2 ? "lg:mt-8" : ""}`} style={tilt([-1.2, 0.8, 1.6, -1.5][i])}>
            <h4 className="text-lg font-semibold leading-tight">{p.title}</h4>
            <p className="mt-1">{rich(p.desc)}</p>
            <div className="flex gap-5">
              {p.links.map(([label, href]) => <a key={href} href={href} {...external} className={LINK}>{label}<span className="sr-only"> for {p.title}</span></a>)}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------ other pages */
function Page({ id, title, className = "", children }: { id: string; title: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="gutter pt-24 lg:pt-32">
      <div className={className}>
        <h2 id={`${id}-title`} className="title">{title}</h2>
        {children}
      </div>
    </section>
  )
}

function About() {
  const card = ([title, text]: string[]) => <><h3 className="mb-1 text-xl font-semibold leading-tight">{title}</h3><p>{rich(text)}</p></>
  return (
    <Page id="about" title="About" className={`about-page spread max-lg:space-y-10 ${about.photo ? "has-photo" : ""}`}>
      {about.photo && (
        <figure className="polaroid paper taped max-w-sm p-4 pb-5" style={tilt(-3, { "--tape-x": "-28px", "--tape-r": "-34deg" })}>
          {/* eslint-disable-next-line @next/next/no-img-element -- one lazy image; next/image would add client JS */}
          <img src={about.photo.src} alt={about.photo.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <figcaption className="hand mt-3 text-center">Tempe, AZ</figcaption>
        </figure>
      )}
      <div className="move">
        <svg data-draw aria-hidden viewBox="0 0 520 130" className="ink mb-3 w-full max-w-[36rem] text-blue"><path strokeDasharray="12 9" d="M20 96Q160-30 330 44T490 70" /><path d="M468 52L492 71L464 86M12 88L28 104M28 88L12 104" /></svg>
        {card(about.move)}
      </div>
      <div data-reveal className="watches sticky-note px-6 pb-8 pt-6 max-lg:mr-12" style={tilt(2.5)}>
        <Ink box="0 0 100 100" d="M50 6Q92 8 94 50Q92 93 50 94Q8 92 6 50Q8 8 54 7M50 50L71 43M50 50L42 84M50 12V20M88 50H80M50 88V80M12 50H20" className="mb-4 w-20" />
        {card(about.watches)}
      </div>
      <div className="f1-note text-lg" style={tilt(-1)}>{card(about.f1)}</div>
      <div data-reveal className="critic paper taped px-7 pb-7 pt-8" style={tilt(1.4)}>{card(about.critic)}</div>
      <p className="venues hand text-[1.8rem]!" style={tilt(-1.5)}>{about.venues}</p>
    </Page>
  )
}

function Now() {
  return (
    <Page id="now" title="Now" className="lg:grid lg:grid-cols-[4fr_7fr_1fr] lg:items-start">
      <ul data-reveal className="paper torn mt-8 space-y-4 px-6 pt-7 lg:mt-0 lg:px-10" style={tilt(1.2)}>
        {now.map((t) => (
          <li key={t} className="hand flex gap-4 text-[1.9rem]! text-fg! lg:text-[2.3rem]!">
            <Ink box="0 0 30 30" d="M4 5L26 3L27 26L3 27L5 3" className="mt-0.5 h-7 w-7 flex-none text-blue" />{t}
          </li>
        ))}
      </ul>
    </Page>
  )
}

function Experience() {
  return (
    <Page id="experience" title="Experience">
      <div className="mt-9 grid items-start gap-12 lg:grid-cols-[6fr_5fr] lg:gap-16">
        {experiences.map((e, i) => (
          <div key={e.company} data-reveal={i ? undefined : ""} className={i ? "lg:mt-16" : "paper taped px-6 pb-8 pt-9 lg:px-9"} style={tilt(i ? 0.6 : -1)}>
            <h3 className="text-2xl font-semibold leading-tight">{e.company}</h3>
            <p className="hand mt-2">{e.role}, {e.date}</p>
            <ul className="mt-3 space-y-3">{e.points.map((t) => <li key={t}>{rich(t)}</li>)}</ul>
          </div>
        ))}
      </div>
      <h3 className="title mt-16 text-[3.25rem]!">Tools I use</h3>
      <dl className="mt-6 grid gap-x-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-y-4 lg:ml-24">
        {skills.map(([k, v]) => (
          <div key={k} className="mb-4 sm:contents">
            <dt className="hand">{k}</dt>
            <dd className="text-lg">{v}</dd>
          </div>
        ))}
      </dl>
    </Page>
  )
}

function Education() {
  return (
    <Page id="education" title="Education">
      <div className="mt-9 grid items-start gap-10 lg:ml-24 lg:grid-cols-[5fr_5fr_1fr] lg:gap-16">
        {education.map((e, i) => (
          <div key={e.degree} data-reveal={i ? undefined : ""} className={i ? "lg:mt-10" : "slip taped px-6 pb-7 pt-8 lg:px-8"} style={tilt(i ? -0.8 : 1.2)}>
            <h3 className="text-2xl font-semibold leading-tight">{e.degree}</h3>
            <p className="mt-1">{e.school}</p>
            <p className="hand mt-2">{e.date}</p>
            <p className="mt-2">{rich(`\`${e.gpa} GPA\`. ${e.note}.`)}</p>
          </div>
        ))}
      </div>
    </Page>
  )
}

function Contact() {
  return (
    <Page id="contact" title="Contact" className="pb-28">
      <div data-reveal className="paper taped mt-9 max-w-3xl px-6 pb-6 pt-9 lg:ml-40 lg:px-10" style={tilt(-1.2)}>
        <p className="text-lg">I&apos;m looking for 2027 new grad roles and I&apos;m open to relocating.</p>
        <a href={`mailto:${Bio.email}`} className={`${LINK} mt-2 text-xl sm:text-3xl`}>{Bio.email}</a>
        <div className="mt-2 flex flex-wrap gap-x-6">
          {[["Resume", Bio.resume], ["GitHub", Bio.github], ["LinkedIn", Bio.linkedin]].map(([label, href]) => <a key={label} href={href} {...external} className={LINK}>{label}</a>)}
        </div>
      </div>
    </Page>
  )
}

/* -------------------------------------------------------------------- page */
export default function Portfolio() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-fg focus:px-4 focus:py-3 focus:text-ink">Skip to work</a>
      <Wobble />
      <TopBar />
      <Reveal />
      <main className="overflow-x-clip text-[1.0625rem] leading-relaxed">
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
