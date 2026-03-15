'use client'

import { motion } from 'framer-motion'
import { Lightbulb, Shield, TrendingUp, Users, Sparkles, Heart, Zap, Star, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const CoreValues = () => {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Pushing boundaries with cutting-edge AI solutions that redefine what&apos;s possible.',
      gradient: 'from-orange-500 to-amber-500',
      bgGlow: 'bg-orange-500/20',
      borderHover: 'hover:border-orange-500/40',
      iconBg: 'bg-orange-500/10',
      textColor: 'text-orange-400',
      number: '01',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Building transparent and trustworthy AI systems that prioritize ethical practices.',
      gradient: 'from-blue-500 to-cyan-500',
      bgGlow: 'bg-blue-500/20',
      borderHover: 'hover:border-blue-500/40',
      iconBg: 'bg-blue-500/10',
      textColor: 'text-blue-400',
      number: '02',
    },
    {
      icon: TrendingUp,
      title: 'Impact',
      description: 'Delivering measurable results that create real value for businesses and communities.',
      gradient: 'from-emerald-500 to-green-500',
      bgGlow: 'bg-emerald-500/20',
      borderHover: 'hover:border-emerald-500/40',
      iconBg: 'bg-emerald-500/10',
      textColor: 'text-emerald-400',
      number: '03',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working together with clients and partners to achieve shared success and growth.',
      gradient: 'from-purple-500 to-pink-500',
      bgGlow: 'bg-purple-500/20',
      borderHover: 'hover:border-purple-500/40',
      iconBg: 'bg-purple-500/10',
      textColor: 'text-purple-400',
      number: '04',
    },
  ]

  return (
    <section className="relative py-24 bg-[#050507] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-orange-500/10 to-transparent rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 mb-6">
            <Heart className="w-4 h-4 text-rose-400" />
            <span className="text-sm font-medium text-rose-300">Our Foundation</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Core <span className="bg-gradient-to-r from-orange-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">Values</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </motion.div>

        {/* Values Grid - Unique Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`relative h-full bg-gradient-to-br from-[#0d0d12] to-[#0a0a0f] rounded-[28px] border border-white/5 ${value.borderHover} transition-all duration-500 overflow-hidden`}
                >
                  {/* Hover Glow */}
                  <div className={`absolute -inset-px ${value.bgGlow} rounded-[28px] blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />

                  {/* Number Badge */}
                  <div className="absolute top-6 right-6">
                    <span className={`text-6xl font-bold bg-gradient-to-br ${value.gradient} bg-clip-text text-transparent opacity-10 group-hover:opacity-20 transition-opacity`}>
                      {value.number}
                    </span>
                  </div>

                  <div className="relative p-8 md:p-10">
                    {/* Icon Container */}
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                      className="relative mb-6"
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} rounded-2xl blur-lg opacity-30`} />
                      <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </motion.div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-white transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed text-lg" dangerouslySetInnerHTML={{ __html: value.description }} />

                    {/* Animated Line */}
                    <div className="mt-6 pt-6 border-t border-white/5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Star className={`w-4 h-4 ${value.textColor}`} />
                          <span className={`text-sm font-medium ${value.textColor}`}>Core Value #{value.number}</span>
                        </div>
                        <motion.div
                          className={`w-8 h-8 rounded-full ${value.iconBg} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity`}
                          whileHover={{ scale: 1.1 }}
                        >
                          <ArrowRight className={`w-4 h-4 ${value.textColor}`} />
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Gradient Line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${value.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                </motion.div>
              </motion.div>
            )
          })}
        </div>

        {/* Excellence Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500/30 via-purple-500/30 to-pink-500/30 rounded-[32px] blur-xl" />
          <div className="relative bg-gradient-to-r from-[#0d0d12] via-[#111118] to-[#0d0d12] rounded-[28px] border border-white/5 overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-orange-500/10 to-transparent rounded-full blur-[80px]" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-[80px]" />

            <div className="relative p-8 md:p-12">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                {/* Content */}
                <div className="text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-4">
                    <Sparkles className="w-4 h-4 text-orange-400" />
                    <span className="text-sm font-medium text-orange-300">Our Commitment</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
                    Driven by <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">Excellence</span>
                  </h3>
                  <p className="text-lg text-slate-400 max-w-xl">
                    These values drive our commitment to excellence in every project. We believe in creating AI that truly makes a difference.
                  </p>
                </div>

                {/* CTA */}
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/collaboration"
                    className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 transition-all duration-300 shadow-lg shadow-orange-500/25 hover:-translate-y-1"
                  >
                    <Zap className="w-5 h-5" />
                    Partner With Us
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white border border-white/10 hover:bg-white/5 transition-all duration-300"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>

              {/* Stats Row */}
              <div className="mt-10 pt-10 border-t border-white/5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { label: 'Core Values', value: '4' },
                    { label: 'Client Focus', value: '100%' },
                    { label: 'Ethics First', value: 'Always' },
                    { label: 'Innovation', value: 'Daily' },
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-slate-500">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CoreValues
