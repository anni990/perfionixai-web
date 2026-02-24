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
  ArrowUpRight,
  Sparkles
} from 'lucide-react'

const features = [
  {
    id: 1,
    title: 'AI Consulting',
    description: 'Expert guidance on AI strategy, implementation roadmaps, and digital transformation.',
    icon: Brain,
    size: 'large',
    color: 'from-orange-500 to-rose-500',
    stats: '10+ Projects'
  },
  {
    id: 2,
    title: 'Custom AI Solutions',
    description: 'Bespoke AI models designed for your unique challenges.',
    icon: Lightbulb,
    size: 'normal',
    color: 'from-amber-500 to-orange-600'
  },
  {
    id: 3,
    title: 'ML Implementation',
    description: 'End-to-end machine learning pipeline development.',
    icon: Target,
    size: 'normal',
    color: 'from-rose-500 to-pink-500'
  },
  {
    id: 4,
    title: 'Process Automation',
    description: 'Intelligent automation that streamlines workflows.',
    icon: Cog,
    size: 'normal',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 5,
    title: 'Predictive Analytics',
    description: 'Data-driven insights for informed decisions.',
    icon: BarChart3,
    size: 'normal',
    color: 'from-orange-400 to-rose-400'
  },
  {
    id: 6,
    title: 'AI Security',
    description: 'Robust security measures for AI systems and data protection.',
    icon: Shield,
    size: 'normal',
    color: 'from-rose-500 to-orange-500'
  }
]

const BentoFeatures = () => {
  return (
    <section className="relative py-24 bg-[#0d1117] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-white/[0.03] border border-white/[0.08] rounded-full">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-sm text-slate-400">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What we <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">offer</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Comprehensive AI solutions designed to transform your business operations.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const isLarge = feature.size === 'large'
            const isWide = feature.size === 'wide'

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${isLarge ? 'md:col-span-2 md:row-span-2' : ''} ${isWide ? 'md:col-span-2' : ''}`}
              >
                <Link href="/services" className="block h-full group">
                  <div className={`h-full p-6 ${isLarge ? 'p-8' : ''} bg-white/[0.02] border border-white/[0.06] rounded-2xl hover:border-orange-500/20 hover:bg-white/[0.03] transition-all`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`${isLarge ? 'w-14 h-14' : 'w-12 h-12'} rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                        <Icon className={`${isLarge ? 'w-7 h-7' : 'w-6 h-6'} text-white`} />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-slate-600 group-hover:text-orange-400 transition-colors" />
                    </div>

                    <h3 className={`${isLarge ? 'text-2xl' : 'text-lg'} font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors`}>
                      {feature.title}
                    </h3>
                    <p className={`text-slate-400 ${isLarge ? 'text-base' : 'text-sm'} leading-relaxed`}>
                      {feature.description}
                    </p>

                    {isLarge && feature.stats && (
                      <div className="mt-6 pt-6 border-t border-white/[0.06]">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">
                            {feature.stats}
                          </span>
                          <span className="text-sm text-slate-500">Delivered Successfully</span>
                        </div>
                      </div>
                    )}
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
