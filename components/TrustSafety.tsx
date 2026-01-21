'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, Eye, Heart, CheckCircle2, Link2 } from 'lucide-react'

const principles = [
  {
    icon: Shield,
    title: 'Responsible AI',
    description: 'AI systems with safety and ethics at their core.',
    color: 'from-orange-500 to-rose-500',
    shadowColor: 'shadow-orange-500/20',
    borderColor: 'border-orange-500/30',
    bgGlow: 'bg-orange-500/10',
    number: '01'
  },
  {
    icon: Lock,
    title: 'Data Privacy',
    description: 'Enterprise-grade security with full compliance.',
    color: 'from-purple-500 to-pink-500',
    shadowColor: 'shadow-purple-500/20',
    borderColor: 'border-purple-500/30',
    bgGlow: 'bg-purple-500/10',
    number: '02'
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'Explainable AI with clear documentation.',
    color: 'from-cyan-500 to-blue-500',
    shadowColor: 'shadow-cyan-500/20',
    borderColor: 'border-cyan-500/30',
    bgGlow: 'bg-cyan-500/10',
    number: '03'
  },
  {
    icon: Heart,
    title: 'Human-Centered',
    description: 'Technology in service of people.',
    color: 'from-emerald-500 to-teal-500',
    shadowColor: 'shadow-emerald-500/20',
    borderColor: 'border-emerald-500/30',
    bgGlow: 'bg-emerald-500/10',
    number: '04'
  }
]

const badges = ['Enterprise Ready', 'GDPR Compliant', 'ISO Standards', 'SOC 2']

const TrustSafety = () => {
  return (
    <section className="relative py-24 bg-[#050507] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-orange-500/5 to-purple-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-orange-500/10 border border-orange-500/20 rounded-full">
            <Shield className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-medium text-orange-300">Trust & Safety</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Built on <span className="bg-gradient-to-r from-orange-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">Trust</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Our interconnected approach to AI prioritizes safety, transparency, and genuine value.
          </p>
        </motion.div>

        {/* Chain Connected Cards */}
        <div className="relative mb-16">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2 z-0">
            <div className="relative h-1 mx-20">
              {/* Main line */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="absolute inset-0 bg-gradient-to-r from-orange-500/50 via-purple-500/50 to-emerald-500/50 rounded-full origin-left"
              />
              {/* Animated pulse */}
              <motion.div
                animate={{ x: ['0%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 -translate-y-1/2 w-20 h-1 bg-gradient-to-r from-transparent via-white/60 to-transparent rounded-full"
              />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative group"
              >
                {/* Chain Link Connector - Between cards on desktop */}
                {index < principles.length - 1 && (
                  <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.15 }}
                      className="w-6 h-6 rounded-full bg-[#0a0a0f] border-2 border-white/20 flex items-center justify-center"
                    >
                      <Link2 className="w-3 h-3 text-white/50" />
                    </motion.div>
                  </div>
                )}

                {/* Card */}
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative h-full"
                >
                  <div className={`relative h-full bg-gradient-to-br from-[#0d0d12] to-[#0a0a0f] rounded-[24px] border border-white/5 group-hover:${principle.borderColor} transition-all duration-500 overflow-hidden`}>
                    {/* Top gradient line */}
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${principle.color}`} />

                    {/* Number badge */}
                    <div className="absolute top-4 right-4">
                      <span className={`text-4xl font-bold bg-gradient-to-br ${principle.color} bg-clip-text text-transparent opacity-10 group-hover:opacity-20 transition-opacity`}>
                        {principle.number}
                      </span>
                    </div>

                    <div className="p-6 pt-8">
                      {/* Icon */}
                      <div className="mb-5">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${principle.color} flex items-center justify-center shadow-lg ${principle.shadowColor}`}>
                          <principle.icon className="w-7 h-7 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-white transition-colors">
                        {principle.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {principle.description}
                      </p>

                      {/* Bottom connector dot */}
                      <div className="mt-5 pt-5 border-t border-white/5">
                        <div className="flex items-center gap-2">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className={`w-2 h-2 rounded-full bg-gradient-to-r ${principle.color}`}
                          />
                          <span className="text-xs text-slate-500">Connected Principle</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust Chain Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500/20 via-purple-500/20 to-emerald-500/20 rounded-[24px] blur-xl" />
          <div className="relative bg-gradient-to-r from-[#0d0d12] to-[#0a0a0f] rounded-[20px] border border-white/5 p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Left - Chain Icon */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-1 rounded-xl border border-dashed border-orange-500/30"
                  />
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-purple-500/20 flex items-center justify-center">
                    <Link2 className="w-6 h-6 text-orange-400" />
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-semibold">Trust Chain Verified</h4>
                  <p className="text-sm text-slate-500">All principles interconnected</p>
                </div>
              </div>

              {/* Right - Badges */}
              <div className="flex flex-wrap justify-center gap-3">
                {badges.map((badge, index) => (
                  <motion.div
                    key={badge}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-4 py-2 bg-white/[0.03] border border-white/5 rounded-xl hover:border-emerald-500/30 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm text-slate-300">{badge}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TrustSafety
