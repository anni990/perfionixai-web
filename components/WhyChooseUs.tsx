'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  CheckCircle2,
  Rocket,
  Target,
  Users,
  Award,
  HeartHandshake,
  Lightbulb,
  ShieldCheck
} from 'lucide-react'

const reasons = [
  {
    icon: Rocket,
    title: 'Fast Implementation',
    description: 'Rapid deployment with minimal disruption to your existing workflows.',
    gradient: 'from-orange-500 to-rose-500'
  },
  {
    icon: Target,
    title: 'Results-Driven',
    description: 'Measurable outcomes with clear KPIs and ROI tracking.',
    gradient: 'from-amber-500 to-orange-600'
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Industry veterans with deep expertise in AI and machine learning.',
    gradient: 'from-rose-500 to-pink-500'
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security',
    description: 'Bank-grade security and compliance for your sensitive data.',
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    icon: HeartHandshake,
    title: 'Dedicated Support',
    description: '24/7 technical support and ongoing maintenance services.',
    gradient: 'from-orange-400 to-rose-400'
  },
  {
    icon: Lightbulb,
    title: 'Custom Solutions',
    description: 'Tailored AI solutions designed for your specific business needs.',
    gradient: 'from-rose-500 to-orange-500'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const }
  }
}

const WhyChooseUs = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 bg-[#0a0a0f] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1117] to-[#0a0a0f]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-500/[0.02] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-white/[0.03] border border-white/[0.08] rounded-full">
              <Award className="w-4 h-4 text-orange-400" />
              <span className="text-sm text-slate-400">Why Choose Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Partnering for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">
                Success
              </span>
            </h2>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              We combine cutting-edge technology with deep industry expertise to deliver AI solutions
              that drive real business value. Our commitment to excellence ensures your success.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.02] rounded-lg border border-white/[0.06]">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-sm text-slate-400">ISO Certified</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.02] rounded-lg border border-white/[0.06]">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-sm text-slate-400">GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.02] rounded-lg border border-white/[0.06]">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-sm text-slate-400">SOC 2 Ready</span>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Features Grid */}
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {reasons.map((reason, index) => {
              const Icon = reason.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="group p-5 bg-white/[0.02] border border-white/[0.06] rounded-xl hover:border-orange-500/20 hover:bg-white/[0.03] transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${reason.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
