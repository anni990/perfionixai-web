'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Brain, Lightbulb, Target, Cog, BarChart3, Shield, CheckCircle, Zap, Globe, Lock, Cpu } from 'lucide-react'

// Cards with gradient visuals at top — ElevenLabs style
const featureCards = [
  {
    title: 'AI Consulting',
    subtitle: 'Strategy & roadmap for enterprise transformation',
    gradient: 'radial-gradient(ellipse at 30% 40%, #c084fc 0%, #818cf8 40%, #38bdf8 80%, #1e293b 100%)',
    points: ['AI maturity assessment', 'Implementation roadmaps', 'ROI-focused planning', 'Team upskilling'],
    link: '/services',
    cta: 'Learn more',
  },
  {
    title: 'Custom AI Solutions',
    subtitle: 'Bespoke models for your unique challenges',
    gradient: 'radial-gradient(ellipse at 70% 30%, #f97316 0%, #ec4899 45%, #8b5cf6 80%, #1e293b 100%)',
    points: ['Domain-specific LLMs', 'RAG pipelines', 'Fine-tuned models', 'Agentic workflows'],
    link: '/services',
    cta: 'Learn more',
  },
  {
    title: 'ML Implementation',
    subtitle: 'End-to-end pipelines from data to deployment',
    gradient: 'radial-gradient(ellipse at 50% 60%, #0ea5e9 0%, #6366f1 50%, #14b8a6 85%, #0f172a 100%)',
    points: ['Data pipeline design', 'Model training & eval', 'Cloud deployment', 'MLOps & monitoring'],
    link: '/services',
    cta: 'Learn more',
  },
  {
    title: 'Process Automation',
    subtitle: 'Intelligent workflows that run themselves',
    gradient: 'radial-gradient(ellipse at 20% 70%, #34d399 0%, #06b6d4 50%, #3b82f6 80%, #1e293b 100%)',
    points: ['Workflow digitization', 'RPA + AI integration', 'Document automation', 'Real-time triggers'],
    link: '/services',
    cta: 'Learn more',
  },
]

// Bento section features (ElevenLabs center-visual style)
const bentoLeft = [
  {
    icon: BarChart3,
    title: 'Predictive Analytics',
    description: 'Data-driven forecasting that tells you what\'s going to happen before it does — across sales, inventory, churn, and more.',
  },
  {
    icon: Globe,
    title: 'Industry Coverage',
    description: 'Deployments across healthcare, fintech, EdTech, logistics, and manufacturing with deep domain expertise baked in.',
  },
]

const bentoRight = [
  {
    icon: Shield,
    title: 'AI Security',
    description: 'Robust model safety, data encryption, audit trails, and compliance frameworks — security built in from day one.',
  },
  {
    icon: Cpu,
    title: 'Low Latency Inference',
    description: 'Responses generated and delivered in real time, even during high-concurrency traffic — optimized for sub-second turnaround.',
  },
]

// Animated gradient orb for the bento center
const BentoVisual = () => (
  <div className="relative w-full h-full min-h-[360px] flex items-center justify-center select-none">
    {/* Grid background */}
    <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.07)_1px,transparent_1px)] bg-[size:32px_32px] rounded-2xl" />
    
    {/* Bracket corners */}
    {[['top-3 left-3', 'border-t border-l'], ['top-3 right-3', 'border-t border-r'], ['bottom-3 left-3', 'border-b border-l'], ['bottom-3 right-3', 'border-b border-r']].map(([pos, border], i) => (
      <div key={i} className={`absolute ${pos} w-5 h-5 ${border} border-slate-400/40`} />
    ))}

    {/* Glowing orb */}
    <motion.div
      animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className="relative w-52 h-52 rounded-full"
      style={{
        background: 'conic-gradient(from 180deg at 50% 50%, #6366f1, #8b5cf6, #ec4899, #f97316, #38bdf8, #6366f1)',
        filter: 'blur(2px)',
      }}
    />
    <motion.div
      animate={{ scale: [1.05, 1, 1.05] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute w-44 h-44 rounded-full"
      style={{
        background: 'conic-gradient(from 0deg at 50% 50%, #38bdf8, #6366f1, #ec4899, #f97316, #34d399, #38bdf8)',
        clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
      }}
    />

    {/* Floating labels */}
    {[
      { label: 'AI Agents', pos: 'top-8 left-8', delay: 0 },
      { label: 'RAG Systems', pos: 'top-8 right-8', delay: 0.3 },
      { label: 'LLMs', pos: 'bottom-12 left-10', delay: 0.6 },
      { label: 'MLOps', pos: 'bottom-12 right-10', delay: 0.9 },
    ].map(({ label, pos, delay }) => (
      <motion.div
        key={label}
        className={`absolute ${pos} flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full shadow-sm`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5 }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
        <span className="text-xs font-semibold text-slate-700">{label}</span>
      </motion.div>
    ))}
  </div>
)

const BentoFeatures = () => {
  return (
    <section className="relative bg-white overflow-hidden">

      {/* ─── PART 1: Gradient Cards (ElevenLabs models style) ─── */}
      <div className="relative py-24 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <span className="text-xs font-semibold text-indigo-500 uppercase tracking-[0.18em] block mb-3">Services</span>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight max-w-lg">
                Built on the most powerful AI capabilities
              </h2>
              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap"
              >
                View all services
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* 4-column gradient cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {featureCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <Link href={card.link} className="group block h-full">
                  <div className="h-full rounded-2xl border border-slate-200 bg-white hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                    
                    {/* Gradient visual top */}
                    <div
                      className="relative h-[160px] overflow-hidden flex-shrink-0"
                      style={{ background: card.gradient }}
                    >
                      {/* Noise texture overlay */}
                      <div className="absolute inset-0 opacity-[0.15]" style={{
                        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'1\'/%3E%3C/svg%3E")',
                        backgroundSize: '180px 180px',
                      }} />
                      {/* Title overlay */}
                      <div className="absolute inset-0 p-5 flex flex-col justify-end bg-gradient-to-t from-black/30 to-transparent">
                        <h3 className="text-base font-bold text-white leading-tight">{card.title}</h3>
                        <p className="text-xs text-white/75 mt-0.5 leading-snug">{card.subtitle}</p>
                      </div>
                    </div>

                    {/* Feature list */}
                    <div className="p-5 flex-1 flex flex-col">
                      <ul className="space-y-2.5 flex-1">
                        {card.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-sm text-slate-500 border-b border-dashed border-slate-100 pb-2.5 last:border-0 last:pb-0">
                            <CheckCircle className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                            {point}
                          </li>
                        ))}
                      </ul>
                      <button className="mt-5 w-full py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all group-hover:border-indigo-200 group-hover:text-indigo-600">
                        {card.cta}
                      </button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── PART 2: Bento grid — center visual with features on sides ─── */}
      <div className="relative py-24 bg-slate-50">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.025)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          
          {/* Label */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-[0.18em]">Advanced Capabilities</span>
          </motion.div>

          <div className="grid lg:grid-cols-[1fr_380px_1fr] gap-0 border border-slate-200 rounded-2xl overflow-hidden bg-white">

            {/* Left features */}
            <div className="divide-y divide-slate-100">
              {bentoLeft.map((feature, i) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="w-4 h-4 text-indigo-500" />
                      <h3 className="text-sm font-bold text-slate-900">{feature.title}</h3>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>

            {/* Center visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="border-x border-slate-200 p-6 bg-slate-50"
            >
              <BentoVisual />
            </motion.div>

            {/* Right features */}
            <div className="divide-y divide-slate-100">
              {bentoRight.map((feature, i) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="w-4 h-4 text-indigo-500" />
                      <h3 className="text-sm font-bold text-slate-900">{feature.title}</h3>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex justify-center mt-10 gap-4"
          >
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-700 transition-colors shadow-sm"
            >
              <Zap className="w-4 h-4" />
              Explore all services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-700 text-sm font-semibold border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all"
            >
              Book a demo
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default BentoFeatures
