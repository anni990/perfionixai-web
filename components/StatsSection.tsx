'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Rocket, BrainCircuit, Package, Users, Code2, Cpu, Globe, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'

const stats = [
  { value: '6+', label: 'AI Products Built', sub: 'End-to-end from scratch' },
  { value: '50+', label: 'Businesses Served', sub: 'Across industries' },
  { value: '5', label: 'Core Team Members', sub: 'Engineers & researchers' },
  { value: '99%', label: 'Client Satisfaction', sub: 'Based on feedback' },
]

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

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-100 rounded-2xl overflow-hidden border border-slate-100 shadow-sm mb-20"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white px-8 py-10 text-center"
            >
              <div className="text-4xl font-bold text-slate-900 mb-1 tracking-tight">{stat.value}</div>
              <div className="text-sm font-semibold text-slate-700 mb-0.5">{stat.label}</div>
              <div className="text-xs text-slate-400">{stat.sub}</div>
            </motion.div>
          ))}
        </motion.div>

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
