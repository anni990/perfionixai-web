'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import {
  MessageSquare,
  FileSearch,
  BarChart3,
  CheckSquare,
  StickyNote,
  Bell,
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
  BookOpen
} from 'lucide-react'

const ProductsList = () => {
  return (
    <section className="relative bg-[#050507] overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10">
        {/* ═══════════════════════════════════════════════════════════════════════════
            PRODUCT 1: AICODEPRACTITIONER
        ═══════════════════════════════════════════════════════════════════════════ */}
        <div id="aicodepractitioner" className="relative py-24 overflow-hidden scroll-mt-20">
          {/* Floating Gradient Orb */}
          <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-gradient-to-bl from-violet-500/10 via-purple-500/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Product Header */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
              {/* Left: Product Info */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-semibold text-yellow-300">Flagship Product</span>
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20">
                    <Code className="w-4 h-4 text-violet-400" />
                    <span className="text-sm font-medium text-violet-300">AI Learning Platform</span>
                  </div>
                </div>

                <h2 className="text-5xl md:text-6xl font-bold mb-6">
                  <span className="text-white">AICode</span>
                  <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">Practitioner</span>
                </h2>

                <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                  Master AI & Machine Learning through hands-on coding challenges.
                  Bridge the gap between theory and practice with 500+ problems and real-time code execution.
                </p>

                {/* Stats Inline */}
                <div className="flex flex-wrap gap-6 mb-8">
                  {[
                    { value: '500+', label: 'Problems' },
                    { value: '6', label: 'Tracks' },
                    { value: 'Live', label: 'Execution' },
                  ].map((stat, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-3xl font-bold text-violet-400">{stat.value}</div>
                      <div className="text-sm text-slate-500">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="relative z-20 flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <a
                    href="https://aicp.perfionixai.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-400 hover:to-purple-500 active:scale-95 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:-translate-y-1"
                  >
                    <Rocket className="w-5 h-5" />
                    Explore AICP
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 rounded-2xl font-semibold text-white border border-white/10 hover:bg-white/5 active:scale-95 transition-all duration-300"
                  >
                    Request Demo
                  </Link>
                </div>
              </motion.div>

              {/* Right: Visual */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-violet-500/20 to-purple-500/20 rounded-[40px] blur-2xl pointer-events-none" />
                <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-xl rounded-[32px] border border-white/10 p-8">
                  {/* Learning Path Visual */}
                  <div className="flex items-center justify-center gap-3 mb-8">
                    {[
                      { icon: BookOpen, label: 'Learn' },
                      { icon: Code, label: 'Code' },
                      { icon: Play, label: 'Run' },
                      { icon: Trophy, label: 'Master' },
                    ].map((step, idx) => (
                      <div key={idx} className="flex items-center">
                        <div className="text-center">
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/20 flex items-center justify-center mb-2 mx-auto">
                            <step.icon className="w-6 h-6 text-violet-400" />
                          </div>
                          <span className="text-xs text-slate-400">{step.label}</span>
                        </div>
                        {idx < 3 && <ArrowRight className="w-4 h-4 text-slate-600 mx-2" />}
                      </div>
                    ))}
                  </div>

                  {/* Code Icon */}
                  <div className="flex items-center justify-center">
                    <div className="relative w-28 h-28">
                      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/30 to-purple-500/30 rounded-2xl blur-lg" />
                      <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/20 flex items-center justify-center">
                        <Code className="w-14 h-14 text-violet-400" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Features Grid */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
            >
              {[
                { icon: Code, title: '500+ Problems', desc: 'Python to Deep Learning' },
                { icon: GraduationCap, title: '6 Learning Tracks', desc: 'Structured journey' },
                { icon: Play, title: 'Monaco Editor', desc: 'Real-time execution' },
                { icon: Trophy, title: 'Gamification', desc: 'XP, levels & streaks' },
                { icon: Target, title: 'Progress Tracking', desc: 'Skill analytics' },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="group p-5 rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-800/30 border border-white/5 hover:border-violet-500/30 transition-all duration-300"
                >
                  <feature.icon className="w-7 h-7 text-violet-400 mb-3" />
                  <h4 className="text-white font-semibold mb-1 text-sm">{feature.title}</h4>
                  <p className="text-xs text-slate-500">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════
            PRODUCT 2: DOCNAVIGATOR AI
        ═══════════════════════════════════════════════════════════════════════════ */}
        <div id="docnavigator" className="relative py-24 overflow-hidden scroll-mt-20">
          {/* Floating Gradient Orb */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-emerald-500/10 via-cyan-500/5 to-transparent rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Product Header - Reversed Layout */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
              {/* Left: Visual */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative order-2 lg:order-1"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-[40px] blur-2xl pointer-events-none" />
                <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-xl rounded-[32px] border border-white/10 p-8">
                  {/* How it Works Visual */}
                  <div className="flex items-center justify-center gap-4 mb-8">
                    {[
                      { icon: Globe, label: 'Crawl' },
                      { icon: Database, label: 'Embed' },
                      { icon: Search, label: 'Query' },
                      { icon: Sparkles, label: 'Answer' },
                    ].map((step, idx) => (
                      <div key={idx} className="flex items-center">
                        <div className="text-center">
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/20 flex items-center justify-center mb-2 mx-auto">
                            <step.icon className="w-6 h-6 text-emerald-400" />
                          </div>
                          <span className="text-xs text-slate-400">{step.label}</span>
                        </div>
                        {idx < 3 && <ArrowRight className="w-4 h-4 text-slate-600 mx-2" />}
                      </div>
                    ))}
                  </div>

                  {/* Logo */}
                  <div className="flex items-center justify-center">
                    <div className="relative w-28 h-28">
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 rounded-2xl blur-lg" />
                      <div className="relative w-full h-full rounded-2xl bg-slate-800/50 border border-emerald-500/20 p-3 overflow-hidden">
                        <Image
                          src="/DocNavigator.png"
                          alt="DocNavigator AI"
                          width={112}
                          height={112}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right: Product Info */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-1 lg:order-2"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-medium text-emerald-300">Documentation AI</span>
                </div>

                <h2 className="text-5xl md:text-6xl font-bold mb-6">
                  <span className="text-white">Doc</span>
                  <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Navigator</span>
                </h2>

                <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                  Turn any documentation website into a smart AI knowledge base.
                  Ask questions in natural language and get instant, accurate answers with source links.
                </p>

                {/* Stats Inline */}
                <div className="flex flex-wrap gap-6 mb-8">
                  {[
                    { value: 'Any', label: 'Platform' },
                    { value: '10x', label: 'Faster' },
                    { value: '∞', label: 'Knowledge' },
                  ].map((stat, idx) => (
                    <div key={idx} className="text-center">
                      <div className="text-3xl font-bold text-emerald-400">{stat.value}</div>
                      <div className="text-sm text-slate-500">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="relative z-20">
                  <a
                    href="https://docnavigator.perfionixai.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 active:scale-95 transition-all duration-300 shadow-lg shadow-emerald-500/25 hover:-translate-y-1 w-full sm:w-auto"
                  >
                    <Rocket className="w-5 h-5" />
                    Try DocNavigator
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Features Bento */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {[
                { icon: Globe, title: 'Universal Crawler', desc: 'GitBook, ReadTheDocs, Docusaurus' },
                { icon: Database, title: 'Smart Embeddings', desc: 'Vector search ready' },
                { icon: Server, title: 'Background Jobs', desc: 'Async processing' },
                { icon: Sparkles, title: 'RAG Powered', desc: 'Contextual answers' },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="group p-6 rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-800/30 border border-white/5 hover:border-emerald-500/30 transition-all duration-300"
                >
                  <feature.icon className="w-8 h-8 text-emerald-400 mb-4" />
                  <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                  <p className="text-sm text-slate-500">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════
            PRODUCT 3: FRIDAY VOICE ASSISTANT
        ═══════════════════════════════════════════════════════════════════════════ */}
        <div id="friday" className="relative py-24 overflow-hidden scroll-mt-20">
          {/* Floating Gradient Orb */}
          <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-gradient-to-bl from-orange-500/10 via-red-500/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Product Header */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
              {/* Left: Product Info */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
                  <Mic className="w-4 h-4 text-orange-400" />
                  <span className="text-sm font-medium text-orange-300">Voice AI</span>
                </div>

                <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">Friday</span>
                </h2>

                <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                  Your Intelligent Hindi Voice Companion. Advanced AI voice assistant bringing
                  the futuristic essence of JARVIS to life with multilingual support.
                </p>

                {/* Language Pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {['Hindi', 'English', 'Regional'].map((lang) => (
                    <span key={lang} className="px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-300 text-sm font-medium">
                      {lang}
                    </span>
                  ))}
                </div>

                <div className="relative z-20">
                  <a
                    href="https://voicebot.perfionixai.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 active:scale-95 transition-all duration-300 shadow-lg shadow-orange-500/25 hover:-translate-y-1 w-full sm:w-auto"
                  >
                    <Mic className="w-5 h-5" />
                    Talk to Friday
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>

              {/* Right: Visual */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-[40px] blur-2xl pointer-events-none" />
                <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-xl rounded-[32px] border border-white/10 p-8 md:p-12">
                  {/* Voice Visualizer */}
                  <div className="flex items-center justify-center mb-8">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 to-red-500/30 rounded-full blur-2xl animate-pulse" />
                      <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500/30 to-red-500/30 flex items-center justify-center">
                          <Mic className="w-10 h-10 text-orange-400" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: '10+', label: 'Languages' },
                      { value: '<1s', label: 'Response' },
                      { value: '100%', label: 'Context' },
                      { value: '24/7', label: 'Ready' },
                    ].map((stat, idx) => (
                      <div key={idx} className="text-center p-4 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-2xl font-bold text-orange-400">{stat.value}</div>
                        <div className="text-xs text-slate-500">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {[
                { icon: Mic, title: 'Real-Time Voice', desc: 'Ultra-low latency' },
                { icon: Brain, title: 'Context-Aware', desc: 'Remembers conversations' },
                { icon: Languages, title: 'Multilingual', desc: '10+ languages' },
                { icon: Settings, title: 'Customizable', desc: 'Personality settings' },
                { icon: RefreshCw, title: 'Reliable', desc: 'Fallback system' },
                { icon: ShieldCheck, title: 'Private', desc: 'Secure by design' },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="group p-5 rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-800/30 border border-white/5 hover:border-orange-500/30 transition-all duration-300"
                >
                  <feature.icon className="w-7 h-7 text-orange-400 mb-3" />
                  <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                  <p className="text-sm text-slate-500">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════════
            PRODUCT 4: RENEWFORECAST
        ═══════════════════════════════════════════════════════════════════════════ */}
        <div id="renewforecast" className="relative py-24 overflow-hidden scroll-mt-20">
          {/* Floating Gradient Orb */}
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-green-500/10 via-teal-500/5 to-transparent rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Product Header - Reversed */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
              {/* Left: Visual */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative order-2 lg:order-1"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-[40px] blur-2xl pointer-events-none" />
                <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-xl rounded-[32px] border border-white/10 p-8">
                  {/* Energy Icons */}
                  <div className="flex items-center justify-center gap-8 mb-8">
                    <motion.div
                      animate={{ rotate: [0, 10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="w-20 h-20 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/20 flex items-center justify-center"
                    >
                      <Sun className="w-10 h-10 text-yellow-400" />
                    </motion.div>
                    <motion.div
                      animate={{ rotate: [0, -360] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center"
                    >
                      <Wind className="w-10 h-10 text-cyan-400" />
                    </motion.div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: '99%', label: 'Accuracy' },
                      { value: '24/7', label: 'Monitoring' },
                      { value: 'Real-Time', label: 'Weather' },
                      { value: 'AI', label: 'Powered' },
                    ].map((stat, idx) => (
                      <div key={idx} className="text-center p-4 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-xl font-bold text-green-400">{stat.value}</div>
                        <div className="text-xs text-slate-500">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right: Product Info */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="order-1 lg:order-2"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
                  <Sun className="w-4 h-4 text-green-400" />
                  <span className="text-sm font-medium text-green-300">Renewable Energy AI</span>
                </div>

                <h2 className="text-5xl md:text-6xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">RenewForecast</span>
                </h2>

                <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                  AI-powered forecasting system for solar and wind power plants.
                  Predict, monitor, and optimize renewable energy generation with real-time weather data.
                </p>

                {/* Energy Type Pills */}
                <div className="flex flex-wrap gap-3 mb-8">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-sm font-medium">
                    <Sun className="w-4 h-4" /> Solar Ready
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm font-medium">
                    <Wind className="w-4 h-4" /> Wind Ready
                  </span>
                </div>

                <div className="relative z-20">
                  <a
                    href="http://renewforecast.perfionixai.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-400 hover:to-teal-500 active:scale-95 transition-all duration-300 shadow-lg shadow-green-500/25 hover:-translate-y-1 w-full sm:w-auto"
                  >
                    <Rocket className="w-5 h-5" />
                    Try RenewForecast
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {[
                { icon: Cloud, title: 'Weather Integration', desc: 'Real-time data' },
                { icon: Brain, title: 'AI Predictions', desc: 'ML-powered forecasts' },
                { icon: LineChart, title: 'Dashboard', desc: 'Interactive charts' },
                { icon: AlertTriangle, title: 'Alerts', desc: 'Threshold monitoring' },
                { icon: Clock, title: 'Hourly Forecasts', desc: 'Short & long term' },
                { icon: History, title: 'Historical', desc: 'Performance tracking' },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="group p-5 rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-800/30 border border-white/5 hover:border-green-500/30 transition-all duration-300"
                >
                  <feature.icon className="w-7 h-7 text-green-400 mb-3" />
                  <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                  <p className="text-sm text-slate-500">{feature.desc}</p>
                </motion.div>
              ))}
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
            className="relative rounded-[32px] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-purple-500/10 to-pink-500/10 pointer-events-none" />
            <div className="absolute inset-[1px] bg-[#0a0a0f]/95 rounded-[32px] pointer-events-none" />

            <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-purple-500/20 flex items-center justify-center">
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
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-orange-500/30 rounded-full blur-2xl pointer-events-none" />
              <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center">
                <Layers className="w-12 h-12 text-purple-400" />
              </div>
            </div>

            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
              More <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Products</span> Coming
            </h3>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
              We're building the next generation of AI tools. Partner with us to bring your ideas to life.
            </p>

            <Link
              href="/collaboration"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 sm:px-10 sm:py-5 rounded-2xl font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 transition-all duration-300 shadow-xl shadow-purple-500/25 hover:-translate-y-1 w-full sm:w-auto"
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
