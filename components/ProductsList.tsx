'use client'

import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef, useState, useCallback } from 'react'
import {
  Shield,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Lock,
  Rocket,
  Star,
  Globe,
  Database,
  Sparkles,
  Mic,
  Brain,
  Languages,
  ShieldCheck,
  Sun,
  Wind,
  Cloud,
  LineChart,
  AlertTriangle,
  Clock,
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
  FileSearch,
  LayoutDashboard,
  ListChecks,
  StickyNote,
  ChevronRight,
} from 'lucide-react'

// ─── Product navigation data ─────────────────────────────────────────────────
const productNav = [
  { name: 'Laplacian', id: 'laplacian', color: '#3b82f6', icon: Layers },
  { name: 'Covexis AI', id: 'covexis', color: '#f97316', icon: Landmark },
  { name: 'Click4AI', id: 'click4ai', color: '#8b5cf6', icon: Code },
  { name: 'DocNavigator', id: 'docnavigator', color: '#10b981', icon: Sparkles },
  { name: 'Friday', id: 'friday', color: '#f97316', icon: Mic },
  { name: 'RenewForecast', id: 'renewforecast', color: '#22c55e', icon: Sun },
]

// ─── Sticky Navigation Bar ──────────────────────────────────────────────────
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
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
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

// ─── Animation Variants ─────────────────────────────────────────────────────
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const } },
}

// ─── Animated counter ───────────────────────────────────────────────────────
const AnimatedStat = ({ value, label, color }: { value: string; label: string; color: string }) => (
  <motion.div
    variants={fadeUp}
    className="text-center p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-colors"
  >
    <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color }}>{value}</div>
    <div className="text-[11px] text-slate-500 uppercase tracking-wider font-medium">{label}</div>
  </motion.div>
)

// ─── Floating Orb ───────────────────────────────────────────────────────────
const FloatingOrb = ({ color, size, x, y, delay }: { color: string; size: number; x: string; y: string; delay: number }) => (
  <motion.div
    animate={{ y: [0, -20, 0], x: [0, 10, 0], scale: [1, 1.1, 1] }}
    transition={{ duration: 6 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    className="absolute rounded-full pointer-events-none"
    style={{
      width: size,
      height: size,
      left: x,
      top: y,
      background: `radial-gradient(circle, ${color}20 0%, transparent 70%)`,
      filter: `blur(${size / 3}px)`,
    }}
  />
)

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
const ProductsList = () => {
  const [activeProduct, setActiveProduct] = useState('laplacian')
  const sectionRefs = useRef<Record<string, IntersectionObserverEntry | null>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          sectionRefs.current[entry.target.id] = entry
        })
        let maxRatio = 0
        let maxId = 'laplacian'
        Object.entries(sectionRefs.current).forEach(([id, entry]) => {
          if (entry && entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio
            maxId = id
          }
        })
        if (maxRatio > 0) setActiveProduct(maxId)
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
      {/* Global ambient grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <StickyProductNav activeId={activeProduct} />

      <div className="relative z-10">

        {/* ═══════════════════════════════════════════════════════════════════════
            1. LAPLACIAN — Immersive Hero Spotlight
        ═══════════════════════════════════════════════════════════════════════ */}
        <div id="laplacian" className="relative py-32 overflow-hidden scroll-mt-24">
          {/* Multi-layered ambient */}
          <FloatingOrb color="#3b82f6" size={800} x="50%" y="50%" delay={0} />
          <FloatingOrb color="#6366f1" size={400} x="20%" y="30%" delay={2} />
          <FloatingOrb color="#8b5cf6" size={300} x="75%" y="60%" delay={4} />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            {/* Top section — Badge + Title */}
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block mb-8"
              >
                <div className="relative">
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -inset-1 bg-gradient-to-r from-blue-500/40 to-indigo-500/40 rounded-full blur-lg"
                  />
                  <div className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a0a0f]/80 border border-blue-500/30 backdrop-blur-xl">
                    <Star className="w-4 h-4 text-blue-400 fill-blue-400" />
                    <span className="text-sm font-semibold text-blue-300">Featured Product</span>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
                    </span>
                  </div>
                </div>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-6xl md:text-8xl font-bold mb-6 tracking-tight"
              >
                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
                  Laplacian
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
              >
                Your complete AI workspace — Smart Chat, Document Intelligence, Data Visualization,
                Task Management &amp; more, powered by LLM and RAG technology.
              </motion.p>
            </div>

            {/* Feature Bento — 3 cols asymmetric */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 mb-14"
            >
              {/* Large featured card */}
              <motion.div
                variants={fadeUp}
                whileHover={{ y: -6, scale: 1.01 }}
                className="col-span-2 md:col-span-1 md:row-span-2 group relative rounded-3xl p-7 bg-gradient-to-br from-blue-500/[0.12] to-indigo-500/[0.06] border border-blue-500/20 hover:border-blue-400/40 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-[60px] group-hover:bg-blue-500/20 transition-all pointer-events-none" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/30 to-indigo-500/30 border border-blue-500/20 flex items-center justify-center mb-5">
                    <Brain className="w-7 h-7 text-blue-400" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">Smart Chat</h4>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">AI-powered conversations with context awareness. Ask anything, get intelligent answers backed by cutting-edge language models.</p>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] text-blue-300 font-medium">LLM Powered</span>
                    <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] text-blue-300 font-medium">Contextual</span>
                  </div>
                </div>
              </motion.div>

              {/* Smaller cards */}
              {[
                { icon: FileSearch, title: 'DocIQ', desc: 'Document intelligence & understanding', tag: 'RAG' },
                { icon: LayoutDashboard, title: 'VizIQ', desc: 'Beautiful data visualization', tag: 'Charts' },
                { icon: ListChecks, title: 'Smart Tasks', desc: 'Intelligent task management', tag: 'Productivity' },
                { icon: StickyNote, title: 'Notes', desc: 'AI-enhanced note-taking', tag: 'Capture' },
              ].map((f, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  whileHover={{ y: -5 }}
                  className="group relative rounded-2xl p-5 bg-gradient-to-br from-slate-900/80 to-slate-800/30 border border-white/[0.06] hover:border-blue-500/25 transition-all duration-400 overflow-hidden"
                >
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all pointer-events-none" />
                  <f.icon className="w-6 h-6 text-blue-400 mb-3 relative z-10" />
                  <h4 className="text-white font-semibold mb-1 relative z-10">{f.title}</h4>
                  <p className="text-xs text-slate-500 mb-3 relative z-10">{f.desc}</p>
                  <span className="px-2 py-0.5 rounded-md bg-blue-500/10 text-[10px] text-blue-400 font-medium relative z-10">{f.tag}</span>
                </motion.div>
              ))}

            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex items-center justify-center"
            >
              <a
                href="https://laplacian.perfionixai.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-10 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 active:scale-[0.97] transition-all duration-300 shadow-xl shadow-blue-500/25 hover:-translate-y-1"
              >
                <Rocket className="w-5 h-5" />
                Explore Laplacian
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════
            DIVIDER
        ═══════════════════════════════════════════════════════════════════════ */}
        <div className="max-w-5xl mx-auto px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════
            2. COVEXIS AI — Side-by-Side Cinematic
        ═══════════════════════════════════════════════════════════════════════ */}
        <div id="covexis" className="relative py-28 overflow-hidden scroll-mt-24">
          <FloatingOrb color="#f97316" size={600} x="60%" y="40%" delay={1} />
          <FloatingOrb color="#f43f5e" size={350} x="15%" y="60%" delay={3} />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left — Info */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
                  <Star className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
                  <span className="text-xs font-semibold text-orange-300">New Launch</span>
                  <span className="relative flex h-2 w-2 ml-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
                  </span>
                </div>

                <h2 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
                  <span className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-400 bg-clip-text text-transparent">Covexis</span>
                  <span className="text-white"> AI</span>
                </h2>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
                  <Landmark className="w-3.5 h-3.5 text-orange-400" />
                  <span className="text-xs font-medium text-orange-300">Financial Technology AI</span>
                </div>

                <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                  Your intelligent financial technology companion. Empowering smarter financial decisions
                  with AI-driven insights, analytics, and intelligent automation.
                </p>

                <div className="mb-8">
                  <a
                    href="https://covexisai.perfionixai.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-orange-500 to-rose-600 hover:from-orange-400 hover:to-rose-500 active:scale-[0.97] transition-all duration-300 shadow-lg shadow-orange-500/25 hover:-translate-y-1"
                  >
                    <Rocket className="w-5 h-5" />
                    Explore Covexis AI
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>

              {/* Right — Feature Grid */}
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { icon: TrendingUp, title: 'Smart Analytics', desc: 'AI-driven financial insights', accent: 'orange' },
                  { icon: Bot, title: 'AI Assistant', desc: 'Intelligent conversations', accent: 'rose' },
                  { icon: PieChart, title: 'Portfolio Insights', desc: 'Data visualization', accent: 'amber' },
                  { icon: ShieldCheck, title: 'Secure & Private', desc: 'Enterprise-grade security', accent: 'emerald' },
                  { icon: Wallet, title: 'FinTech Solutions', desc: 'Modern financial tools', accent: 'orange' },
                  { icon: BarChart3, title: 'Real-Time Data', desc: 'Live market intelligence', accent: 'rose' },
                ].map((f, idx) => {
                  const colors: Record<string, string> = {
                    orange: '#f97316', rose: '#f43f5e', amber: '#f59e0b', emerald: '#10b981'
                  }
                  const c = colors[f.accent] || '#f97316'
                  return (
                    <motion.div
                      key={idx}
                      variants={fadeUp}
                      whileHover={{ y: -6, scale: 1.02 }}
                      className="group relative p-5 rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-800/30 border border-white/[0.06] hover:border-orange-500/25 transition-all duration-400 overflow-hidden"
                    >
                      <div
                        className="absolute -top-8 -right-8 w-20 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                        style={{ backgroundColor: c + '15' }}
                      />
                      <f.icon className="w-7 h-7 mb-3" style={{ color: c }} />
                      <h4 className="text-white font-semibold mb-1">{f.title}</h4>
                      <p className="text-xs text-slate-500">{f.desc}</p>
                    </motion.div>
                  )
                })}
              </motion.div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════
            DIVIDER
        ═══════════════════════════════════════════════════════════════════════ */}
        <div className="max-w-5xl mx-auto px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════
            3-6. PRODUCT GRID — Immersive Asymmetric Bento
            Row 1: Click4AI (full width hero card)
            Row 2: DocNavigator (wide) | Friday (tall)
            Row 3: RenewForecast (full width)
        ═══════════════════════════════════════════════════════════════════════ */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-8">

          {/* ── Click4AI — Full-width hero card ── */}
          <motion.div
            id="click4ai"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28 group relative rounded-[2rem] bg-gradient-to-br from-slate-900/90 to-slate-800/40 backdrop-blur-xl border border-white/[0.06] hover:border-violet-500/30 transition-all duration-500 overflow-hidden"
          >
            {/* Ambient */}
            <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-violet-500/10 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-violet-500/8 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative p-8 md:p-12 flex flex-col lg:flex-row gap-10 items-start">
              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-semibold text-yellow-300">Flagship</span>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20">
                    <Code className="w-3.5 h-3.5 text-violet-400" />
                    <span className="text-xs font-medium text-violet-300">AI Learning Platform</span>
                  </div>
                </div>

                <h3 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                  <span className="text-white">Click</span>
                  <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">4AI</span>
                </h3>

                <p className="text-lg text-slate-400 mb-8 leading-relaxed max-w-xl">
                  Master AI &amp; Machine Learning through hands-on coding challenges.
                  Bridge the gap between theory and practice with 500+ problems and real-time code execution.
                </p>

                {/* Feature pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {[
                    { icon: Code, label: '500+ Problems' },
                    { icon: GraduationCap, label: '6 Tracks' },
                    { icon: Play, label: 'Monaco Editor' },
                    { icon: Trophy, label: 'Gamification' },
                    { icon: Target, label: 'Progress Tracking' },
                  ].map((f, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-500/10 border border-violet-500/15 text-xs text-violet-300 font-medium hover:bg-violet-500/15 hover:border-violet-500/25 transition-colors">
                      <f.icon className="w-3.5 h-3.5" />
                      {f.label}
                    </span>
                  ))}
                </div>

                <a
                  href="https://click4ai.perfionixai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-400 hover:to-purple-500 active:scale-[0.97] transition-all duration-300 shadow-lg shadow-violet-500/20 hover:-translate-y-0.5"
                >
                  <Rocket className="w-5 h-5" />
                  Explore Click4AI
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>

              {/* Right visual — Learning Journey */}
              <div className="hidden lg:flex flex-col items-center justify-center w-72 shrink-0">
                <div className="relative w-full">
                  {/* Journey steps */}
                  <div className="space-y-4 mb-8">
                    {[
                      { icon: Code, label: 'Learn Concepts', sub: 'Theory & fundamentals' },
                      { icon: Play, label: 'Write Code', sub: 'Hands-on practice' },
                      { icon: Trophy, label: 'Master Skills', sub: 'Build expertise' },
                    ].map((step, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + idx * 0.15 }}
                        className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/20 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/20 flex items-center justify-center shrink-0">
                          <step.icon className="w-5 h-5 text-violet-400" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">{step.label}</div>
                          <div className="text-[11px] text-slate-500">{step.sub}</div>
                        </div>
                        {idx < 2 && (
                          <ChevronRight className="w-4 h-4 text-violet-500/40 ml-auto" />
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: '500+', label: 'Problems' },
                      { value: '6', label: 'Tracks' },
                      { value: '10K+', label: 'Users' },
                    ].map((s, i) => (
                      <div key={i} className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <div className="text-lg font-bold text-violet-400">{s.value}</div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider">{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Row 2: DocNavigator + Friday ── */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* DocNavigator — 3 cols */}
            <motion.div
              id="docnavigator"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="scroll-mt-28 lg:col-span-3 group relative rounded-[2rem] bg-gradient-to-br from-slate-900/90 to-slate-800/40 backdrop-blur-xl border border-white/[0.06] hover:border-emerald-500/30 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-emerald-500/8 to-cyan-500/4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-500/8 rounded-full blur-[100px] pointer-events-none" />

              <div className="relative p-8 md:p-10">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-xs font-medium text-emerald-300">Documentation AI</span>
                    </div>

                    <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/20 flex items-center justify-center mb-5">
                      <Image src="/DocNavigator.png" alt="DocNavigator AI" width={40} height={40} className="object-contain" />
                    </div>

                    <h3 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">
                      <span className="text-white">Doc</span>
                      <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Navigator</span>
                    </h3>

                    <p className="text-slate-400 mb-6 leading-relaxed">
                      Turn any documentation website into a smart AI knowledge base.
                      Ask in natural language and get instant answers with source links.
                    </p>

                    <div className="flex flex-wrap gap-2 mb-7">
                      {[
                        { icon: Globe, label: 'Universal Crawler' },
                        { icon: Database, label: 'Smart Embeddings' },
                        { icon: Sparkles, label: 'RAG Powered' },
                      ].map((f, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/15 text-xs text-emerald-300 font-medium hover:bg-emerald-500/15 transition-colors">
                          <f.icon className="w-3.5 h-3.5" />
                          {f.label}
                        </span>
                      ))}
                    </div>

                    <a
                      href="https://docnavigator.perfionixai.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 active:scale-[0.97] transition-all duration-300 shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5"
                    >
                      <Rocket className="w-4 h-4" />
                      Try DocNavigator
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>

                  {/* Visual — How it works */}
                  <div className="hidden md:flex flex-col gap-3 w-52 shrink-0">
                    {[
                      { step: '01', label: 'Paste URL', desc: 'Any documentation site' },
                      { step: '02', label: 'AI Crawls', desc: 'Auto-indexes content' },
                      { step: '03', label: 'Ask Away', desc: 'Natural language Q&A' },
                    ].map((s, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-emerald-500/20 transition-colors"
                      >
                        <span className="text-2xl font-bold text-emerald-500/30 w-8 shrink-0">{s.step}</span>
                        <div>
                          <div className="text-sm font-semibold text-white">{s.label}</div>
                          <div className="text-[10px] text-slate-500">{s.desc}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Friday — 2 cols */}
            <motion.div
              id="friday"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="scroll-mt-28 lg:col-span-2 group relative rounded-[2rem] bg-gradient-to-br from-slate-900/90 to-slate-800/40 backdrop-blur-xl border border-white/[0.06] hover:border-orange-500/30 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-orange-500/8 to-red-500/4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute top-0 right-0 w-[250px] h-[250px] bg-orange-500/8 rounded-full blur-[80px] pointer-events-none" />

              <div className="relative p-8 md:p-10 flex flex-col h-full">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 mb-5 w-fit">
                  <Mic className="w-3.5 h-3.5 text-orange-400" />
                  <span className="text-xs font-medium text-orange-300">Voice AI</span>
                </div>

                {/* Animated Mic */}
                <div className="relative mb-6">
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/20 flex items-center justify-center"
                  >
                    <Mic className="w-10 h-10 text-orange-400" />
                  </motion.div>
                  {/* Sound wave rings */}
                  <motion.div
                    animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0 w-20 h-20 rounded-2xl border-2 border-orange-500/30 pointer-events-none"
                  />
                </div>

                <h3 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">
                  <span className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">Friday</span>
                </h3>

                <p className="text-slate-400 text-sm mb-6 leading-relaxed flex-1">
                  Your Intelligent Hindi Voice Companion. Advanced AI voice assistant bringing
                  the futuristic essence of JARVIS to life with multilingual support.
                </p>

                {/* Language pills */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {['Hindi', 'English', 'Regional'].map((lang) => (
                    <span key={lang} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500/10 border border-orange-500/15 text-xs text-orange-300 font-medium">
                      <Languages className="w-3.5 h-3.5" />
                      {lang}
                    </span>
                  ))}
                </div>

                <a
                  href="https://voicebot.perfionixai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 active:scale-[0.97] transition-all duration-300 shadow-lg shadow-orange-500/20 hover:-translate-y-0.5 w-full"
                >
                  <Mic className="w-4 h-4" />
                  Talk to Friday
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* ── RenewForecast — Full-width with split visual ── */}
          <motion.div
            id="renewforecast"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28 group relative rounded-[2rem] bg-gradient-to-br from-slate-900/90 to-slate-800/40 backdrop-blur-xl border border-white/[0.06] hover:border-green-500/30 transition-all duration-500 overflow-hidden"
          >
            <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-green-500/8 to-teal-500/4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-green-500/8 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative p-8 md:p-12 flex flex-col lg:flex-row gap-10 items-start">
              {/* Info */}
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 mb-5">
                  <Sun className="w-3.5 h-3.5 text-green-400" />
                  <span className="text-xs font-medium text-green-300">Renewable Energy AI</span>
                </div>

                <h3 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                  <span className="bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">RenewForecast</span>
                </h3>

                <p className="text-lg text-slate-400 mb-6 leading-relaxed max-w-xl">
                  AI-powered forecasting system for solar and wind power plants.
                  Predict, monitor, and optimize renewable energy generation with real-time weather data.
                </p>

                {/* Energy type pills */}
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-500/10 border border-yellow-500/15 text-sm text-yellow-300 font-medium">
                    <Sun className="w-4 h-4" /> Solar Ready
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/15 text-sm text-cyan-300 font-medium">
                    <Wind className="w-4 h-4" /> Wind Ready
                  </span>
                </div>

                {/* Feature pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {[
                    { icon: Cloud, label: 'Weather Integration' },
                    { icon: Brain, label: 'AI Predictions' },
                    { icon: LineChart, label: 'Dashboard' },
                    { icon: AlertTriangle, label: 'Alerts' },
                    { icon: Clock, label: 'Hourly Forecasts' },
                  ].map((f, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-green-500/10 border border-green-500/15 text-xs text-green-300 font-medium hover:bg-green-500/15 transition-colors">
                      <f.icon className="w-3.5 h-3.5" />
                      {f.label}
                    </span>
                  ))}
                </div>

                <a
                  href="http://renewforecast.perfionixai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-400 hover:to-teal-500 active:scale-[0.97] transition-all duration-300 shadow-lg shadow-green-500/20 hover:-translate-y-0.5"
                >
                  <Rocket className="w-5 h-5" />
                  Try RenewForecast
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>

              {/* Right visual — Energy dashboard mockup */}
              <div className="hidden lg:flex flex-col items-center justify-center w-72 shrink-0 gap-5">
                {/* Animated energy icons */}
                <div className="flex gap-5">
                  <motion.div
                    animate={{ rotate: [0, 15, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/20 flex items-center justify-center"
                  >
                    <Sun className="w-10 h-10 text-yellow-400" />
                  </motion.div>
                  <motion.div
                    animate={{ rotate: [0, -360] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                    className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center"
                  >
                    <Wind className="w-10 h-10 text-cyan-400" />
                  </motion.div>
                </div>

                {/* Stats grid */}
                <motion.div
                  variants={stagger}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid grid-cols-2 gap-3 w-full"
                >
                  <AnimatedStat value="99%" label="Accuracy" color="#4ade80" />
                  <AnimatedStat value="24/7" label="Monitoring" color="#22d3ee" />
                  <AnimatedStat value="50+" label="Plants" color="#facc15" />
                  <AnimatedStat value="1M+" label="Forecasts" color="#fb923c" />
                </motion.div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* ═══════════════════════════════════════════════════════════════════════
            FOOTER SECTIONS
        ═══════════════════════════════════════════════════════════════════════ */}

        {/* Security Banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[2rem] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/8 via-purple-500/8 to-orange-500/8 pointer-events-none" />
            <div className="absolute inset-[1px] bg-[#0a0a0f]/95 rounded-[2rem] pointer-events-none" />

            <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <motion.div
                  animate={{ rotate: [0, 5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center shrink-0"
                >
                  <Shield className="w-8 h-8 text-blue-400" />
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">Privacy-First Architecture</h3>
                  <p className="text-slate-400">All data processed locally. Zero cloud dependency.</p>
                </div>
              </div>

              <div className="flex flex-wrap justify-center md:justify-end gap-3">
                <span className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm flex items-center gap-2 hover:bg-white/8 transition-colors">
                  <Lock className="w-4 h-4 text-blue-400" />
                  End-to-End Encrypted
                </span>
                <span className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium text-sm flex items-center gap-2 hover:bg-white/8 transition-colors">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  No Data Collection
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Coming Soon CTA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="relative inline-block mb-8">
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -inset-6 bg-gradient-to-r from-orange-500/25 via-rose-500/25 to-orange-500/25 rounded-full blur-2xl pointer-events-none"
              />
              <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500/20 to-rose-500/20 border border-orange-500/30 flex items-center justify-center">
                <Layers className="w-12 h-12 text-orange-400" />
              </div>
            </div>

            <h3 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              More <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">Products</span> Coming
            </h3>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              We&apos;re building the next generation of AI tools. Partner with us to bring your ideas to life.
            </p>

            <Link
              href="/collaboration"
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl font-semibold text-white bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 transition-all duration-300 shadow-xl shadow-orange-500/25 hover:-translate-y-1 w-full sm:w-auto"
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
