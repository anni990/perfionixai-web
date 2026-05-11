'use client'

import { motion } from 'framer-motion'
import { Sparkles, Users, Award, Briefcase } from 'lucide-react'

const TeamHero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-white pt-20 overflow-hidden">
      {/* Premium Industrial Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        {/* Technical Coordinate Markers */}
        <div className="absolute top-10 left-10 text-[10px] text-slate-300 font-mono rotate-90 origin-left tracking-widest uppercase opacity-30">
          PERSONNEL // STRATEGIC_CORE // TEAM
        </div>
        <div className="absolute bottom-10 right-10 text-[10px] text-slate-300 font-mono tracking-widest uppercase opacity-30">
          VERIFIED // HUMAN_INTELLIGENCE
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-12 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">The Human Intelligence</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-slate-900 mb-8 tracking-tighter leading-none"
        >
          Meet the <span className="text-blue-600 italic">Visionaries</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto mb-20 font-serif italic leading-relaxed"
        >
          A dedicated collective of architects, researchers, and engineers committed to the ethical advancement of industrial intelligence.
        </motion.p>

        {/* Strategic Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto border-t border-slate-200 pt-16"
        >
          {[
            { value: '05', label: 'Core Strategists', icon: Users },
            { value: '10+', label: 'Vertical Solutions', icon: Briefcase },
            { value: '02+', label: 'Years R&D', icon: Award },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="flex flex-col items-center group">
                <div className="w-10 h-10 bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-5xl font-serif text-slate-900 mb-1">{stat.value}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            )
          })}
        </motion.div>
      </div>

    </section>
  )
}

export default TeamHero
