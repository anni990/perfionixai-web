'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { TrendingUp } from 'lucide-react'

interface StatProps {
  value: number
  suffix: string
  label: string
  description: string
  duration?: number
  gradient: string
}

const AnimatedStat = ({ value, suffix, label, description, duration = 2, gradient }: StatProps) => {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(easeOutQuart * value))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    requestAnimationFrame(animate)
  }, [isInView, value, duration])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <div className="relative text-center p-6 bg-white/[0.02] border border-white/[0.06] rounded-2xl hover:border-orange-500/20 hover:bg-white/[0.03] transition-all duration-300">
        <div className="mb-4">
          <span className="text-5xl md:text-6xl font-bold text-white">
            {count}
          </span>
          <span className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent ml-1`}>
            {suffix}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">{label}</h3>
        <p className="text-slate-400 text-sm max-w-[200px] mx-auto">{description}</p>
      </div>
    </motion.div>
  )
}

const stats: StatProps[] = [
  {
    value: 10,
    suffix: '+',
    label: 'Projects Completed',
    description: 'Successfully delivered AI solutions',
    gradient: 'from-orange-400 to-rose-400'
  },
  {
    value: 98,
    suffix: '%',
    label: 'Client Satisfaction',
    description: 'Exceptional service quality rating',
    gradient: 'from-amber-400 to-orange-400'
  },
  {
    value: 5,
    suffix: '+',
    label: 'Industry Sectors',
    description: 'Diverse domains served',
    gradient: 'from-rose-400 to-pink-400'
  },
  {
    value: 24,
    suffix: '/7',
    label: 'Support Available',
    description: 'Round-the-clock assistance',
    gradient: 'from-yellow-400 to-orange-400'
  }
]

const StatsSection = () => {
  return (
    <section className="relative py-24 bg-[#0a0a0f] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1117] to-[#0a0a0f]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/[0.02] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-white/[0.03] border border-white/[0.08] rounded-full">
            <TrendingUp className="w-4 h-4 text-orange-400" />
            <span className="text-sm text-slate-400">Our Impact</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Trusted by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">
              Businesses
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Our track record speaks for itself. Join the growing list of organizations transforming with AI.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <AnimatedStat key={index} {...stat} duration={2 + index * 0.2} />
          ))}
        </div>

        {/* Bottom Accent */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 h-px bg-gradient-to-r from-transparent via-orange-400/30 to-transparent"
        />
      </div>
    </section>
  )
}

export default StatsSection
