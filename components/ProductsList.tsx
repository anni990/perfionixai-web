'use client'

import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef, useState, useCallback } from 'react'
import {
  Shield,
  Zap,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Lock,
  Rocket,
  Star,
  Globe,
  Search,
  Database,
  Sparkles,
  Server,
  Mic,
  Brain,
  Languages,
  Settings,
  RefreshCw,
  ShieldCheck,
  Sun,
  Wind,
  Cloud,
  LineChart,
  AlertTriangle,
  Clock,
  History,
  Code,
  GraduationCap,
  Trophy,
  Target,
  Play,
  Landmark,
  TrendingUp,
  PieChart,
  Wallet,
  Bot,
  BarChart3,
} from 'lucide-react'

// Product navigation data
const productNav = [
  { name: 'Covexis AI', id: 'covexis', color: '#f97316', icon: Landmark },
  { name: 'Click4AI', id: 'click4ai', color: '#8b5cf6', icon: Code },
  { name: 'DocNavigator', id: 'docnavigator', color: '#10b981', icon: Sparkles },
  { name: 'Friday', id: 'friday', color: '#f97316', icon: Mic },
  { name: 'RenewForecast', id: 'renewforecast', color: '#22c55e', icon: Sun },
]

// Sticky Navigation Bar
const StickyProductNav = ({ activeId }: { activeId: string }) => {
  const [visible, setVisible] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > window.innerHeight * 0.7)
  })

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="fixed top-20 left-0 right-0 z-30 pointer-events-none"
      style={{ display: visible ? 'block' : 'none' }}
    >
      <div className="max-w-4xl mx-auto px-4">
        <div className="pointer-events-auto flex items-center gap-1 p-1.5 rounded-2xl bg-[#0a0a0f]/80 backdrop-blur-2xl border border-white/[0.08] shadow-2xl shadow-black/50 overflow-x-auto scrollbar-hide">
          {productNav.map((product) => {
            const isActive = activeId === product.id
            return (
              <button
                key={product.id}
                onClick={() => scrollTo(product.id)}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: product.color + '25', border: `1px solid ${product.color}40` }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <product.icon className="w-4 h-4 relative z-10" style={isActive ? { color: product.color } : {}} />
                <span className="relative z-10 hidden sm:inline">{product.name}</span>
              </button>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}

// Stagger animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const ProductsList = () => {
  const [activeProduct, setActiveProduct] = useState('covexis')
  const sectionRefs = useRef<Record<string, IntersectionObserverEntry | null>>({})

  // IntersectionObserver for active product detection
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          sectionRefs.current[entry.target.id] = entry
        })

        // Find the most visible section
        let maxRatio = 0
        let maxId = 'covexis'
        Object.entries(sectionRefs.current).forEach(([id, entry]) => {
          if (entry && entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio
            maxId = id
          }
        })
        if (maxRatio > 0) {
          setActiveProduct(maxId)
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: '-80px 0px -20% 0px' }
    )

    productNav.forEach((p) => {
      const el = document.getElementById(p.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative bg-[#050507] overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Sticky Product Nav */}
      <StickyProductNav activeId={activeProduct} />

      <div className="relative z-10">
        {/* ═══════════════════════════════════════════════════════════════════════════
            PRODUCT 1: COVEXIS AI — Full-Width Cinematic Spotlight
        ═══════════════════════════════════════════════════════════════════════════ */}
        <div id="covexis" className="relative py-28 overflow-hidden scroll-mt-24">
          {/* Full ambient glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gradient-to-br from-orange-500/15 via-rose-500/10 to-pink-500/5 rounded-full blur-[150px]" />
          </div>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            {/* New Launch Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-8"
            >
              <div className="relative">
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -inset-1 bg-gradient-to-r from-orange-500/40 to-rose-500/40 rounded-full blur-lg"
                />
                <div className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a0a0f]/80 border border-orange-500/30 backdrop-blur-xl">
                  <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
                  <span className="text-sm font-semibold text-orange-300">New Launch</span>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Glowing Icon */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex justify-center mb-8"
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 bg-gradient-to-br from-orange-500/40 to-rose-500/40 rounded-3xl blur-2xl"
                />
                <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500/20 to-rose-500/20 border border-orange-500/30 flex items-center justify-center backdrop-blur-xl">
                  <Landmark className="w-12 h-12 text-orange-400" />
                </div>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-5xl md:text-7xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-400 bg-clip-text text-transparent">
                Covexis
              </span>
              <span className="text-white"> AI</span>
            </motion.h2>

            {/* Category tag */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex justify-center mb-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20">
                <Landmark className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-medium text-orange-300">Financial Technology AI</span>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Your intelligent financial technology companion. Empowering smarter financial decisions
              with AI-driven insights, analytics, and intelligent automation.
            </motion.p>

            {/* Feature Cards - 3 col grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10"
            >
              {[
                { icon: TrendingUp, title: 'Smart Analytics', desc: 'AI-driven financial insights' },
                { icon: Bot, title: 'AI Assistant', desc: 'Intelligent conversations' },
                { icon: PieChart, title: 'Portfolio Insights', desc: 'Data visualization' },
                { icon: ShieldCheck, title: 'Secure & Private', desc: 'Enterprise-grade security' },
                { icon: Wallet, title: 'FinTech Solutions', desc: 'Modern financial tools' },
                { icon: BarChart3, title: 'Real-Time Data', desc: 'Live market intelligence' },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group p-5 rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-800/30 border border-white/5 hover:border-orange-500/30 transition-all duration-300"
                >
                  <feature.icon className="w-7 h-7 text-orange-400 mb-3" />
                  <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                  <p className="text-sm text-slate-500">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
            >
              <a
                href="https://covexisai.perfionixai.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-400 hover:to-rose-500 active:scale-95 transition-all duration-300 shadow-lg shadow-orange-500/25 hover:-translate-y-1 w-full sm:w-auto"
              >
                <Rocket className="w-5 h-5" />
                Explore Covexis AI
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white border border-white/10 hover:bg-white/5 active:scale-95 transition-all duration-300 w-full sm:w-auto"
              >
                Request Demo
              </Link>
            </motion.div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════
            BENTO GRID: Remaining 4 Products
            Row 1: Click4AI (2 cols) | DocNavigator (1 col)
            Row 2: Friday (1 col) | RenewForecast (2 cols)
        ═══════════════════════════════════════════════════════════════════════════ */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ── Click4AI (2 cols wide) ── */}
            <motion.div
              id="click4ai"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="scroll-mt-28 lg:col-span-2 group relative rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/40 backdrop-blur-xl border border-white/[0.06] hover:border-violet-500/30 transition-all duration-500 overflow-hidden"
            >
              {/* Ambient glow */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-violet-500/10 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-violet-500/10 rounded-full blur-[100px] pointer-events-none" />

              <div className="relative p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
                {/* Info */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs font-semibold text-yellow-300">Flagship</span>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20">
                      <Code className="w-3.5 h-3.5 text-violet-400" />
                      <span className="text-xs font-medium text-violet-300">AI Learning Platform</span>
                    </div>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold mb-3">
                    <span className="text-white">Click</span>
                    <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">4AI</span>
                  </h3>

                  <p className="text-slate-400 mb-6 leading-relaxed">
                    Master AI & Machine Learning through hands-on coding challenges.
                    Bridge the gap between theory and practice with 500+ problems and real-time code execution.
                  </p>

                  {/* Feature pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {[
                      { icon: Code, label: '500+ Problems' },
                      { icon: GraduationCap, label: '6 Tracks' },
                      { icon: Play, label: 'Monaco Editor' },
                      { icon: Trophy, label: 'Gamification' },
                      { icon: Target, label: 'Progress Tracking' },
                    ].map((f, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/10 border border-violet-500/15 text-xs text-violet-300 font-medium">
                        <f.icon className="w-3 h-3" />
                        {f.label}
                      </span>
                    ))}
                  </div>

                  <a
                    href="https://click4ai.perfionixai.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-400 hover:to-purple-500 active:scale-95 transition-all duration-300 shadow-lg shadow-violet-500/20"
                  >
                    <Rocket className="w-4 h-4" />
                    Explore Click4AI
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

                {/* Visual side (only on larger cards) */}
                <div className="hidden md:flex flex-col items-center justify-center w-56 shrink-0">
                  {/* Learning Path Mini */}
                  <div className="flex flex-col items-center gap-3 mb-6">
                    {[
                      { icon: Code, label: 'Learn' },
                      { icon: Play, label: 'Code' },
                      { icon: Trophy, label: 'Master' },
                    ].map((step, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/20 flex items-center justify-center">
                          <step.icon className="w-5 h-5 text-violet-400" />
                        </div>
                        <span className="text-sm text-slate-400 w-14">{step.label}</span>
                      </div>
                    ))}
                  </div>
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 w-full">
                    {[
                      { value: '500+', label: 'Problems' },
                      { value: '6', label: 'Tracks' },
                    ].map((s, i) => (
                      <div key={i} className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/5">
                        <div className="text-lg font-bold text-violet-400">{s.value}</div>
                        <div className="text-[10px] text-slate-500">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ── DocNavigator (1 col) ── */}
            <motion.div
              id="docnavigator"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -8 }}
              className="scroll-mt-28 group relative rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/40 backdrop-blur-xl border border-white/[0.06] hover:border-emerald-500/30 transition-all duration-500 overflow-hidden"
            >
              {/* Ambient glow */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[250px] h-[250px] bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none" />

              <div className="relative p-8 md:p-10 flex flex-col h-full">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-5 w-fit">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-xs font-medium text-emerald-300">Documentation AI</span>
                </div>

                {/* Icon */}
                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/20 flex items-center justify-center mb-5">
                  <Image
                    src="/DocNavigator.png"
                    alt="DocNavigator AI"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mb-3">
                  <span className="text-white">Doc</span>
                  <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Navigator</span>
                </h3>

                <p className="text-slate-400 text-sm mb-5 leading-relaxed flex-1">
                  Turn any documentation website into a smart AI knowledge base.
                  Ask in natural language and get instant answers with source links.
                </p>

                {/* Feature pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    { icon: Globe, label: 'Universal Crawler' },
                    { icon: Database, label: 'Smart Embeddings' },
                    { icon: Sparkles, label: 'RAG Powered' },
                  ].map((f, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/15 text-xs text-emerald-300 font-medium">
                      <f.icon className="w-3 h-3" />
                      {f.label}
                    </span>
                  ))}
                </div>

                <a
                  href="https://docnavigator.perfionixai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 active:scale-95 transition-all duration-300 shadow-lg shadow-emerald-500/20 w-full justify-center"
                >
                  <Rocket className="w-4 h-4" />
                  Try DocNavigator
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>

            {/* ── Friday (1 col) ── */}
            <motion.div
              id="friday"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              whileHover={{ y: -8 }}
              className="scroll-mt-28 group relative rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/40 backdrop-blur-xl border border-white/[0.06] hover:border-orange-500/30 transition-all duration-500 overflow-hidden"
            >
              {/* Ambient glow */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-orange-500/10 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute top-0 left-0 w-[250px] h-[250px] bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />

              <div className="relative p-8 md:p-10 flex flex-col h-full">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 mb-5 w-fit">
                  <Mic className="w-3.5 h-3.5 text-orange-400" />
                  <span className="text-xs font-medium text-orange-300">Voice AI</span>
                </div>

                {/* Voice Visualizer Icon */}
                <div className="relative mb-5">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/20 flex items-center justify-center"
                  >
                    <Mic className="w-8 h-8 text-orange-400" />
                  </motion.div>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mb-3">
                  <span className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">Friday</span>
                </h3>

                <p className="text-slate-400 text-sm mb-5 leading-relaxed flex-1">
                  Your Intelligent Hindi Voice Companion. Advanced AI voice assistant bringing
                  the futuristic essence of JARVIS to life with multilingual support.
                </p>

                {/* Language pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Hindi', 'English', 'Regional'].map((lang) => (
                    <span key={lang} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 border border-orange-500/15 text-xs text-orange-300 font-medium">
                      <Languages className="w-3 h-3" />
                      {lang}
                    </span>
                  ))}
                </div>

                <a
                  href="https://voicebot.perfionixai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 active:scale-95 transition-all duration-300 shadow-lg shadow-orange-500/20 w-full justify-center"
                >
                  <Mic className="w-4 h-4" />
                  Talk to Friday
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>

            {/* ── RenewForecast (2 cols wide) ── */}
            <motion.div
              id="renewforecast"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -8 }}
              className="scroll-mt-28 lg:col-span-2 group relative rounded-3xl bg-gradient-to-br from-slate-900/90 to-slate-800/40 backdrop-blur-xl border border-white/[0.06] hover:border-green-500/30 transition-all duration-500 overflow-hidden"
            >
              {/* Ambient glow */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-green-500/10 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-green-500/10 rounded-full blur-[100px] pointer-events-none" />

              <div className="relative p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
                {/* Info */}
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-5">
                    <Sun className="w-3.5 h-3.5 text-green-400" />
                    <span className="text-xs font-medium text-green-300">Renewable Energy AI</span>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold mb-3">
                    <span className="bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">RenewForecast</span>
                  </h3>

                  <p className="text-slate-400 mb-6 leading-relaxed">
                    AI-powered forecasting system for solar and wind power plants.
                    Predict, monitor, and optimize renewable energy generation with real-time weather data.
                  </p>

                  {/* Energy Type Pills */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/15 text-xs text-yellow-300 font-medium">
                      <Sun className="w-3 h-3" /> Solar Ready
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/15 text-xs text-cyan-300 font-medium">
                      <Wind className="w-3 h-3" /> Wind Ready
                    </span>
                  </div>

                  {/* Feature pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {[
                      { icon: Cloud, label: 'Weather Integration' },
                      { icon: Brain, label: 'AI Predictions' },
                      { icon: LineChart, label: 'Dashboard' },
                      { icon: AlertTriangle, label: 'Alerts' },
                      { icon: Clock, label: 'Hourly Forecasts' },
                    ].map((f, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/15 text-xs text-green-300 font-medium">
                        <f.icon className="w-3 h-3" />
                        {f.label}
                      </span>
                    ))}
                  </div>

                  <a
                    href="http://renewforecast.perfionixai.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-400 hover:to-teal-500 active:scale-95 transition-all duration-300 shadow-lg shadow-green-500/20"
                  >
                    <Rocket className="w-4 h-4" />
                    Try RenewForecast
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

                {/* Visual side */}
                <div className="hidden md:flex flex-col items-center justify-center w-56 shrink-0 gap-4">
                  {/* Energy icons */}
                  <div className="flex gap-4">
                    <motion.div
                      animate={{ rotate: [0, 10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/20 flex items-center justify-center"
                    >
                      <Sun className="w-8 h-8 text-yellow-400" />
                    </motion.div>
                    <motion.div
                      animate={{ rotate: [0, -360] }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                      className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center"
                    >
                      <Wind className="w-8 h-8 text-cyan-400" />
                    </motion.div>
                  </div>
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 w-full">
                    {[
                      { value: '99%', label: 'Accuracy' },
                      { value: '24/7', label: 'Monitoring' },
                    ].map((s, i) => (
                      <div key={i} className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/5">
                        <div className="text-lg font-bold text-green-400">{s.value}</div>
                        <div className="text-[10px] text-slate-500">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════
            FOOTER SECTIONS
        ═══════════════════════════════════════════════════════════════════════════ */}

        {/* Security Banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-purple-500/10 to-pink-500/10 pointer-events-none" />
            <div className="absolute inset-[1px] bg-[#0a0a0f]/95 rounded-3xl pointer-events-none" />

            <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-purple-500/20 flex items-center justify-center shrink-0">
                  <Shield className="w-8 h-8 text-orange-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">Privacy-First Architecture</h3>
                  <p className="text-slate-400">All data processed locally. Zero cloud dependency.</p>
                </div>
              </div>

              <div className="flex flex-wrap justify-center md:justify-end gap-3">
                <span className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm flex items-center gap-2">
                  <Lock className="w-4 h-4 text-orange-400" />
                  End-to-End Encrypted
                </span>
                <span className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  No Data Collection
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Coming Soon CTA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="relative inline-block mb-8">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/30 via-rose-500/30 to-orange-500/30 rounded-full blur-2xl pointer-events-none" />
              <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500/20 to-rose-500/20 border border-orange-500/30 flex items-center justify-center">
                <Layers className="w-12 h-12 text-orange-400" />
              </div>
            </div>

            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              More <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">Products</span> Coming
            </h3>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              We&apos;re building the next generation of AI tools. Partner with us to bring your ideas to life.
            </p>

            <Link
              href="/collaboration"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 sm:px-10 sm:py-5 rounded-2xl font-semibold text-white bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 transition-all duration-300 shadow-xl shadow-orange-500/25 hover:-translate-y-1 w-full sm:w-auto"
            >
              Partner With Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ProductsList
