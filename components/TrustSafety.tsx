'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Lock, Eye, Heart, CheckCircle2, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'

const principles = [
  {
    id: 0,
    icon: Shield,
    title: 'Responsible AI',
    tag: 'Ethics',
    description: 'AI systems built with safety, fairness, and ethics from day one — not as an afterthought.',
    points: ['Bias detection & mitigation', 'Ethical AI frameworks', 'Safety-first architecture'],
    gradient: 'from-violet-500 to-indigo-600',
    accent: '#8b5cf6',
    shadow: 'rgba(99,102,241,0.2)',
  },
  {
    id: 1,
    icon: Lock,
    title: 'Data Privacy',
    tag: 'Security',
    description: 'Your data stays yours. Strict security practices keep every bit of information protected.',
    points: ['End-to-end encryption', 'Secure data pipelines', 'Privacy by design'],
    gradient: 'from-blue-500 to-indigo-600',
    accent: '#3b82f6',
    shadow: 'rgba(59,130,246,0.2)',
  },
  {
    id: 2,
    icon: Eye,
    title: 'Transparency',
    tag: 'Explainability',
    description: 'No black boxes. Every AI decision we build is explainable, documented, and auditable.',
    points: ['Explainable AI models', 'Clear documentation', 'Open communication'],
    gradient: 'from-emerald-500 to-teal-600',
    accent: '#10b981',
    shadow: 'rgba(16,185,129,0.2)',
  },
  {
    id: 3,
    icon: Heart,
    title: 'Human-Centered',
    tag: 'Design',
    description: 'AI should empower people, not replace them. We amplify human potential at every step.',
    points: ['User-first design', 'Accessibility focused', 'Augmenting human skills'],
    gradient: 'from-rose-500 to-pink-600',
    accent: '#f43f5e',
    shadow: 'rgba(244,63,94,0.2)',
  },
]

const badges = ['Enterprise Ready', 'GDPR Aware', 'Secure by Design', 'MSME Registered']

const TrustSafety = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % principles.length)
    }, 3000)
    return () => clearInterval(id)
  }, [paused])

  const p = principles[activeIndex]
  const Icon = p.icon

  return (
    <section className="relative py-28 bg-white overflow-hidden">
      
      {/* Subtle background dividers */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 w-full flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center mb-14 w-full">
          <span className="text-xs font-semibold text-indigo-500 uppercase tracking-[0.18em] block mb-3">Trust & Safety</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            AI built with integrity at every layer
          </h2>
          <p className="text-sm text-slate-500 mt-3 max-w-xl mx-auto leading-relaxed">
            Our commitment to ethical performance, guaranteed data compliance, and human support.
          </p>
        </div>

        {/* ── SPLIT LAYOUT: Big Card Left, List Right ── */}
        <div 
          className="w-full max-w-5xl flex flex-col lg:flex-row gap-8 xl:gap-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          
          {/* LEFT: Big Card Detail */}
          <div className="flex-1 h-[460px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="h-full"
              >
                <div 
                  className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden h-full flex flex-col"
                  style={{ boxShadow: `0 30px 60px -15px ${p.shadow}` }}
                >
                  <div className={`h-40 bg-gradient-to-r ${p.gradient} p-8 relative flex-shrink-0`}>
                    <div className="absolute inset-0 opacity-[0.12]" style={{
                      backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
                      backgroundSize: '140px 140px',
                    }} />
                    <div className="flex items-start justify-between relative z-10">
                      <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-md">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <span className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-xs font-bold text-white uppercase tracking-widest">
                        <Sparkles className="w-3.5 h-3.5" /> {p.tag}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8 flex-1 flex flex-col bg-white">
                    <h3 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">{p.title}</h3>
                    <p className="text-lg text-slate-600 leading-relaxed mb-8">{p.description}</p>
                    
                    <div className="mt-auto flex flex-col gap-3">
                      {p.points.map((point) => (
                        <div key={point} className="flex items-center gap-3 text-sm text-slate-700 font-semibold px-5 py-3.5 bg-slate-50 rounded-lg border border-slate-100 transition-colors hover:bg-slate-100/70">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                          {point}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: List of all cards */}
          <div className="w-full lg:w-[380px] flex flex-col justify-between gap-3">
            {principles.map((principle, idx) => {
              const isActive = idx === activeIndex;
              const CardIcon = principle.icon;
              return (
                <button
                  key={principle.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left p-5 rounded-xl border transition-all duration-300 relative overflow-hidden flex-1 flex items-center ${ 
                    isActive 
                      ? 'bg-white border-transparent shadow-xl ring-1 ring-slate-200 scale-[1.02] z-10' 
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                  }`}
                >
                  {isActive && (
                    <div className={`absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b ${principle.gradient}`} />
                  )}
                  <div className="flex items-center gap-4 ml-2">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors shadow-sm ${ 
                      isActive ? `bg-gradient-to-br ${principle.gradient} text-white` : 'bg-slate-50 text-slate-400 border border-slate-200' 
                    }`}>
                      <CardIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`font-bold text-[1.05rem] mb-0.5 tracking-tight ${isActive ? 'text-slate-900' : 'text-slate-600'}`}>
                        {principle.title}
                      </h4>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                        {principle.tag}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

        </div>

        {/* Badges footer */}
        <div className="flex flex-wrap justify-center gap-4 mt-16">
          {badges.map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-2.5 px-6 py-3 bg-white border border-slate-200/80 rounded-2xl text-[15px] font-bold text-slate-600 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300 cursor-default"
            >
              <CheckCircle2 className="w-5 h-5 text-indigo-500" strokeWidth={2.5} />
              {badge}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default TrustSafety
