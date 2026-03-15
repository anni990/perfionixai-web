'use client'

import { motion } from 'framer-motion'
import {
  Cpu,
  Sprout,
  Heart,
  Zap,
  Utensils,
  CreditCard,
  ArrowRight
} from 'lucide-react'

const KeyHighlights = () => {
  const highlights = [
    {
      icon: Cpu,
      title: 'AI Consulting & Product Development',
      description: 'Transform your business with cutting-edge AI solutions',
      color: 'primary'
    },
    {
      icon: Sprout,
      title: 'Smart AgriTech Systems',
      description: 'Revolutionize agriculture with intelligent automation',
      color: 'emerald'
    },
    {
      icon: Heart,
      title: 'Next-Gen HealthTech Solutions',
      description: 'Enhance healthcare delivery with AI precision',
      color: 'rose'
    },
    {
      icon: Zap,
      title: 'AI in Renewable Energy',
      description: 'Optimize energy systems for sustainable future',
      color: 'amber'
    },
    {
      icon: Utensils,
      title: 'AI for Food Quality & Safety',
      description: 'Ensure food safety with intelligent monitoring',
      color: 'orange'
    },
    {
      icon: CreditCard,
      title: 'Banking & FinTech Intelligence',
      description: 'Secure financial operations with AI analytics',
      color: 'violet'
    }
  ]

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; icon: string; border: string }> = {
      primary: { bg: 'bg-primary-600/10', icon: 'text-primary-400', border: 'group-hover:border-primary-500/30' },
      emerald: { bg: 'bg-emerald-600/10', icon: 'text-emerald-400', border: 'group-hover:border-emerald-500/30' },
      rose: { bg: 'bg-rose-600/10', icon: 'text-rose-400', border: 'group-hover:border-rose-500/30' },
      amber: { bg: 'bg-amber-600/10', icon: 'text-amber-400', border: 'group-hover:border-amber-500/30' },
      orange: { bg: 'bg-orange-600/10', icon: 'text-orange-400', border: 'group-hover:border-orange-500/30' },
      violet: { bg: 'bg-violet-600/10', icon: 'text-violet-400', border: 'group-hover:border-violet-500/30' }
    }
    return colors[color] || colors.primary
  }

  return (
    <section className="relative py-24 bg-dark-900 overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800/50 to-dark-900" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-primary-600/10 border border-primary-500/20">
            <span className="text-sm font-medium text-primary-400">Our Expertise</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-space">
            Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">Highlights</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            Discover our comprehensive AI solutions across multiple industries,
            powered by cutting-edge technology and innovation
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon
            const colorClasses = getColorClasses(highlight.color)
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                {/* Card */}
                <div className={`relative bg-slate-800/50 rounded-2xl p-8 h-full border border-slate-700/50 ${colorClasses.border} hover:bg-slate-800/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20`}>
                  {/* Icon Container */}
                  <div className={`w-14 h-14 ${colorClasses.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={colorClasses.icon} size={28} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-white mb-3 font-space">
                    {highlight.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 mb-6 leading-relaxed">
                    {highlight.description}
                  </p>

                  {/* Learn More Link */}
                  <div className="flex items-center text-primary-400 font-medium group-hover:text-primary-300 transition-colors">
                    <span className="mr-2">Learn More</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default KeyHighlights
