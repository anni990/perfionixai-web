'use client'

import { motion } from 'framer-motion'
import { Building2, Calendar, MapPin, Users, Award, Briefcase, Sparkles, ArrowDown, Globe, Rocket, Target, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const CompanyOverview = () => {
  return (
    <section className="relative min-h-screen bg-[#050507] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

        {/* Floating Orbs */}
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-gradient-to-br from-orange-500/15 to-rose-500/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ y: [0, 40, 0], x: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-gradient-to-br from-purple-500/15 to-pink-500/10 rounded-full blur-[140px]"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-br from-cyan-500/10 to-blue-500/5 rounded-full blur-[100px]"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/50 to-purple-500/50 rounded-full blur-lg opacity-60" />
            <div className="relative inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#0a0a0f]/80 border border-white/10 backdrop-blur-xl">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm text-emerald-400 font-medium">Established 2025</span>
              </div>
              <div className="w-px h-4 bg-white/10" />
              <span className="text-sm text-slate-400">India</span>
            </div>
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-6 mb-6">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-rose-500/30 rounded-full blur-xl" />
              <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-orange-500/20 to-rose-500/20 border border-white/10 flex items-center justify-center overflow-hidden">
                <Image
                  src="/cropped_circle_image.png"
                  alt="Perfionix AI"
                  width={100}
                  height={100}
                  className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-full"
                />
              </div>
            </motion.div>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 tracking-tight">
            <span className="block">Perfionix</span>
            <span className="block bg-gradient-to-r from-orange-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">
              AI
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto">
            Empowering industries with intelligent innovation
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16"
        >
          {[
            { value: '10+', label: 'Projects Delivered', color: 'from-orange-500 to-rose-500' },
            { value: '5+', label: 'Industries Served', color: 'from-rose-500 to-purple-500' },
            { value: '98%', label: 'Client Satisfaction', color: 'from-purple-500 to-pink-500' },
            { value: '4', label: 'AI Products', color: 'from-pink-500 to-orange-500' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="text-center px-6 py-4"
            >
              <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                {stat.value}
              </div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 mb-20"
        >
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 transition-all duration-300 shadow-lg shadow-orange-500/25 hover:-translate-y-1"
          >
            <Rocket className="w-5 h-5" />
            Explore Products
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/collaboration"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white border border-white/10 hover:bg-white/5 transition-all duration-300"
          >
            Partner With Us
          </Link>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-sm text-slate-500">Learn More</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center"
          >
            <ArrowDown className="w-5 h-5 text-slate-500" />
          </motion.div>
        </motion.div>
      </div>

      {/* About Content Section */}
      <div className="relative z-10 bg-[#0a0a0f] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium text-orange-300">Our Story</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Building the Future of
              <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent"> AI</span>
            </h2>
          </motion.div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Who We Are - Large Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 group"
            >
              <div className="relative h-full bg-gradient-to-br from-slate-900/90 to-slate-800/50 rounded-[32px] border border-white/5 hover:border-orange-500/30 transition-all duration-500 overflow-hidden p-8 md:p-10">
                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-bl from-orange-500/10 to-transparent rounded-full blur-[80px]" />

                <div className="relative">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
                    <Building2 className="w-4 h-4 text-orange-400" />
                    <span className="text-xs font-medium text-orange-300">Who We Are</span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    AI-First Innovation Company
                  </h3>

                  <p className="text-lg text-slate-400 leading-relaxed mb-6">
                    Perfionix AI is a forward-thinking AI consulting and product company dedicated to transforming how industries operate. We combine deep technical expertise with industry knowledge to build intelligent solutions that create real-world impact.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {['TensorFlow', 'PyTorch', 'OpenAI', 'AWS', 'GCP', 'Analytics', 'Gen AI', 'Automation'].map((tech, i) => (
                      <span key={i} className="px-4 py-2 bg-white/5 rounded-xl text-sm text-slate-400 border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="h-full bg-gradient-to-br from-slate-900/90 to-slate-800/50 rounded-[32px] border border-white/5 hover:border-purple-500/30 transition-all duration-500 p-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
                  <Globe className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-medium text-purple-300">Company Info</span>
                </div>

                <div className="space-y-6">
                  {[
                    { icon: Calendar, label: 'Founded', value: '2025' },
                    { icon: MapPin, label: 'Location', value: 'India' },
                    { icon: Briefcase, label: 'Type', value: 'AI Company' },
                    { icon: Users, label: 'Focus', value: 'B2B & B2C' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-slate-400" />
                        </div>
                        <span className="text-slate-500">{item.label}</span>
                      </div>
                      <span className="font-semibold text-white">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* What We Do Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="h-full bg-gradient-to-br from-slate-900/90 to-slate-800/50 rounded-[32px] border border-white/5 hover:border-rose-500/30 transition-all duration-500 p-8">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 to-pink-500 rounded-t-[32px]" />

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 mb-6">
                  <Target className="w-4 h-4 text-rose-400" />
                  <span className="text-xs font-medium text-rose-300">What We Do</span>
                </div>

                <h4 className="text-xl font-bold text-white mb-4">
                  Industry Solutions
                </h4>

                <p className="text-slate-400 mb-6">
                  From predictive analytics to computer vision, we help businesses make smarter decisions.
                </p>

                <div className="flex flex-wrap gap-2">
                  {['EdTech', 'Custom AI Products', 'Healthcare', 'Energy', 'Finance', 'Agriculture'].map((industry, i) => (
                    <span key={i} className="px-3 py-1.5 bg-rose-500/10 border border-rose-500/20 rounded-full text-xs text-rose-300">
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Highlights Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2"
            >
              <div className="h-full bg-gradient-to-br from-slate-900/90 to-slate-800/50 rounded-[32px] border border-white/5 hover:border-cyan-500/30 transition-all duration-500 p-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
                  <Award className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-medium text-cyan-300">Why Choose Us</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { title: 'End-to-End', desc: 'Full AI implementation' },
                    { title: 'Industry Focus', desc: 'Sector-specific solutions' },
                    { title: 'Ethical AI', desc: 'Responsible practices' },
                    { title: '24/7 Support', desc: 'Always available' },
                    { title: 'Scalable', desc: 'Grows with you' },
                    { title: 'Privacy First', desc: 'Data protection' },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ y: -5 }}
                      className="p-4 bg-white/[0.02] rounded-2xl border border-white/5 hover:border-cyan-500/20 transition-all"
                    >
                      <h5 className="font-semibold text-white mb-1">{item.title}</h5>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CompanyOverview
