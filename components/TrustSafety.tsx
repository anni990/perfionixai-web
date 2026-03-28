'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, Eye, Heart, CheckCircle2, ArrowUpRight } from 'lucide-react'

const principles = [
  {
    icon: Shield,
    title: 'Responsible AI',
    description: 'We build AI systems with safety, fairness, and ethics baked in from day one — not as an afterthought.',
    points: ['Bias detection & mitigation', 'Ethical AI frameworks', 'Safety-first architecture'],
    accent: '#f97316',
    accentBg: 'from-orange-500/20 to-orange-500/5',
  },
  {
    icon: Lock,
    title: 'Data Privacy',
    description: 'Your data stays yours. We follow strict security practices to keep every bit of information protected.',
    points: ['End-to-end encryption', 'Secure data pipelines', 'Privacy by design'],
    accent: '#f97316',
    accentBg: 'from-orange-500/20 to-orange-500/5',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'No black boxes. Every AI decision we build is explainable, documented, and auditable.',
    points: ['Explainable AI models', 'Clear documentation', 'Open communication'],
    accent: '#f97316',
    accentBg: 'from-orange-500/20 to-orange-500/5',
  },
  {
    icon: Heart,
    title: 'Human-Centered',
    description: 'AI should empower people, not replace them. We design technology that amplifies human potential.',
    points: ['User-first design', 'Accessibility focused', 'Augmenting human skills'],
    accent: '#f97316',
    accentBg: 'from-orange-500/20 to-orange-500/5',
  },
]

const badges = ['Enterprise Ready', 'GDPR Aware', 'Secure by Design', 'MSME Registered']

const TrustSafety = () => {
  return (
    <section className="relative py-28 bg-[#050507] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-orange-500/[0.03] to-purple-500/[0.03] rounded-full blur-[120px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-500/[0.02] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 border border-orange-500/20 rounded-full">
            <Shield className="w-3.5 h-3.5 text-orange-400" />
            <span className="text-xs font-medium text-orange-400 uppercase tracking-wider">Trust & Safety</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-5">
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
          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Our approach to AI prioritizes safety, transparency, and genuine value — so you can innovate with confidence.
          </p>
        </motion.div>

        {/* Cards — interactive hover cards */}
        <div className="grid md:grid-cols-2 gap-5 mb-16">
          {principles.map((principle, index) => {
            const Icon = principle.icon
            return (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative"
              >
                <div className="relative h-full rounded-2xl overflow-hidden bg-[#0b0b10] border border-white/[0.06] hover:border-white/[0.15] transition-all duration-500">
                  {/* Top gradient bar */}
                  <div
                    className="h-[3px] w-full opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{ background: `linear-gradient(90deg, ${principle.accent}, transparent)` }}
                  />

                  {/* Hover background glow */}
                  <div
                    className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ backgroundColor: principle.accent + '10' }}
                  />

                  <div className="relative p-7">
                    {/* Icon + Title row */}
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                        style={{ backgroundColor: principle.accent + '15', border: `1px solid ${principle.accent}25` }}
                      >
                        <Icon className="w-7 h-7" style={{ color: principle.accent }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl font-bold text-white tracking-tight">
                            {principle.title}
                          </h3>
                          <ArrowUpRight
                            className="w-5 h-5 text-slate-600 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                          />
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed mt-1.5">
                          {principle.description}
                        </p>
                      </div>
                    </div>

                    {/* Key points */}
                    <div className="flex flex-wrap gap-2 mt-5">
                      {principle.points.map((point) => (
                        <span
                          key={point}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors duration-300 text-white"
                          style={{
                            borderColor: principle.accent + '20',
                            backgroundColor: principle.accent + '08',
                          }}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom badges */}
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
