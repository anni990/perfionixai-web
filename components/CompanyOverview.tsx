'use client'

import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion'
import { Building2, Calendar, MapPin, Users, Award, Briefcase, Sparkles, ArrowDown, Globe, Rocket, Target, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState, useRef } from 'react'

const AnimatedCounter = ({ value, suffix = '' }: { value: number; suffix: string }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration: 2, ease: 'easeOut' })
      const unsubscribe = rounded.on('change', (v) => setDisplay(v))
      return () => { controls.stop(); unsubscribe() }
    }
  }, [isInView, count, rounded, value])

  return <span ref={ref}>{display}{suffix}</span>
}

const CompanyOverview = () => {
  return (
    <section className="relative min-h-screen bg-slate-50 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

        {/* Floating Orbs — CSS only */}
        <div
          className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-gradient-to-br from-indigo-400/20 to-violet-400/10 rounded-full blur-[120px] animate-float-slow"
        />
        <div
          className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-gradient-to-br from-blue-400/20 to-sky-400/10 rounded-full blur-[140px] animate-float"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 lg:pt-28 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Text Content */}
          <div className="flex flex-col items-start text-left">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="relative inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                  <span className="text-sm text-indigo-600 font-bold tracking-wide uppercase">Established 2025</span>
                </div>
                <div className="w-px h-4 bg-slate-200" />
                <span className="text-sm text-slate-500 font-medium">India</span>
              </div>
            </motion.div>

            {/* Main Title */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Perfionix <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-800 bg-clip-text text-transparent">AI</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-xl font-medium leading-relaxed">
                Empowering industries from Nagpur, Maharashtra, India with intelligent innovation — delivering custom AI development, machine learning solutions, and AI &amp; ML training programs.
              </p>
            </motion.div>

            {/* Core Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-start gap-3 mb-12"
            >
              {[
                { label: 'AI Product & Service', icon: '🧠', bg: 'bg-indigo-50/50', text: 'text-indigo-700', border: 'border-indigo-100' },
                { label: 'Govt. Registered', icon: '🏛️', bg: 'bg-violet-50/50', text: 'text-violet-700', border: 'border-violet-100' },
                { label: 'Made in India', icon: '🇮🇳', bg: 'bg-emerald-50/50', text: 'text-emerald-700', border: 'border-emerald-100' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border ${item.border} ${item.bg} hover:shadow-sm transition-all bg-white/60 backdrop-blur-sm`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className={`text-xs font-bold tracking-wide ${item.text}`}>
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:-translate-y-1"
              >
                <Rocket className="w-5 h-5" />
                Explore Products
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/collaboration"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm transition-all duration-300"
              >
                Partner With Us
              </Link>
            </motion.div>
          </div>
          
          {/* Right Side: Animated Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hidden lg:flex relative items-center justify-center min-h-[600px] w-full"
          >
            <div className="relative w-full max-w-[500px] aspect-square">
              {/* Outer Glow */}
              <div className="absolute inset-1/4 bg-gradient-to-tr from-indigo-500/40 via-violet-400/30 to-fuchsia-400/40 rounded-full blur-[80px] animate-pulse" />

              {/* Decorative Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-[2px] border-dashed border-indigo-500/20 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="absolute inset-10 border border-violet-500/20 rounded-full"
              >
                <div className="absolute top-0 left-1/2 w-2 h-2 bg-violet-400 rounded-full blur-[2px]" />
                <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-indigo-400 rounded-full blur-[2px]" />
              </motion.div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-20 border border-fuchsia-500/10 rounded-full"
              />

              {/* Center Floating Core */}
              <motion.div 
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center z-30"
              >
                <div className="relative group cursor-pointer">
                  {/* Core Glow */}
                  <div className="absolute inset-0 bg-indigo-500/20 rounded-3xl blur-2xl group-hover:bg-indigo-500/40 transition-colors duration-500" />
                  
                  {/* Core Card */}
                  <div className="relative w-40 h-40 bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-[0_8px_32px_rgba(31,38,135,0.1)] flex flex-col items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-violet-500/10" />
                    
                    <div className="w-16 h-16 mb-2 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-sm font-bold text-slate-800 tracking-wide">Core</span>
                    <span className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">System</span>
                  </div>
                </div>
              </motion.div>

              {/* Orbiting Elements */}
              {/* Outer Orbit (Target) */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 z-20"
              >
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
                    <Target className="w-5 h-5 text-violet-600" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Precision</div>
                    <div className="text-[10px] text-slate-500">AI Models</div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Middle Orbit (Users & Globe) */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-10 z-20"
              >
                {/* Users Card */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="absolute bottom-4 -left-8 flex items-center gap-3 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Scale</div>
                    <div className="text-[10px] text-slate-500">B2B & B2C</div>
                  </div>
                </motion.div>

                {/* Globe Card */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="absolute top-1/4 -right-12 flex items-center gap-3 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Global</div>
                    <div className="text-[10px] text-slate-500">Reach</div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Inner Orbit (Sparkles/AI) */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-24 z-10"
              >
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute bottom-0 right-4 w-12 h-12 bg-gradient-to-tr from-fuchsia-500 to-pink-500 rounded-full shadow-lg shadow-pink-500/30 flex items-center justify-center border-2 border-white/50"
                >
                  <Sparkles className="w-5 h-5 text-white" />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* About Content Section */}
      <div className="relative z-10 bg-white py-24 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 mb-6">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span className="text-sm font-bold tracking-wide text-indigo-700 uppercase">Our Story</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Building the Future of
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent"> AI</span>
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
              <div className="relative h-full bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-500 overflow-hidden p-8 md:p-12">
                <div className="relative z-10 flex flex-col h-full">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50/80 border border-indigo-100/50 mb-8 self-start">
                    <Building2 className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-bold tracking-widest text-indigo-700 uppercase">Who We Are</span>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
                    AI Product & Service Company
                  </h3>

                  <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-2xl flex-1">
                    Perfionix AI is a forward-thinking AI product and service company dedicated to transforming how industries operate. We combine deep technical expertise with industry knowledge to build intelligent solutions that create real-world impact.
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {['TensorFlow', 'PyTorch', 'OpenAI', 'AWS', 'GCP', 'Analytics', 'Gen AI', 'Automation'].map((tech, i) => (
                      <span key={i} className="px-4 py-2 bg-slate-50 text-sm font-semibold text-slate-600 border border-slate-100">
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
              <div className="h-full bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-500 p-8 md:p-10 flex flex-col">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-50/80 border border-violet-100/50 mb-8 self-start">
                  <Globe className="w-4 h-4 text-violet-600" />
                  <span className="text-xs font-bold tracking-widest text-violet-700 uppercase">Company Info</span>
                </div>

                <div className="space-y-6 flex-1 flex flex-col justify-center">
                  {[
                    { icon: Calendar, label: 'Founded', value: '2025' },
                    { icon: MapPin, label: 'Location', value: 'Nagpur, India' },
                    { icon: Briefcase, label: 'Type', value: 'Product & Service' },
                    { icon: Users, label: 'Focus', value: 'B2B & B2C' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between group/info">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-50 border border-slate-100 flex items-center justify-center group-hover/info:bg-violet-50 group-hover/info:border-violet-100 transition-colors">
                          <item.icon className="w-4 h-4 text-slate-400 group-hover/info:text-violet-600 transition-colors" />
                        </div>
                        <span className="text-slate-500 font-medium">{item.label}</span>
                      </div>
                      <span className="font-bold text-slate-900">{item.value}</span>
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
              <div className="relative h-full bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-500 p-8 md:p-10 overflow-hidden flex flex-col">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500" />

                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50/80 border border-blue-100/50 mb-8 self-start">
                  <Target className="w-4 h-4 text-blue-600" />
                  <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">What We Do</span>
                </div>

                <h4 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                  Industry Solutions
                </h4>

                <p className="text-slate-600 mb-10 leading-relaxed flex-1">
                  From predictive analytics to computer vision, we help businesses make smarter decisions.
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {['EdTech', 'Custom AI Products', 'Healthcare', 'Energy', 'Finance', 'Agriculture'].map((industry, i) => (
                    <span key={i} className="px-3.5 py-1.5 bg-slate-50 border border-slate-100 text-xs font-bold text-slate-600 tracking-wide">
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
              <div className="h-full bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-500 p-8 md:p-12 flex flex-col">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50/80 border border-teal-100/50 mb-8 self-start">
                  <Award className="w-4 h-4 text-teal-600" />
                  <span className="text-xs font-bold tracking-widest text-teal-700 uppercase">Why Choose Us</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-5 flex-1">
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
                      whileHover={{ y: -2 }}
                      className="p-5 bg-slate-50/50 border border-slate-100 hover:bg-slate-50 hover:border-slate-200 transition-all"
                    >
                      <h5 className="font-extrabold text-slate-900 mb-1.5">{item.title}</h5>
                      <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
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
