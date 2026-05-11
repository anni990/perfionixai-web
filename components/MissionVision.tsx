'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Compass, Zap, Heart, Globe, Sparkles } from 'lucide-react'

const MissionVision = () => {
  return (
    <section className="relative py-24 bg-slate-50 overflow-hidden border-t border-slate-200">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-100 border border-violet-200 mb-6">
            <Compass className="w-4 h-4 text-violet-600" />
            <span className="text-sm font-bold tracking-wide text-violet-700 uppercase">Purpose & Direction</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-4 tracking-tight">
            What <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-800 bg-clip-text text-transparent">Drives</span> Us
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
            Guided by purpose, driven by innovation
          </p>
        </motion.div>

        {/* Mission & Vision - Split Layout */}
        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto mb-16">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="relative h-full">
              <div className="relative h-full bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-500 overflow-hidden flex flex-col">
                {/* Top Accent */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-500" />

                <div className="p-6 md:p-8 pt-10 flex-1 flex flex-col">
                  {/* Header Row */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50/80 border border-indigo-100/50">
                      <span className="text-xs font-bold text-indigo-700 uppercase tracking-widest">Our Mission</span>
                    </div>
                    <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                      <Target className="w-6 h-6 text-indigo-600" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4 leading-tight tracking-tight">
                    Enabling <span className="text-indigo-600">Responsible</span> AI Adoption
                  </h3>

                  {/* Description */}
                  <p className="text-base text-slate-600 leading-relaxed mb-8 flex-1">
                    To enable industries to adopt AI confidently and responsibly — enhancing productivity, transparency, and sustainability. We are committed to delivering AI solutions that create real-world impact and drive positive change across communities.
                  </p>

                  {/* Key Points */}
                  <div className="space-y-3 mb-8">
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
                        className="flex items-center gap-3 group/item"
                      >
                        <div className="w-10 h-10 bg-slate-50 border border-slate-100 flex items-center justify-center group-hover/item:border-indigo-200 group-hover/item:bg-indigo-50 transition-colors">
                          <item.icon className="w-4 h-4 text-indigo-500" />
                        </div>
                        <span className="text-sm text-slate-700 font-bold tracking-wide">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex flex-wrap gap-2">
                      {['Responsible AI', 'Productivity', 'Sustainability', 'Impact'].map((tag, i) => (
                        <span key={i} className="px-3 py-1.5 bg-slate-50 border border-slate-100 text-slate-600 text-[10px] font-bold tracking-wide uppercase">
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
              <div className="relative h-full bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-500 overflow-hidden flex flex-col">
                {/* Top Accent */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-violet-500" />

                <div className="p-6 md:p-8 pt-10 flex-1 flex flex-col">
                  {/* Header Row */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-violet-50/80 border border-violet-100/50">
                      <span className="text-xs font-bold text-violet-700 uppercase tracking-widest">Our Vision</span>
                    </div>
                    <div className="w-12 h-12 bg-violet-50 border border-violet-100 flex items-center justify-center">
                      <Eye className="w-6 h-6 text-violet-600" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4 leading-tight tracking-tight">
                    India&apos;s Most <span className="text-violet-600">Trusted</span> AI Company
                  </h3>

                  {/* Description */}
                  <p className="text-base text-slate-600 leading-relaxed mb-8 flex-1">
                    To be India&apos;s most trusted AI innovation company, delivering real-world impact across vital sectors through smart, adaptive, and ethical AI. We envision a future where AI empowers every industry to achieve unprecedented growth.
                  </p>

                  {/* Key Points */}
                  <div className="space-y-3 mb-8">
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
                        className="flex items-center gap-3 group/item"
                      >
                        <div className="w-10 h-10 bg-slate-50 border border-slate-100 flex items-center justify-center group-hover/item:border-violet-200 group-hover/item:bg-violet-50 transition-colors">
                          <item.icon className="w-4 h-4 text-violet-500" />
                        </div>
                        <span className="text-sm text-slate-700 font-bold tracking-wide">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex flex-wrap gap-2">
                      {['Trust', 'Innovation', 'Ethical AI', 'Growth'].map((tag, i) => (
                        <span key={i} className="px-3 py-1.5 bg-slate-50 border border-slate-100 text-slate-600 text-[10px] font-bold tracking-wide uppercase">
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
          <div className="relative bg-white border border-slate-200 p-4 md:p-5">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-slate-50 border border-slate-200 flex items-center justify-center">
                  <Compass className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-extrabold tracking-tight text-lg">Our Guiding Principles</h4>
                  <p className="text-sm text-slate-500 font-medium">Values that define every decision</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6">
                {[
                  { label: 'Ethical', color: 'from-indigo-500 to-blue-500' },
                  { label: 'Human-Centric', color: 'from-violet-500 to-fuchsia-500' },
                  { label: 'Transparent', color: 'from-blue-500 to-cyan-500' },
                  { label: 'Sustainable', color: 'from-emerald-500 to-teal-500' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors"
                  >
                    <div className={`w-2 h-2 bg-gradient-to-r ${item.color}`} />
                    <span className="text-sm text-slate-700 font-bold tracking-wide">{item.label}</span>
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
