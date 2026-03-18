'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Brain,
  Lightbulb,
  Target,
  Cog,
  BarChart3,
  Shield,
  ArrowRight,
} from 'lucide-react'

const features = [
  {
    title: 'AI Consulting',
    description: 'Expert guidance on AI strategy, implementation roadmaps, and digital transformation for enterprises.',
    icon: Brain,
    accent: '#f97316',
    tag: 'Strategy',
  },
  {
    title: 'Custom AI Solutions',
    description: 'Bespoke AI models designed for your unique business challenges and objectives.',
    icon: Lightbulb,
    accent: '#f59e0b',
    tag: 'Development',
  },
  {
    title: 'ML Implementation',
    description: 'End-to-end machine learning pipeline development, training, and deployment.',
    icon: Target,
    accent: '#f43f5e',
    tag: 'Engineering',
  },
  {
    title: 'Process Automation',
    description: 'Intelligent automation that streamlines workflows and eliminates bottlenecks.',
    icon: Cog,
    accent: '#a855f7',
    tag: 'Automation',
  },
  {
    title: 'Predictive Analytics',
    description: 'Data-driven insights and forecasting for informed business decisions.',
    icon: BarChart3,
    accent: '#06b6d4',
    tag: 'Analytics',
  },
  {
    title: 'AI Security',
    description: 'Robust security measures for AI systems, data protection, and compliance.',
    icon: Shield,
    accent: '#10b981',
    tag: 'Security',
  },
]

const BentoFeatures = () => {
  return (
    <section className="relative py-28 bg-[#050507] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-orange-500/[0.04] to-transparent rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-medium text-orange-400 uppercase tracking-widest mb-3 block">Services</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1]">
              What we{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">offer</span>
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 6" fill="none">
                  <path d="M0 3 Q50 0 100 3 Q150 6 200 3" stroke="url(#offerLine)" strokeWidth="2" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="offerLine" x1="0%" x2="100%">
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#f43f5e" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm font-medium text-slate-300 hover:border-orange-500/30 hover:text-white transition-all"
            >
              View all services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Services Grid — 3 columns, alternating row heights */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="group relative"
              >
                <Link href="/services" className="block h-full">
                  <div className="relative h-full rounded-2xl bg-[#0b0b10] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-400 overflow-hidden">

                    {/* Top accent line — appears on hover */}
                    <div
                      className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                      style={{ background: `linear-gradient(90deg, transparent, ${feature.accent}, transparent)` }}
                    />

                    <div className="p-6 sm:p-7">
                      {/* Tag + Arrow row */}
                      <div className="flex items-center justify-between mb-6">
                        <span
                          className="text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-md"
                          style={{ color: feature.accent, backgroundColor: feature.accent + '12' }}
                        >
                          {feature.tag}
                        </span>
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                          style={{ backgroundColor: feature.accent + '15' }}
                        >
                          <ArrowRight className="w-4 h-4" style={{ color: feature.accent }} />
                        </div>
                      </div>

                      {/* Icon */}
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                        style={{ backgroundColor: feature.accent + '12' }}
                      >
                        <Icon className="w-6 h-6" style={{ color: feature.accent }} />
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-white/90 transition-colors">
                        {feature.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {feature.description}
                      </p>

                      {/* Bottom line */}
                      <div className="mt-6 pt-4 border-t border-white/[0.04]">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: feature.accent }}
                          />
                          <span className="text-[11px] text-slate-500 font-medium group-hover:text-slate-400 transition-colors">Learn more</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default BentoFeatures
