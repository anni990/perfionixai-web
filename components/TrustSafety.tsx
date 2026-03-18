'use client'

import { motion, useInView } from 'framer-motion'
import { Shield, Lock, Eye, Heart, CheckCircle2 } from 'lucide-react'
import { useRef } from 'react'

const principles = [
  {
    icon: Shield,
    title: 'Responsible AI',
    description: 'AI systems with safety and ethics at their core.',
    accent: '#f97316',
  },
  {
    icon: Lock,
    title: 'Data Privacy',
    description: 'Enterprise-grade security with full compliance.',
    accent: '#a855f7',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'Explainable AI with clear documentation.',
    accent: '#06b6d4',
  },
  {
    icon: Heart,
    title: 'Human-Centered',
    description: 'Technology in service of people.',
    accent: '#10b981',
  },
]

const badges = ['Enterprise Ready', 'GDPR Compliant', 'ISO Standards', 'SOC 2']

const TrustSafety = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section ref={sectionRef} className="relative py-28 bg-[#050507] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-orange-500/[0.03] to-purple-500/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header — left aligned, bold */}
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-5 border border-orange-500/20 rounded-full">
              <Shield className="w-3.5 h-3.5 text-orange-400" />
              <span className="text-xs font-medium text-orange-400 uppercase tracking-wider">Trust & Safety</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-4">
              Built on{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">Trust</span>
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 6" fill="none">
                  <path d="M0 3 Q50 0 100 3 Q150 6 200 3" stroke="url(#trustLine)" strokeWidth="2" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="trustLine" x1="0%" x2="100%">
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#f43f5e" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-lg text-slate-400 leading-relaxed lg:pt-8"
          >
            Our interconnected approach to AI prioritizes safety, transparency, and genuine value — so you can innovate with confidence.
          </motion.p>
        </div>

        {/* Cards — staggered masonry-style layout */}
        <div className="grid md:grid-cols-2 gap-5 mb-16">
          {principles.map((principle, index) => {
            const Icon = principle.icon
            const isEven = index % 2 === 0
            return (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.5 }}
                className={`group relative ${isEven ? 'md:mt-0' : 'md:mt-8'}`}
              >
                <div className="relative h-full rounded-2xl overflow-hidden bg-[#0b0b10] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500">
                  {/* Left accent bar */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: principle.accent }}
                  />

                  <div className="p-7 pl-8">
                    {/* Top row — icon + number */}
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: principle.accent + '15' }}
                      >
                        <Icon className="w-6 h-6" style={{ color: principle.accent }} />
                      </div>
                      <span
                        className="text-5xl font-black opacity-[0.06] group-hover:opacity-[0.12] transition-opacity select-none"
                        style={{ color: principle.accent }}
                      >
                        0{index + 1}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                      {principle.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-slate-400 leading-relaxed mb-5">
                      {principle.description}
                    </p>

                    {/* Status indicator */}
                    <div className="flex items-center gap-2">
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: principle.accent }}
                      />
                      <span className="text-[11px] text-slate-500 uppercase tracking-wider font-medium">Active</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom badges strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {badges.map((badge, index) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.08 }}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.02] border border-white/[0.06] rounded-xl hover:border-emerald-500/20 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-slate-300">{badge}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default TrustSafety
