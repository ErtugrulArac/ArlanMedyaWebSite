'use client'

import React, { useId, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

export type SketchVariant = 'web' | 'media' | 'ecommerce' | 'seo' | 'marketing' | 'software' | 'process'

type Stroke = { d: string; accent?: boolean; delay?: number }
type Shade = { d: string; delay?: number }
type Drawing = { strokes: Stroke[]; shades: Shade[] }

const drawings: Record<SketchVariant, Drawing> = {
  web: {
    strokes: [
      { d: 'M38 24 C80 21 160 23 202 22 C205 52 204 92 205 120 C160 122 90 121 37 121 C36 92 37 52 38 24 Z' },
      { d: 'M38 38 C90 37 150 39 204 38', delay: 0.25 },
      { d: 'M47 31 a2.2 2.2 0 1 0 0.1 0 M55 31 a2.2 2.2 0 1 0 0.1 0 M63 31 a2.2 2.2 0 1 0 0.1 0', delay: 0.35 },
      { d: 'M50 50 C72 49 96 51 120 50 C121 60 120 70 121 80 C96 81 72 80 50 81 C49 70 50 60 50 50 Z', delay: 0.4 },
      { d: 'M132 54 C150 53 172 55 192 54 M132 64 C148 63 166 65 182 64 M132 74 C146 73 160 75 172 74', delay: 0.55 },
      { d: 'M100 92 C114 91 128 93 140 92 C141 99 140 106 141 112 C128 113 114 112 100 113 C99 106 100 99 100 92 Z', delay: 0.7 },
      { d: 'M148 92 C164 91 180 93 194 92 C195 99 194 106 195 112 C180 113 164 112 148 113 C147 106 148 99 148 92 Z', delay: 0.75 },
      { d: 'M50 93 C61 92 73 94 84 93 C85 97 84 101 85 105 C73 106 61 105 50 106 C49 101 50 97 50 93 Z', accent: true, delay: 0.9 },
      { d: 'M170 100 L170 117 L174.5 112.5 L178.5 120 L181.5 118.5 L177.5 111 L184 111 Z', accent: true, delay: 1.05 },
    ],
    shades: [
      { d: 'M50 50 H121 V81 H50 Z', delay: 0.9 },
      { d: 'M148 92 H195 V113 H148 Z', delay: 1.1 },
    ],
  },
  media: {
    strokes: [
      { d: 'M94 12 C112 11 130 12 148 12 C150 50 149 92 149 130 C130 131 112 130 93 131 C92 92 93 50 94 12 Z' },
      { d: 'M112 19 C118 18 124 19 130 19', delay: 0.25 },
      { d: 'M101 28 C114 27 128 29 141 28 C142 40 141 52 142 64 C128 65 114 64 101 65 C100 52 101 40 101 28 Z', delay: 0.35 },
      { d: 'M101 74 C114 73 126 75 136 74 M101 82 C110 81 120 83 128 82 M101 112 C114 111 128 113 141 112', delay: 0.5 },
      { d: 'M104 98 a5 5 0 1 0 0.1 0', delay: 0.6 },
      { d: 'M30 38 C30 31 35 29 43 29 H72 C79 29 82 33 82 39 C82 46 78 49 72 49 H48 L39 57 L41 49 C34 49 30 46 30 38 Z', delay: 0.7 },
      { d: 'M42 37 C50 36 60 38 70 37', delay: 0.85 },
      { d: 'M164 70 C164 63 169 61 177 61 H204 C211 61 214 65 214 71 C214 78 210 81 204 81 H200 L203 89 L193 81 H177 C169 81 164 78 164 70 Z', delay: 0.8 },
      { d: 'M189 75 C185 70 178 72 180 77 C181 80 189 85 189 85 C189 85 197 80 198 77 C200 72 193 70 189 75 Z', accent: true, delay: 1.0 },
      { d: 'M171 34 C177 30 184 30 189 34 M175 40 C179 37 183 37 186 40', accent: true, delay: 1.1 },
    ],
    shades: [
      { d: 'M101 28 H142 V65 H101 Z', delay: 0.9 },
    ],
  },
  ecommerce: {
    strokes: [
      { d: 'M82 52 C108 51 136 53 160 51 C163 76 165 100 168 124 C136 126 104 125 72 125 C75 100 78 76 82 52 Z' },
      { d: 'M102 52 C101 36 108 28 121 28 C134 28 140 36 139 52', delay: 0.3 },
      { d: 'M96 66 a3 3 0 1 0 0.1 0 M145 66 a3 3 0 1 0 0.1 0', delay: 0.45 },
      { d: 'M28 94 C38 93 50 95 60 94 C61 104 60 114 61 125 C50 126 38 125 28 126 C27 114 28 104 28 94 Z', delay: 0.55 },
      { d: 'M28 94 L39 83 C50 82 60 84 71 83 L60 94 M71 83 C72 93 71 104 71 114 L61 125', delay: 0.65 },
      { d: 'M44 94 L55 83', delay: 0.75 },
      { d: 'M139 40 C152 34 164 40 176 50', accent: true, delay: 0.85 },
      { d: 'M176 40 C186 39 196 41 206 40 L215 52 L206 64 C196 65 186 63 176 64 Z', accent: true, delay: 0.95 },
      { d: 'M183 52 a2.5 2.5 0 1 0 0.1 0', accent: true, delay: 1.05 },
      { d: 'M190 48 C194 47 199 49 203 48 M190 56 C193 55 197 57 200 56', accent: true, delay: 1.1 },
    ],
    shades: [
      { d: 'M142 52 L160 51 L168 124 L148 125 Z', delay: 0.9 },
      { d: 'M61 94 L71 83 L71 114 L61 125 Z', delay: 1.0 },
    ],
  },
  seo: {
    strokes: [
      { d: 'M28 122 C80 121 150 123 212 121' },
      { d: 'M40 104 C47 103 54 105 60 104 V122 M40 104 V122', delay: 0.2 },
      { d: 'M70 92 C77 91 84 93 90 92 V122 M70 92 V122', delay: 0.3 },
      { d: 'M100 76 C107 75 114 77 120 76 V122 M100 76 V122', delay: 0.4 },
      { d: 'M130 60 C137 59 144 61 150 60 V122 M130 60 V122', delay: 0.5 },
      { d: 'M38 90 C62 86 84 72 108 62 C126 54 142 42 160 28', accent: true, delay: 0.7 },
      { d: 'M149 27 L161 27 L158 39', accent: true, delay: 0.95 },
      { d: 'M199 80 C199 92 190 101 178 101 C166 101 157 92 157 80 C157 68 166 59 178 59 C190 59 199 68 199 80 Z', delay: 0.6 },
      { d: 'M193 95 C198 101 204 108 211 115', delay: 0.8 },
      { d: 'M166 74 C168 69 172 66 177 65', delay: 0.9 },
    ],
    shades: [
      { d: 'M100 76 H120 V122 H100 Z', delay: 0.9 },
      { d: 'M130 60 H150 V122 H130 Z', delay: 1.0 },
    ],
  },
  marketing: {
    strokes: [
      { d: 'M62 62 C82 55 102 47 122 38 C124 62 124 88 122 110 C102 102 82 94 62 88 C61 79 61 71 62 62 Z' },
      { d: 'M122 38 C131 56 131 92 122 110', delay: 0.3 },
      { d: 'M40 62 C47 61 54 63 62 62 C63 71 62 80 62 88 C54 89 47 88 40 89 C39 80 40 71 40 62 Z', delay: 0.4 },
      { d: 'M58 89 L64 114 C68 115 72 114 76 114 L71 92', delay: 0.55 },
      { d: 'M140 58 C147 66 147 82 140 90', accent: true, delay: 0.8 },
      { d: 'M154 48 C167 62 167 86 154 100', accent: true, delay: 0.95 },
      { d: 'M168 38 C187 58 187 90 168 110', accent: true, delay: 1.1 },
    ],
    shades: [
      { d: 'M62 75 L122 74 L122 110 L62 88 Z', delay: 0.9 },
      { d: 'M40 62 H62 V89 H40 Z', delay: 1.0 },
    ],
  },
  software: {
    strokes: [
      { d: 'M30 22 C66 21 112 23 150 22 C151 52 150 86 151 118 C112 119 66 118 29 119 C28 86 29 52 30 22 Z' },
      { d: 'M30 34 C70 33 112 35 150 34 M42 34 C41 62 42 92 41 118', delay: 0.25 },
      { d: 'M50 46 C62 45 76 47 88 46', delay: 0.4 },
      { d: 'M58 57 C76 56 98 58 118 57', delay: 0.47 },
      { d: 'M58 68 C72 67 88 69 104 68', delay: 0.54 },
      { d: 'M68 79 C86 78 108 80 132 79', delay: 0.61 },
      { d: 'M58 90 C70 89 84 91 96 90', delay: 0.68 },
      { d: 'M50 101 C58 100 66 102 74 101', delay: 0.75 },
      { d: 'M180 42 L162 70 L180 98', accent: true, delay: 0.85 },
      { d: 'M202 42 L220 70 L202 98', accent: true, delay: 0.95 },
      { d: 'M197 36 L185 104', accent: true, delay: 1.05 },
    ],
    shades: [
      { d: 'M30 22 H150 V34 H30 Z', delay: 0.8 },
      { d: 'M30 34 H42 V119 H30 Z', delay: 0.9 },
    ],
  },
  process: {
    strokes: [
      { d: 'M22 113 C52 115 64 92 92 88 C120 84 118 60 146 57 C172 54 176 38 200 34', accent: true },
      { d: 'M24 113 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0', delay: 0.3 },
      { d: 'M23 78 C19 71 22 60 31 59 C40 59 43 70 39 78 C37 81 37 84 37 87 H25 C25 84 25 81 23 78 Z', delay: 0.4 },
      { d: 'M26 92 C29 91 33 93 36 92 M28 96 C30 95 32 97 34 96', delay: 0.5 },
      { d: 'M31 51 V46 M17 57 L13 54 M45 57 L49 54', accent: true, delay: 0.6 },
      { d: 'M86 88 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0', delay: 0.55 },
      { d: 'M70 30 C84 29 100 31 114 30 C115 42 114 56 115 68 C100 69 84 68 69 69 C68 56 69 42 70 30 Z', delay: 0.65 },
      { d: 'M70 38 C84 37 100 39 114 38', delay: 0.75 },
      { d: 'M76 45 C82 44 88 46 92 45 C93 50 92 55 93 60 C88 61 82 60 76 61 C75 55 76 50 76 45 Z M98 46 C102 45 106 47 109 46 M98 52 C101 51 104 53 107 52 M98 58 C101 57 103 59 105 58', delay: 0.85 },
      { d: 'M140 57 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0', delay: 0.8 },
      { d: 'M138 74 L128 86 L138 98 M156 74 L166 86 L156 98 M150 70 L144 102', delay: 0.95 },
      { d: 'M194 34 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0', accent: true, delay: 1.05 },
      { d: 'M206 32 C206 24 207 16 206 8', delay: 1.1 },
      { d: 'M206 9 C213 7 221 12 230 9 C230 14 229 18 230 22 C221 25 213 20 206 22', accent: true, delay: 1.2 },
    ],
    shades: [
      { d: 'M70 30 H114 V38 H70 Z', delay: 0.9 },
      { d: 'M76 45 H93 V61 H76 Z', delay: 1.0 },
      { d: 'M206 9 C213 7 221 12 230 9 V22 C221 25 213 20 206 22 Z', delay: 1.3 },
    ],
  },
}

export default function ServiceSketch({ variant }: { variant: SketchVariant }) {
  const uid = useId().replace(/:/g, '')
  const reduce = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const inView = useInView(svgRef, { once: true, amount: 0.15 })
  const { strokes, shades } = drawings[variant]

  const drawProps = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
          transition: {
            pathLength: { duration: 0.9, delay, ease: 'easeInOut' as const },
            opacity: { duration: 0.01, delay },
          },
        }

  const fadeProps = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0 },
          animate: { opacity: inView ? 1 : 0 },
          transition: { duration: 0.6, delay },
        }

  return (
    <svg ref={svgRef} viewBox="0 0 240 140" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <filter id={`${uid}-pencil`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <pattern id={`${uid}-hatch`} width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <line x1="0" y1="0" x2="0" y2="4.5" stroke="#4A5568" strokeWidth="0.9" strokeOpacity="0.55" />
        </pattern>
      </defs>

      <g className="pencil-filter" filter={`url(#${uid}-pencil)`} strokeLinecap="round" strokeLinejoin="round">
        {shades.map((shade, i) => (
          <motion.path key={`s${i}`} d={shade.d} fill={`url(#${uid}-hatch)`} stroke="none" {...fadeProps(shade.delay)} />
        ))}

        {strokes.map((stroke, i) => (
          <g key={i} className={stroke.accent ? 'stroke-brand-600' : 'stroke-ink-800'}>
            <motion.path d={stroke.d} strokeWidth={1.5} {...drawProps(stroke.delay)} />
            <motion.path
              d={stroke.d}
              strokeWidth={0.8}
              strokeOpacity={0.35}
              transform="translate(0.9 0.6)"
              {...drawProps((stroke.delay ?? 0) + 0.12)}
            />
          </g>
        ))}
      </g>
    </svg>
  )
}
