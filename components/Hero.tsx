'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Zap,
  Activity,
  Sparkles,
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

// Animated node component — CSS-only for performance
const AnimatedNode = ({ delay, className }: { delay: number; className: string }) => (
  <div
    className={`absolute w-2 h-2 bg-orange-500 rounded-full ${className}`}
    style={{
      animation: `pulseNode 4s ${delay}s ease-in-out infinite`,
    }}
  />
)

// Connection line — simplified static with CSS animation
const ConnectionLine = ({ from, to, delay }: { from: string; to: string; delay: number }) => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none"
    style={{ animation: `linePulse 4s ${delay}s ease-in-out infinite` }}
  >
    <line
      x1={from.split(',')[0]}
      y1={from.split(',')[1]}
      x2={to.split(',')[0]}
      y2={to.split(',')[1]}
      stroke="#f97316"
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.2"
    />
  </svg>
)

const Hero = () => {
  const typeWords = ['Productivity', 'Innovation', 'Intelligence', 'Automation', 'Excellence']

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
        <AnimatedNode delay={1} className="top-[60%] left-[25%]" />
        <AnimatedNode delay={2} className="top-[40%] right-[20%]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="pt-24 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Content */}
            <div>
              {/* Top badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-3 mb-8"
              >
                <div className="px-3 py-1 bg-orange-500/10 border border-orange-500/20 rounded-full">
                  <span className="text-xs font-medium text-orange-400">AI Product & Service Company</span>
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

            {/* Right Content - Hero Image with Modern Shape */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="relative flex items-center justify-center lg:justify-end"
            >
              <div className="relative w-[320px] h-[360px] sm:w-[420px] sm:h-[450px] lg:w-[500px] lg:h-[520px]">

                {/* Ambient glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-gradient-to-br from-orange-500/20 via-rose-500/10 to-cyan-500/15 rounded-full blur-[90px]" />

                {/* Main image — rounded square with cut corner */}
                <div className="relative w-full h-full overflow-hidden rounded-[2rem]"
                  style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 80%, 80% 100%, 0% 100%)' }}
                >
                  {/* Gradient border */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/50 via-orange-400/30 to-orange-500/50" />
                  {/* Image inset */}
                  <div className="absolute inset-[5px]"
                    style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 80%, 80% 100%, 0% 100%)' }}
                  >
                    <Image
                      src="/futuristic-ai-circuit-board.jpg"
                      alt="Futuristic AI Circuit Board - Perfionix AI Technology"
                      fill
                      sizes="100vw"
                      className="object-cover"
                      quality={100}
                      unoptimized
                      priority
                    />
                  </div>
                </div>

                {/* Frequency ring 1 — outer, rounded square morphing */}
                <div
                  className="absolute -inset-5 sm:-inset-7 border-2 border-orange-500/20 rounded-[2.5rem]"
                  style={{ animation: 'freqMorph1 6s ease-in-out infinite', willChange: 'border-radius' }}
                />

                {/* Frequency ring 2 — mid ring */}
                <div
                  className="absolute -inset-2 sm:-inset-3 border border-rose-500/15 rounded-[2rem]"
                  style={{ animation: 'freqMorph2 5s ease-in-out infinite', willChange: 'border-radius' }}
                />

                {/* Pulse ripple — expands outward and fades */}
                <div
                  className="absolute -inset-1 border border-orange-500/30 rounded-[2rem]"
                  style={{ animation: 'freqRipple 3s ease-out infinite', willChange: 'transform, opacity' }}
                />

                {/* Pulse ripple 2 — delayed */}
                <div
                  className="absolute -inset-1 border border-cyan-500/20 rounded-[2rem]"
                  style={{ animation: 'freqRipple 3s 1.5s ease-out infinite', willChange: 'transform, opacity' }}
                />

                {/* Floating glass badge — bottom */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2.5 px-5 py-3 bg-[#0d1117]/85 backdrop-blur-xl border border-white/[0.1] rounded-2xl shadow-2xl">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center">
                    <BrainCircuit className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold tracking-tight">Next-Gen AI</p>
                    <p className="text-[10px] text-slate-400">Intelligent Solutions</p>
                  </div>
                </div>

                {/* Glowing dot accents */}
                <div className="absolute top-[12%] -right-3 w-2 h-2 rounded-full bg-orange-500/60 shadow-[0_0_10px_rgba(249,115,22,0.5)]" style={{ animation: 'dotPulse 2s ease-in-out infinite' }} />
                <div className="absolute bottom-[22%] -left-2 w-2 h-2 rounded-full bg-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.4)]" style={{ animation: 'dotPulse 2s 0.7s ease-in-out infinite' }} />
                <div className="absolute top-[50%] -right-5 w-1.5 h-1.5 rounded-full bg-rose-500/50 shadow-[0_0_8px_rgba(244,63,94,0.4)]" style={{ animation: 'dotPulse 2s 1.3s ease-in-out infinite' }} />
              </div>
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
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 bg-white/[0.02] border border-white/[0.06] rounded-2xl backdrop-blur-sm overflow-hidden">
            <div className="flex items-center gap-4 md:gap-6 w-full md:w-auto min-w-0">
              <span className="text-sm text-slate-500 flex-shrink-0 hidden md:block">Trusted Technologies:</span>
              <div className="flex items-center gap-3 md:gap-4 overflow-x-auto pb-1 md:pb-0" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}>
                {['Generative AI', 'Machine Learning', 'Computer Vision', 'NLP', 'Predictive Analytics', 'RAG Systems'].map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4 + index * 0.1 }}
                    className="text-sm text-slate-400 px-3 py-1 bg-white/[0.03] rounded-lg whitespace-nowrap flex-shrink-0"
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
