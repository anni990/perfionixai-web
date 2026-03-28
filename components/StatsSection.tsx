'use client'

import { motion } from 'framer-motion'
import { Rocket, BrainCircuit, Package, Users, Code2, Cpu, Globe, ShieldCheck } from 'lucide-react'

const highlights = [
  {
    icon: Package,
    title: '6 AI Products',
    description: 'Built & launched from scratch',
    gradient: 'from-orange-400 to-rose-400',
  },
  {
    icon: BrainCircuit,
    title: 'Generative AI',
    description: 'LLMs, RAG, Agents & more',
    gradient: 'from-purple-400 to-violet-400',
  },
  {
    icon: Users,
    title: '5 Core Members',
    description: 'Engineers, researchers & strategists',
    gradient: 'from-cyan-400 to-blue-400',
  },
  {
    icon: Code2,
    title: 'Full-Stack AI',
    description: 'End-to-end development capability',
    gradient: 'from-amber-400 to-orange-400',
  },
  {
    icon: ShieldCheck,
    title: 'Govt. Registered',
    description: 'MSME & GeM empanelled',
    gradient: 'from-emerald-400 to-green-400',
  },
  {
    icon: Cpu,
    title: 'ML & Deep Learning',
    description: 'Computer Vision, NLP & Predictive AI',
    gradient: 'from-rose-400 to-pink-400',
  },
  {
    icon: Globe,
    title: 'Industry Ready',
    description: 'Healthcare, Finance, EdTech & more',
    gradient: 'from-sky-400 to-cyan-400',
  },
  {
    icon: Rocket,
    title: 'Built to Scale',
    description: 'Cloud-native & production-grade',
    gradient: 'from-yellow-400 to-orange-400',
  },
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
            <Rocket className="w-4 h-4 text-orange-400" />
            <span className="text-sm text-slate-400">What We Bring</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">
              Perfionix AI
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A young, hungry team shipping real AI products — not just promises
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {highlights.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="group"
              >
                <div className="relative text-center p-6 bg-white/[0.02] border border-white/[0.06] rounded-2xl hover:border-orange-500/20 hover:bg-white/[0.03] transition-all duration-300 h-full">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} bg-opacity-10 mb-4`}
                    style={{ background: `linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))` }}
                  >
                    <Icon className={`w-6 h-6 bg-gradient-to-r ${item.gradient} bg-clip-text`} style={{ color: 'rgb(251, 146, 60)' }} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.description}</p>
                </div>
              </motion.div>
            )
          })}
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
