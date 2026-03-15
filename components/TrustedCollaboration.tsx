'use client'

import { motion } from 'framer-motion'
import { Shield, Zap, HeartHandshake, Clock, Users, Award, ArrowRight } from 'lucide-react'

const TrustedCollaboration = () => {
  const benefits = [
    {
      icon: Shield,
      title: 'NDA Protected',
      description: 'Your ideas are safe with enterprise-grade confidentiality agreements'
    },
    {
      icon: Zap,
      title: 'Fast Turnaround',
      description: 'From concept to prototype in weeks, not months'
    },
    {
      icon: HeartHandshake,
      title: 'Dedicated Team',
      description: 'A dedicated solution architect assigned to your project'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock assistance throughout the partnership'
    },
    {
      icon: Users,
      title: 'Co-Creation',
      description: 'Collaborative approach with your team at every step'
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'Rigorous testing and quality benchmarks for all deliverables'
    }
  ]

  const stats = [
    { value: '50+', label: 'Partnerships' },
    { value: '98%', label: 'Success Rate' },
    { value: '10+', label: 'Industries' },
    { value: '24h', label: 'Avg Response' },
  ]

  return (
    <section className="relative py-20 bg-[#0a0a0f] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why Partner With Us
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            We&apos;re committed to making every collaboration successful
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 bg-[#111118] rounded-2xl border border-white/5 hover:border-purple-500/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-sm text-slate-500">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-orange-500/10 rounded-2xl border border-white/5 p-8 mb-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-[#111118] rounded-2xl border border-white/5 p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Start Your AI Journey?
            </h3>
            <p className="text-slate-400 max-w-xl mx-auto mb-8">
              Join our growing network of successful partnerships. Let&apos;s build something amazing together.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-300"
              >
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/5 transition-all duration-300"
              >
                Explore Services
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TrustedCollaboration
