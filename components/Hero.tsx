'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState, useRef } from 'react'
import {
  ArrowRight,
  Brain,
  Cpu,
  Network,
  Workflow,
  Terminal,
  ScanFace,
  Podcast,
  Leaf,
  Landmark,
  ArrowUpRight,
  Layers,
  Zap,
  Activity,
  Sparkles,
  Orbit,
  BrainCircuit,
  CircuitBoard,
  Fingerprint
} from 'lucide-react'

// Animated typing text
const TypeWriter = ({ words }: { words: string[] }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const word = words[currentWordIndex]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (currentText.length < word.length) {
          setCurrentText(word.slice(0, currentText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (currentText.length > 0) {
          setCurrentText(word.slice(0, currentText.length - 1))
        } else {
          setIsDeleting(false)
          setCurrentWordIndex((prev) => (prev + 1) % words.length)
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentWordIndex, words])

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-rose-400 to-pink-400">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

// Animated counter
const Counter = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const controls = animate(count, value, { duration: 2.5, ease: 'easeOut' })
    const unsubscribe = rounded.on('change', (v) => setDisplay(v))
    return () => { controls.stop(); unsubscribe() }
  }, [count, rounded, value])

  return <span>{display}{suffix}</span>
}

// Animated node component
const AnimatedNode = ({ delay, className }: { delay: number; className: string }) => (
  <motion.div
    className={`absolute w-2 h-2 bg-orange-500 rounded-full ${className}`}
    initial={{ scale: 0, opacity: 0 }}
    animate={{
      scale: [0, 1, 1, 0],
      opacity: [0, 1, 1, 0],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: 'easeInOut'
    }}
  >
    <motion.div
      className="absolute inset-0 bg-rose-400 rounded-full"
      animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
      transition={{ duration: 2, repeat: Infinity, delay }}
    />
  </motion.div>
)

// Connection line component
const ConnectionLine = ({ from, to, delay }: { from: string; to: string; delay: number }) => (
  <motion.svg
    className="absolute inset-0 w-full h-full pointer-events-none"
    initial={{ pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: [0, 0.3, 0] }}
    transition={{ duration: 3, delay, repeat: Infinity }}
  >
    <motion.line
      x1={from.split(',')[0]}
      y1={from.split(',')[1]}
      x2={to.split(',')[0]}
      y2={to.split(',')[1]}
      stroke="url(#lineGradient)"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <defs>
      <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f97316" stopOpacity="0" />
        <stop offset="50%" stopColor="#f97316" stopOpacity="1" />
        <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
      </linearGradient>
    </defs>
  </motion.svg>
)

const Hero = () => {
  const typeWords = ['Productivity', 'Innovation', 'Intelligence', 'Automation', 'Excellence']

  const products = [
    { icon: Terminal, name: 'Click4AI', desc: 'AI Learning Platform', color: 'from-violet-500 to-purple-600' },
    { icon: ScanFace, name: 'DocNavigator', desc: 'Smart Documentation', color: 'from-emerald-500 to-cyan-600' },
    { icon: Podcast, name: 'Friday AI', desc: 'Voice Assistant', color: 'from-orange-500 to-red-600' },
    { icon: Leaf, name: 'RenewForecast', desc: 'Energy Prediction', color: 'from-green-500 to-teal-600' },
    { icon: Landmark, name: 'Covexis AI', desc: 'FinTech Companion', color: 'from-orange-500 to-rose-600' },
    { icon: Orbit, name: 'More Soon', desc: 'AI Products in Dev', color: 'from-pink-500 to-rose-600' },
  ]

  const features = [
    { icon: BrainCircuit, label: 'AI-Powered Solutions' },
    { icon: CircuitBoard, label: 'Smart Automation' },
    { icon: Fingerprint, label: 'Intelligent Systems' },
    { icon: Sparkles, label: 'Next-Gen AI' },
  ]

  return (
    <section className="relative min-h-screen bg-[#0a0a0f] overflow-hidden">
      {/* Animated Background Grid */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]" />

        {/* Animated grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

        {/* Radial glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-orange-500/[0.07] rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-rose-500/[0.05] rounded-full blur-[80px]" />

        {/* Animated nodes */}
        <AnimatedNode delay={0} className="top-[20%] left-[15%]" />
        <AnimatedNode delay={0.5} className="top-[30%] right-[20%]" />
        <AnimatedNode delay={1} className="top-[60%] left-[25%]" />
        <AnimatedNode delay={1.5} className="top-[70%] right-[15%]" />
        <AnimatedNode delay={2} className="top-[40%] left-[40%]" />
        <AnimatedNode delay={2.5} className="top-[50%] right-[35%]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Content */}
            <div>
              {/* Top badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-3 mb-8"
              >
                <div className="flex items-center gap-2 px-4 py-2 bg-white/[0.03] border border-white/[0.08] rounded-full backdrop-blur-sm">
                  <div className="relative">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <div className="absolute inset-0 w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                  </div>
                  <span className="text-sm text-slate-400">5 Products Live</span>
                </div>
                <div className="px-3 py-1 bg-orange-500/10 border border-orange-500/20 rounded-full">
                  <span className="text-xs font-medium text-orange-400">AI Company</span>
                </div>
              </motion.div>

              {/* Main headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight"
              >
                Powering
                <br />
                <TypeWriter words={typeWords} />
                <br />
                <span className="text-slate-400">with </span><span className="relative inline-block bg-gradient-to-r from-orange-400 via-rose-400 to-pink-400 bg-clip-text text-transparent">AI<motion.span
                    animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-2 -right-4"
                  >
                    <Sparkles className="w-5 h-5 text-orange-400" />
                  </motion.span></span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-slate-400 mb-10 max-w-md leading-relaxed"
              >
                We build enterprise-grade AI products that transform how businesses
                operate. Real solutions, measurable impact.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-4 mb-12"
              >
                <Link
                  href="/products"
                  className="group relative inline-flex items-center gap-2 px-8 py-4 overflow-hidden rounded-xl font-semibold text-white transition-all"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-rose-600" />
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Explore Products
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-white/[0.03] border border-white/[0.1] hover:bg-white/[0.06] hover:border-orange-500/30 transition-all"
                >
                  <Activity className="w-5 h-5 text-orange-400" />
                  Book a Demo
                </Link>
              </motion.div>

              {/* Feature tags */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-3"
              >
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-2 px-4 py-2 bg-white/[0.02] border border-white/[0.06] rounded-lg"
                  >
                    <feature.icon className="w-4 h-4 text-orange-400" />
                    <span className="text-sm text-slate-400">{feature.label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right Content - Product Dashboard */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="relative"
            >
              {/* Main dashboard card */}
              <div className="relative bg-gradient-to-b from-white/[0.04] to-transparent border border-white/[0.08] rounded-2xl p-1 backdrop-blur-sm">
                <div className="bg-[#0d1117]/80 rounded-[18px] p-5">
                  {/* Dashboard header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-rose-500 p-[1px]">
                        <div className="w-full h-full rounded-full bg-[#0d1117] flex items-center justify-center overflow-hidden">
                          <Image
                            src="/cropped_circle_image.png"
                            alt="Perfionix"
                            width={28}
                            height={28}
                            className="w-7 h-7 object-cover rounded-full"
                          />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-white font-semibold text-sm">Perfionix AI</h3>
                        <p className="text-[10px] text-slate-500">Product Suite</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <div className="w-1 h-1 rounded-full bg-emerald-500" />
                      </div>
                      <span className="text-[10px] text-slate-500">All systems operational</span>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {[
                      { value: 10, suffix: '+', label: 'Projects' },
                      { value: 98, suffix: '%', label: 'Uptime' },
                      { value: 5, suffix: '+', label: 'Industries' },
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="text-center p-3 bg-white/[0.02] rounded-lg border border-white/[0.04]"
                      >
                        <div className="text-xl font-bold text-white mb-0.5">
                          <Counter value={stat.value} suffix={stat.suffix} />
                        </div>
                        <div className="text-[10px] text-slate-500">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Products grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {products.map((product, index) => {
                      const Icon = product.icon
                      return (
                        <motion.div
                          key={product.name}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.7 + index * 0.1 }}
                          whileHover={{ scale: 1.04, y: -3 }}
                          className="group relative"
                        >
                          <Link href="/products" className="block">
                            <div className="relative p-4 bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] hover:border-white/[0.15] rounded-xl transition-all duration-300 cursor-pointer overflow-hidden">
                              {/* Colored glow on hover */}
                              <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300 pointer-events-none`} />

                              <div className="relative">
                                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${product.color} flex items-center justify-center mb-3 shadow-lg`}>
                                  <Icon className="w-5 h-5 text-white" />
                                </div>
                                <h4 className="text-white font-semibold text-sm mb-1 tracking-tight">{product.name}</h4>
                                <p className="text-xs text-slate-400 leading-relaxed">{product.desc}</p>

                                {/* Activity bar */}
                                <div className="mt-3 flex items-center gap-2">
                                  <div className="flex-1 h-1 bg-white/[0.06] rounded-full overflow-hidden">
                                    <motion.div
                                      className={`h-full bg-gradient-to-r ${product.color} rounded-full`}
                                      initial={{ width: '0%' }}
                                      animate={{ width: `${60 + index * 8}%` }}
                                      transition={{ delay: 1 + index * 0.1, duration: 1 }}
                                    />
                                  </div>
                                  <span className="text-[10px] text-slate-500 font-medium">Live</span>
                                </div>
                              </div>
                            </div>
                          </Link>
                        </motion.div>
                      )
                    })}
                  </div>

                  {/* Bottom CTA */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-4 pt-4 border-t border-white/[0.06]"
                  >
                    <Link
                      href="/products"
                      className="flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-orange-600/10 to-rose-600/10 hover:from-orange-600/20 hover:to-rose-600/20 border border-orange-500/20 rounded-lg transition-all group"
                    >
                      <Cpu className="w-3.5 h-3.5 text-orange-400" />
                      <span className="text-xs font-medium text-white">View All Products</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-orange-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </motion.div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                className="absolute -top-10 -right-10 w-16 h-16 bg-gradient-to-br from-orange-500/20 to-rose-500/20 rounded-xl backdrop-blur-xl border border-white/[0.08] flex items-center justify-center"
                animate={{ y: [0, -6, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Brain className="w-7 h-7 text-orange-400" />
              </motion.div>

              <motion.div
                className="absolute -bottom-3 -left-3 w-12 h-12 bg-gradient-to-br from-rose-500/20 to-pink-500/20 rounded-lg backdrop-blur-xl border border-white/[0.08] flex items-center justify-center"
                animate={{ y: [0, 5, 0], rotate: [0, -3, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <Network className="w-5 h-5 text-rose-400" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="pb-16"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 bg-white/[0.02] border border-white/[0.06] rounded-2xl backdrop-blur-sm">
            <div className="flex items-center gap-6">
              <span className="text-sm text-slate-500">Trusted Technologies:</span>
              <div className="flex items-center gap-4">
                {['Generative AI', 'Machine Learning', 'Computer Vision', 'NLP', 'Predictive Analytics', 'RAG Systems'].map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4 + index * 0.1 }}
                    className="text-sm text-slate-400 px-3 py-1 bg-white/[0.03] rounded-lg"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
            <Link
              href="/collaboration"
              className="group flex items-center gap-2 text-sm text-orange-400 hover:text-orange-300 transition-colors"
            >
              Start a project
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
