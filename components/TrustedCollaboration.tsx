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
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Premium Background Architecture (Same as Main Page) */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
        <div className="absolute inset-0 bg-white/90 backdrop-blur-[2px]" />
        
        <div className="absolute top-[15%] left-[5%] w-[500px] h-[500px] bg-gradient-to-br from-blue-500/5 to-cyan-500/2 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6 shadow-sm">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-bold text-blue-600 uppercase tracking-wider">Partner With Us</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-slate-900 mb-5 tracking-tight leading-[1.1]">
            Let&apos;s Build the
            <span className="block bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Future Together
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 font-medium">
            Whether you have an AI idea, a business challenge, or a product vision — we&apos;re the team to make it real.
          </p>

          <Link
            href="#collaborate-form"
            className="group inline-flex items-center gap-3 px-10 py-4 rounded-none font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-xl shadow-blue-500/20 hover:-translate-y-1 uppercase text-sm tracking-widest"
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
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-3 tracking-tight">How It Works</h2>
            <p className="text-slate-500 font-medium italic">Simple, transparent, and collaborative</p>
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

                <div className="relative p-8 rounded-none bg-slate-50 border border-slate-100 hover:border-blue-600/30 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-blue-500/5 group">
                  <div className="text-5xl font-serif text-slate-100 group-hover:text-blue-100 transition-colors mb-4 leading-none">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-serif text-slate-900 mb-2 leading-tight">{item.title}</h3>
                  <p className="text-sm text-slate-500 font-medium">{item.desc}</p>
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
          <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-3 tracking-tight">Why Partner With Us</h2>
          <p className="text-slate-500 font-medium italic">We&apos;re committed to making every collaboration successful</p>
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
                <div className="relative h-full rounded-none overflow-hidden bg-white border border-slate-100 hover:border-blue-600/20 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 group">
                  {/* Classical Accent */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative p-8">
                    <div className="flex items-start gap-4 mb-3">
                      <div
                        className="w-12 h-12 rounded-none flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 bg-slate-50 border border-slate-100"
                      >
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-serif text-slate-900 tracking-tight leading-tight">{benefit.title}</h3>
                        <p className="text-sm text-slate-500 mt-2 font-medium">{benefit.description}</p>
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
            <h2 className="text-3xl md:text-4xl font-serif text-slate-900 mb-3 tracking-tight">Ways to Collaborate</h2>
            <p className="text-slate-500 font-medium italic">Choose the partnership model that fits your needs</p>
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
                className="p-8 rounded-none bg-slate-50 border border-slate-100 hover:border-blue-600/20 transition-all duration-300 shadow-sm"
              >
                <h3 className="text-xl font-serif text-slate-900 mb-3">{item.title}</h3>
                <p className="text-sm text-slate-500 mb-6 font-medium">{item.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-none bg-blue-50 border border-blue-100 text-blue-600">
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
