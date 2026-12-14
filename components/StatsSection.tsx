'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import {
  Rocket,
  BrainCircuit,
  Package,
  Users,
  Code2,
  Cpu,
  Globe,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Building2,
  Briefcase,
  UserRound,
} from 'lucide-react'
import { useState, useEffect, useCallback, useRef, type ReactNode } from 'react'

interface CountUpValueProps {
  target: number
  suffix?: string
}

/** Animates a numeric KPI from 0 to target on scroll entry while respecting reduced motion. */
const CountUpValue = ({ target, suffix = '' }: CountUpValueProps) => {
  const ref = useRef<HTMLSpanElement | null>(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const prefersReducedMotion = useReducedMotion()
  const [displayValue, setDisplayValue] = useState(target)

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(target)
      return
    }
    if (!isInView) return

    let frameId = 0
    const duration = 900
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(Math.round(eased * target))
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    setDisplayValue(0)
    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, target, prefersReducedMotion])

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  )
}

interface KpiCardProps {
  index: number
  children: ReactNode
}

/** Shared horizontal KPI card shell with light styling, soft shadow, and accessible hover motion. */
const KpiCard = ({ index, children }: KpiCardProps) => {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.4, delay: index * 0.08 }}
      className={`relative flex flex-col justify-between min-h-[220px] h-full rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:shadow-md overflow-hidden ${
        prefersReducedMotion ? '' : 'hover:-translate-y-1'
      }`}
    >
      {children}
    </motion.div>
  )
}

/** Reusable SVG atom accent for the AI Products Built KPI card. */
const AtomIllustration = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className="w-12 h-12 text-[#059669]"
  >
    <ellipse cx="32" cy="32" rx="24" ry="9.5" stroke="currentColor" strokeWidth="1.75" strokeOpacity="0.45" />
    <ellipse
      cx="32"
      cy="32"
      rx="24"
      ry="9.5"
      transform="rotate(60 32 32)"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeOpacity="0.6"
    />
    <ellipse
      cx="32"
      cy="32"
      rx="24"
      ry="9.5"
      transform="rotate(120 32 32)"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeOpacity="0.8"
    />
    <circle cx="32" cy="32" r="4" fill="currentColor" />
  </svg>
)

/** Animated emerald satisfaction curve with gradient fill under the path. */
const SatisfactionCurve = () => {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="mt-5 w-full h-14">
      <svg viewBox="0 0 220 56" fill="none" aria-hidden="true" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="satisfactionGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M4 46 C 34 44, 58 34, 86 32 C 114 30, 134 18, 166 15 C 188 13, 204 8, 216 6 L 216 54 L 4 54 Z"
          fill="url(#satisfactionGradient)"
        />
        <motion.path
          d="M4 46 C 34 44, 58 34, 86 32 C 114 30, 134 18, 166 15 C 188 13, 204 8, 216 6"
          stroke="#059669"
          strokeWidth="2.25"
          strokeLinecap="round"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 1.1, ease: 'easeOut' }}
        />
        <circle cx="216" cy="6" r="3.5" fill="#059669" />
      </svg>
    </div>
  )
}

const highlights = [
  { icon: Package, title: '6 AI Products', description: 'Built & launched from scratch', color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100' },
  { icon: BrainCircuit, title: 'Generative AI', description: 'LLMs, RAG, Agents & more', color: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-100' },
  { icon: Users, title: '5 Core Members', description: 'Engineers, researchers & strategists', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  { icon: Code2, title: 'Full-Stack AI', description: 'End-to-end development capability', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
  { icon: ShieldCheck, title: 'Govt. Registered', description: 'MSME & GeM empanelled', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
  { icon: Cpu, title: 'ML & Deep Learning', description: 'Computer Vision, NLP & Predictive AI', color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' },
  { icon: Globe, title: 'Industry Ready', description: 'Healthcare, Finance, EdTech & more', color: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-100' },
  { icon: Rocket, title: 'Built to Scale', description: 'Cloud-native & production-grade', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-100' },
]

const AUTO_INTERVAL = 3000

const StatsSection = () => {
  const [centerIndex, setCenterIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = useCallback(() => {
    setCenterIndex((prev) => (prev + 1) % highlights.length)
  }, [])

  const prev = useCallback(() => {
    setCenterIndex((prev) => (prev - 1 + highlights.length) % highlights.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const id = setInterval(next, AUTO_INTERVAL)
    return () => clearInterval(id)
  }, [paused, next])

  return (
    <section className="relative py-28 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">

        {/* Centered Pill Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold uppercase tracking-[0.16em] text-[#059669]">
            WHY PERFIONIX AI
          </span>
        </motion.div>

        {/* Horizontal KPI Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {/* Card 1 — Client Satisfaction */}
          <KpiCard index={0}>
            <div>
              <div className="text-4xl font-bold text-[#0F172A] tracking-tight leading-none">
                <CountUpValue target={99} suffix="%" />
              </div>
              <div className="text-sm font-semibold text-[#0F172A] mt-3">Client Satisfaction</div>
              <div className="text-xs text-slate-500 mt-1">Based on feedback</div>
            </div>
            <SatisfactionCurve />
          </KpiCard>

          {/* Card 2 — Businesses Served */}
          <KpiCard index={1}>
            <div>
              <div className="text-4xl font-bold text-[#0F172A] tracking-tight leading-none">
                <CountUpValue target={3} suffix="+" />
              </div>
              <div className="text-sm font-semibold text-[#0F172A] mt-3">Businesses Served</div>
              <div className="text-xs text-slate-500 mt-1">Across industries</div>
            </div>
            <div className="mt-5 rounded-xl bg-slate-50 border border-slate-100 px-3 py-2.5 flex items-center justify-around">
              {[Building2, Briefcase, Globe].map((BusinessIcon, idx) => (
                <div
                  key={idx}
                  className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-[#059669]"
                >
                  <BusinessIcon className="w-4 h-4" />
                </div>
              ))}
            </div>
          </KpiCard>

          {/* Card 3 — AI Products Built */}
          <KpiCard index={2}>
            <div className="absolute top-4 right-4 pointer-events-none">
              <AtomIllustration />
            </div>
            <div className="pr-14">
              <div className="text-4xl font-bold text-[#0F172A] tracking-tight leading-none">
                <CountUpValue target={6} suffix="+" />
              </div>
              <div className="text-sm font-semibold text-[#0F172A] mt-3">AI Products Built</div>
              <div className="text-xs text-slate-500 mt-1">End-to-end from scratch</div>
            </div>
          </KpiCard>

          {/* Card 4 — Core Team Members */}
          <KpiCard index={3}>
            <div>
              <div className="text-4xl font-bold text-[#0F172A] tracking-tight leading-none">
                <CountUpValue target={6} />
              </div>
              <div className="text-sm font-semibold text-[#0F172A] mt-3">Core Team Members</div>
              <div className="text-xs text-slate-500 mt-1">Engineers &amp; researchers</div>
            </div>
            <div className="mt-5">
              <div className="flex -space-x-2">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-7 h-7 rounded-full border-2 border-white bg-emerald-50/70 ring-1 ring-emerald-200 flex items-center justify-center text-[#059669]"
                  >
                    <UserRound className="w-3.5 h-3.5" />
                  </div>
                ))}
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-medium text-[#059669] mt-2.5">
                Boutique Specialist Team
              </span>
            </div>
          </KpiCard>
        </div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 uppercase tracking-[0.15em] mb-4">
            <span className="w-4 h-px bg-indigo-400" />
            Why Perfionix AI
            <span className="w-4 h-px bg-indigo-400" />
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            A young, hungry team shipping{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              real AI
            </span>
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">Not just promises — actual products in production, trusted by businesses across India.</p>
        </motion.div>

        {/* ── COVERFLOW CAROUSEL ── */}
        <div 
          className="relative h-[320px] flex items-center justify-center select-none"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Controls */}
          <button 
            onClick={prev}
            className="absolute left-2 lg:left-10 z-30 w-10 h-10 rounded-full bg-white border border-slate-200 shadow flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-100 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Cards Track */}
          <div className="relative w-full max-w-4xl h-full flex items-center justify-center overflow-hidden">
            {highlights.map((item, index) => {
              const Icon = item.icon
              
              // Calculate offset relative to active center
              let offset = index - centerIndex
              // Wrap offsets so they stay close to the center
              if (offset < -Math.floor(highlights.length / 2)) {
                offset += highlights.length
              } else if (offset > Math.floor(highlights.length / 2)) {
                offset -= highlights.length
              }

              // Visual properties based on position
              const isCenter = offset === 0
              const isVisible = Math.abs(offset) <= 2
              
              // Define positioning/scale values
              const xPos = offset * 220 // distance between cards
              const scale = isCenter ? 1.15 : 1 - Math.abs(offset) * 0.12
              const opacity = isCenter ? 1 : 1 - Math.abs(offset) * 0.35
              const zIndex = 20 - Math.abs(offset)

              if (!isVisible) return null

              return (
                <motion.div
                  key={item.title}
                  animate={{
                    x: xPos,
                    scale: scale,
                    opacity: opacity,
                    zIndex: zIndex,
                  }}
                  transition={{ type: 'spring', stiffness: 220, damping: 25 }}
                  className="absolute w-[200px] flex-shrink-0"
                >
                  <div 
                    className={`p-6 rounded-2xl bg-white border ${item.border} ${isCenter ? 'shadow-xl' : 'shadow-sm'} transition-shadow duration-300 text-center`}
                  >
                    <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mx-auto mb-4`}>
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <h3 className="text-base font-bold text-slate-800 mb-1.5">{item.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <button 
            onClick={next}
            className="absolute right-2 lg:right-10 z-30 w-10 h-10 rounded-full bg-white border border-slate-200 shadow flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-100 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Indicator dots */}
        <div className="flex items-center justify-center gap-1.5 mt-4">
          {highlights.map((_, i) => (
            <button
              key={i}
              onClick={() => setCenterIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === centerIndex ? 'w-5 bg-indigo-600' : 'w-1.5 bg-slate-300'}`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default StatsSection
