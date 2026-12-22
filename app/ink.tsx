import type { CSSProperties } from "react"

// one hand-drawn stroke; the #wobble filter in portfolio.tsx roughens it
export function Ink({ box, d, stretch, className = "", style }: { box: string; d: string; stretch?: boolean; className?: string; style?: CSSProperties }) {
  return <svg aria-hidden viewBox={box} preserveAspectRatio={stretch ? "none" : undefined} className={`ink ${className}`} style={style}><path d={d} /></svg>
}

export const CIRCLE = "M22 9Q100-3 180 10Q206 26 170 41Q90 54 18 40Q-10 24 34 6Q70 0 120 3" // viewBox 0 0 200 50, stretched
