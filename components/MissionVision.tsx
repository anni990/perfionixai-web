'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Compass, Zap, Heart, Globe, ArrowRight, Sparkles } from 'lucide-react'

const MissionVision = () => {
  return (
    <section className="relative py-24 bg-[#050507] overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/[0.03] rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/[0.02] rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
            <Compass className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">Purpose & Direction</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            What <span className="bg-gradient-to-r from-orange-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">Drives</span> Us
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Guided by purpose, driven by innovation
          </p>
        </motion.div>

        {/* Mission & Vision - Split Layout */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16 pt-10">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="relative h-full">
              {/* Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500/30 to-rose-500/30 rounded-[36px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative h-full bg-gradient-to-br from-[#0d0d12] to-[#0a0a0f] rounded-[32px] border border-white/5 group-hover:border-orange-500/30 transition-all duration-500">
                {/* Top Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-rose-500 to-orange-500 rounded-t-[32px]" />

                {/* Floating Icon */}
                <div className="absolute -top-6 right-8 z-10">
                  <motion.div
                    animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-orange-500/30 rounded-2xl blur-xl" />
                    <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center shadow-2xl">
                      <Target className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                </div>

                <div className="p-8 md:p-10 pt-12">
                  {/* Label */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
                    <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider">Our Mission</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                    Enabling <span className="text-orange-400">Responsible</span> AI Adoption
                  </h3>

                  {/* Description */}
                  <p className="text-lg text-slate-400 leading-relaxed mb-8">
                    To enable industries to adopt AI confidently and responsibly — enhancing productivity, transparency, and sustainability. We are committed to delivering AI solutions that create real-world impact and drive positive change across communities.
                  </p>

                  {/* Key Points */}
                  <div className="space-y-4">
                    {[
                      { icon: Zap, text: 'Enhance productivity' },
                      { icon: Heart, text: 'Drive positive change' },
                      { icon: Globe, text: 'Create real-world impact' },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 group/item"
                      >
                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center group-hover/item:bg-orange-500/20 transition-colors">
                          <item.icon className="w-5 h-5 text-orange-400" />
                        </div>
                        <span className="text-slate-300 font-medium">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="mt-8 pt-8 border-t border-white/5">
                    <div className="flex flex-wrap gap-2">
                      {['Responsible AI', 'Productivity', 'Sustainability', 'Impact'].map((tag, i) => (
                        <span key={i} className="px-4 py-2 bg-orange-500/10 border border-orange-500/20 text-orange-300 text-sm rounded-xl font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group"
          >
            <div className="relative h-full">
              {/* Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-[36px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative h-full bg-gradient-to-br from-[#0d0d12] to-[#0a0a0f] rounded-[32px] border border-white/5 group-hover:border-purple-500/30 transition-all duration-500">
                {/* Top Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-t-[32px]" />

                {/* Floating Icon */}
                <div className="absolute -top-6 right-8 z-10">
                  <motion.div
                    animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-purple-500/30 rounded-2xl blur-xl" />
                    <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-2xl">
                      <Eye className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>
                </div>

                <div className="p-8 md:p-10 pt-12">
                  {/* Label */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
                    <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">Our Vision</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                    India&apos;s Most <span className="text-purple-400">Trusted</span> AI Company
                  </h3>

                  {/* Description */}
                  <p className="text-lg text-slate-400 leading-relaxed mb-8">
                    To be India&apos;s most trusted AI innovation company, delivering real-world impact across vital sectors through smart, adaptive, and ethical AI. We envision a future where AI empowers every industry to achieve unprecedented growth.
                  </p>

                  {/* Key Points */}
                  <div className="space-y-4">
                    {[
                      { icon: Sparkles, text: 'Lead AI innovation' },
                      { icon: Heart, text: 'Build lasting trust' },
                      { icon: Globe, text: 'Transform industries' },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4 group/item"
                      >
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center group-hover/item:bg-purple-500/20 transition-colors">
                          <item.icon className="w-5 h-5 text-purple-400" />
                        </div>
                        <span className="text-slate-300 font-medium">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="mt-8 pt-8 border-t border-white/5">
                    <div className="flex flex-wrap gap-2">
                      {['Trust', 'Innovation', 'Ethical AI', 'Growth'].map((tag, i) => (
                        <span key={i} className="px-4 py-2 bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm rounded-xl font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Principles Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500/20 via-purple-500/20 to-pink-500/20 rounded-[28px] blur-xl" />
          <div className="relative bg-gradient-to-r from-[#0d0d12] to-[#0a0a0f] rounded-[24px] border border-white/5 p-6 md:p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-purple-500/20 flex items-center justify-center">
                  <Compass className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Our Guiding Principles</h4>
                  <p className="text-sm text-slate-500">Values that define every decision</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6">
                {[
                  { label: 'Ethical', color: 'from-orange-500 to-rose-500' },
                  { label: 'Human-Centric', color: 'from-rose-500 to-purple-500' },
                  { label: 'Transparent', color: 'from-purple-500 to-pink-500' },
                  { label: 'Sustainable', color: 'from-pink-500 to-orange-500' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-4 py-2 bg-white/[0.03] rounded-xl border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.color}`} />
                    <span className="text-sm text-slate-300 font-medium">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default MissionVision
