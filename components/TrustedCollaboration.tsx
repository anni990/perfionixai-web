'use client'

import { motion } from 'framer-motion'
import { Shield, Zap, HeartHandshake, Users, Award, Lightbulb, ArrowDown, Sparkles, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

const steps = [
  { step: '01', title: 'Share Your Vision', desc: 'Tell us about your idea, challenge, or opportunity.' },
  { step: '02', title: 'We Strategize', desc: 'Our team designs a tailored AI approach for you.' },
  { step: '03', title: 'Build Together', desc: 'Collaborative development with full transparency.' },
  { step: '04', title: 'Launch & Scale', desc: 'Deploy, iterate, and grow with ongoing support.' },
]

const benefits = [
  {
    icon: Shield,
    title: 'NDA Protected',
    description: 'Your ideas stay confidential with enterprise-grade agreements',
    accent: '#f97316',
  },
  {
    icon: Zap,
    title: 'Rapid Prototyping',
    description: 'From concept to working prototype in weeks, not months',
    accent: '#f43f5e',
  },
  {
    icon: HeartHandshake,
    title: 'Dedicated Team',
    description: 'A solution architect assigned exclusively to your project',
    accent: '#a855f7',
  },
  {
    icon: Users,
    title: 'Co-Creation',
    description: 'Your team stays involved at every milestone',
    accent: '#06b6d4',
  },
  {
    icon: Award,
    title: 'Quality First',
    description: 'Rigorous testing and benchmarks on all deliverables',
    accent: '#10b981',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Led',
    description: 'Cutting-edge AI tech applied to real business problems',
    accent: '#eab308',
  },
]

const TrustedCollaboration = () => {
  return (
    <section className="relative min-h-screen bg-[#050507] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:70px_70px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
        <div className="absolute top-[15%] left-[5%] w-[500px] h-[500px] bg-gradient-to-br from-orange-500/10 to-rose-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[600px] h-[600px] bg-gradient-to-br from-purple-500/10 to-cyan-500/5 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-medium text-orange-300">Partner With Us</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-5 tracking-tight leading-[1.1]">
            Let&apos;s Build the
            <span className="block bg-gradient-to-r from-orange-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">
              Future Together
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Whether you have an AI idea, a business challenge, or a product vision — we&apos;re the team to make it real.
          </p>

          <Link
            href="#collaborate-form"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 transition-all duration-300 shadow-lg shadow-orange-500/25 hover:-translate-y-1"
          >
            Start a Collaboration
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </Link>
        </motion.div>

        {/* How It Works — Timeline */}
        <div className="mt-28 mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">How It Works</h2>
            <p className="text-slate-400">Simple, transparent, and collaborative</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-orange-500/30 to-transparent" />
                )}

                <div className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-orange-500/30 transition-all duration-300">
                  <div className="text-4xl font-black bg-gradient-to-br from-orange-500/20 to-rose-500/10 bg-clip-text text-transparent mb-3">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why Partner With Us — Bento Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Why Partner With Us</h2>
          <p className="text-slate-400">We&apos;re committed to making every collaboration successful</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group relative"
              >
                <div className="relative h-full rounded-2xl overflow-hidden bg-[#0b0b10] border border-white/[0.06] hover:border-white/[0.15] transition-all duration-500">
                  {/* Top gradient bar */}
                  <div
                    className="h-[3px] w-full opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{ background: `linear-gradient(90deg, ${benefit.accent}, transparent)` }}
                  />

                  {/* Hover glow */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ backgroundColor: benefit.accent + '10' }}
                  />

                  <div className="relative p-6">
                    <div className="flex items-start gap-4 mb-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                        style={{ backgroundColor: benefit.accent + '15', border: `1px solid ${benefit.accent}25` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: benefit.accent }} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white tracking-tight">{benefit.title}</h3>
                        <p className="text-sm text-slate-400 mt-1">{benefit.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Collaboration Types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Ways to Collaborate</h2>
            <p className="text-slate-400">Choose the partnership model that fits your needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: 'AI Consulting', desc: 'Get expert guidance on AI strategy, feasibility, and implementation roadmap.', tags: ['Strategy', 'Roadmap', 'Feasibility'] },
              { title: 'Product Development', desc: 'Co-build AI-powered products from ideation to production deployment.', tags: ['MVP', 'Full Product', 'Scale'] },
              { title: 'Tech Integration', desc: 'Integrate AI capabilities into your existing systems and workflows.', tags: ['APIs', 'Automation', 'ML Pipelines'] },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-7 rounded-[24px] bg-gradient-to-br from-slate-900/90 to-slate-800/50 border border-white/5 hover:border-orange-500/20 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-slate-400 mb-5">{item.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-300">
                      <CheckCircle2 className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TrustedCollaboration
