'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Target, Heart, Lightbulb, Shield, ArrowRight, Sparkles } from 'lucide-react'

const TeamMessage = () => {
  const values = [
    { icon: Target, title: 'Mission-Driven', desc: 'Building AI that creates real impact' },
    { icon: Lightbulb, title: 'Innovation', desc: 'Pushing boundaries every day' },
    { icon: Heart, title: 'Ethics First', desc: 'Responsible AI development' },
    { icon: Shield, title: 'Trust', desc: 'Transparent & reliable solutions' },
  ]

  return (
    <section className="relative py-32 bg-white overflow-hidden">
      {/* Premium Industrial Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:20px_20px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-10 shadow-sm">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">Our Purpose</span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-slate-900 mb-10 leading-none tracking-tight">
            Making AI <span className="text-blue-600 italic">Accessible</span>
            <br />
            <span className="text-slate-400">for Everyone</span>
          </h2>

          <p className="text-xl md:text-2xl text-slate-500 max-w-4xl mx-auto leading-relaxed font-serif italic">
            We are a collective of passionate innovators dedicated to building artificial intelligence solutions that are
            <span className="text-slate-900"> impactful, ethical, and transformative</span> for global enterprises and local communities alike.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group h-full p-8 bg-slate-50/80 border border-slate-200 hover:border-blue-600 hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.1)] transition-all duration-500"
              >
                <div className="w-12 h-12 bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 font-serif uppercase tracking-tight">{value.title}</h3>
                <p className="text-slate-500 font-serif italic text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Join CTA: White Architectural Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="relative bg-slate-50/80 border border-slate-200 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] p-12 md:p-20 text-center overflow-hidden"
        >
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6 tracking-tight">
              Want to Join Our Team?
            </h3>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 font-serif italic">
              We are constantly seeking brilliant minds who share our passion for AI-driven transformation. Let&apos;s build the future together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/contact"
                className="group flex items-center gap-3 px-10 py-5 bg-blue-600 text-white font-serif text-lg hover:bg-slate-900 transition-all duration-500 shadow-xl shadow-blue-500/20"
              >
                <span>Initiate Application</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link
                href="/collaboration"
                className="px-10 py-5 border border-slate-200 text-slate-600 font-serif text-lg hover:bg-slate-50 hover:text-slate-900 transition-all duration-300"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TeamMessage
