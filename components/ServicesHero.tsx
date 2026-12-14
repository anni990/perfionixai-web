'use client'

import { motion } from 'framer-motion'

const ServicesHero = () => {
  return (
    <section className="relative bg-white pt-32 pb-16 overflow-hidden border-b border-slate-100">
      {/* Background Architecture (Very subtle) */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl">
          {/* Top Badge with Line */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-12 h-px bg-slate-900" />
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-[0.4em]">Our Capabilities</span>
          </motion.div>

          {/* Main Headline - Single Line Compact Serif */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-serif text-slate-950 tracking-tight leading-tight mb-8"
          >
            Enterprise-Grade <span className="italic text-indigo-600">Intelligence</span>
          </motion.h1>

          {/* Narrative Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-slate-500 font-medium leading-relaxed tracking-tight mb-12 max-w-3xl"
          >
            Deploying sophisticated AI consulting, machine learning, generative AI, and business automation frameworks from Nagpur, Maharashtra across India — engineered for real-world impact.
          </motion.p>

          {/* Status Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center gap-10"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]" />
              <span className="text-xs font-medium text-slate-500 font-serif italic">9 Specialized Verticals</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-indigo-600 shadow-[0_0_8px_rgba(79,70,229,0.3)]" />
              <span className="text-xs font-medium text-slate-500 font-serif italic">Enterprise Ready</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Tactical Element */}
      <div className="absolute bottom-0 right-0 w-1/4 h-px bg-gradient-to-l from-slate-100 to-transparent" />
    </section>
  )
}

export default ServicesHero
