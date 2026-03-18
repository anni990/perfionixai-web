'use client'

import { motion } from 'framer-motion'
import { Target, Heart, Lightbulb, Shield, ArrowRight, Sparkles } from 'lucide-react'

const TeamMessage = () => {
  const values = [
    { icon: Target, title: 'Mission-Driven', desc: 'Building AI that creates real impact', color: 'orange' },
    { icon: Lightbulb, title: 'Innovation', desc: 'Pushing boundaries every day', color: 'purple' },
    { icon: Heart, title: 'Ethics First', desc: 'Responsible AI development', color: 'rose' },
    { icon: Shield, title: 'Trust', desc: 'Transparent & reliable solutions', color: 'cyan' },
  ]

  const colorMap: Record<string, string> = {
    orange: 'from-orange-500/20 to-orange-500/5 text-orange-400 border-orange-500/20',
    purple: 'from-purple-500/20 to-purple-500/5 text-purple-400 border-purple-500/20',
    rose: 'from-rose-500/20 to-rose-500/5 text-rose-400 border-rose-500/20',
    cyan: 'from-cyan-500/20 to-cyan-500/5 text-cyan-400 border-cyan-500/20',
  }

  return (
    <section className="relative py-24 bg-[#0a0a0f] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-purple-500/5 via-transparent to-transparent rounded-full" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-slate-300">Our Purpose</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            Making AI{' '}
            <span className="bg-gradient-to-r from-orange-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">
              Accessible
            </span>
            <br />
            <span className="text-slate-400">for Everyone</span>
          </h2>

          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            We&apos;re a team of passionate innovators dedicated to building AI solutions that are
            <span className="text-white font-medium"> impactful, ethical, and transformative</span> for businesses
            and communities alike.
          </p>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
        >
          {values.map((value, index) => {
            const Icon = value.icon
            const colors = colorMap[value.color]
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className={`relative h-full p-6 rounded-2xl bg-gradient-to-b ${colors} border backdrop-blur-sm hover:scale-105 transition-all duration-300`}>
                  <Icon className="w-8 h-8 mb-4" />
                  <h3 className="text-white font-semibold mb-1">{value.title}</h3>
                  <p className="text-sm text-slate-500">{value.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Join CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="relative bg-gradient-to-r from-[#111118] via-[#14141f] to-[#111118] rounded-3xl border border-white/5 overflow-hidden">
            {/* Glow Effects */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />

            <div className="relative p-8 md:p-12 text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Want to Join Our Team?
              </h3>
              <p className="text-slate-400 max-w-xl mx-auto mb-8">
                We&apos;re always looking for talented individuals who share our passion for AI innovation. Let&apos;s build the future together.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] transition-all duration-300"
                >
                  Get in Touch
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="/collaboration"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/5 transition-all duration-300"
                >
                  Partner With Us
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TeamMessage
