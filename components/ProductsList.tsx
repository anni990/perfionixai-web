'use client'

import { motion, useScroll, useMotionValueEvent, Variants } from 'framer-motion'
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
   Sparkles,
   Mic,
   Brain,
   Languages,
   ShieldCheck,
   Sun,
   Wind,
   LineChart,
   Code,
   GraduationCap,
   Trophy,
   Play,
   FileSearch,
   LayoutDashboard,
   ListChecks,
   StickyNote,
   Zap,
   TrendingUp,
   Search,
} from 'lucide-react'

// Product navigation data
const productNav = [
   { name: 'Laplacian', id: 'laplacian', color: '#0047ab', icon: Layers },
   { name: 'Click4AI', id: 'click4ai', color: '#00bcd4', icon: Code },
   { name: 'DocNavigator', id: 'docnavigator', color: '#64748b', icon: Sparkles },
   { name: 'Friday', id: 'friday', icon: Mic, color: '#0047ab' },
   { name: 'RenewForecast', id: 'renewforecast', color: '#00bcd4', icon: Sun },
]

// Sticky Navigation Bar
const StickyProductNav = ({ activeId }: { activeId: string }) => {
   const [visible, setVisible] = useState(false)
   const [isHovered, setIsHovered] = useState(false)

   useEffect(() => {
      setVisible(true)
      const timer = setTimeout(() => {
         if (!isHovered) setVisible(false)
      }, 3000)
      return () => clearTimeout(timer)
   }, [activeId, isHovered])

   const scrollTo = useCallback((id: string) => {
      const el = document.getElementById(id)
      if (el) {
         const offset = 100
         const bodyRect = document.body.getBoundingClientRect().top
         const elementRect = el.getBoundingClientRect().top
         const elementPosition = elementRect - bodyRect
         const offsetPosition = elementPosition - offset

         window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
         })
      }
   }, [])

   return (
      <motion.div
         initial={{ opacity: 0, x: 20 }}
         animate={visible || isHovered ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
         transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
         className="fixed top-32 right-4 z-50 pointer-events-none hidden lg:block"
         onMouseEnter={() => setIsHovered(true)}
         onMouseLeave={() => setIsHovered(false)}
      >
         <div className="pointer-events-auto flex flex-col items-center gap-6 p-4 rounded-full bg-white/40 backdrop-blur-2xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.05)]">
            {productNav.map((product) => {
               const isActive = activeId === product.id
               return (
                  <button
                     key={product.id}
                     onClick={() => scrollTo(product.id)}
                     className="group relative flex items-center"
                  >
                     {/* Label (Tooltip style) */}
                     <span className={`absolute right-full mr-4 px-3 py-1.5 rounded-lg bg-slate-900 text-[10px] font-black text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none translate-x-2 group-hover:translate-x-0 shadow-xl`}>
                        {product.name}
                     </span>

                     <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-transparent text-slate-400 hover:text-slate-900 hover:bg-white/50'}`}>
                        <product.icon className="w-5 h-5" />
                     </div>
                  </button>
               )
            })}
         </div>
      </motion.div>
   )
}

// Animation Variants
const stagger: Variants = {
   hidden: { opacity: 0 },
   visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const fadeUp: Variants = {
   hidden: { opacity: 0, y: 30 },
   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

// Animated counter
const AnimatedStat = ({ value, label, color }: { value: string; label: string; color: string }) => (
   <motion.div
      variants={fadeUp}
      className="text-center p-5 rounded-xl bg-white border border-slate-100 shadow-sm hover:border-blue-100 hover:shadow-lg transition-all duration-300"
   >
      <div className="text-3xl font-extrabold mb-1" style={{ color }}>{value}</div>
      <div className="text-[10px] text-slate-400 uppercase tracking-[0.15em] font-bold">{label}</div>
   </motion.div>
)

// MAIN COMPONENT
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
            let maxId = activeProduct
            Object.entries(sectionRefs.current).forEach(([id, entry]) => {
               if (entry && entry.isIntersecting && entry.intersectionRatio > maxRatio) {
                  maxRatio = entry.intersectionRatio
                  maxId = id
               }
            })
            if (maxRatio > 0.1) setActiveProduct(maxId)
         },
         { threshold: [0.1, 0.5, 0.8], rootMargin: '-10% 0px -40% 0px' }
      )
      productNav.forEach((p) => {
         const el = document.getElementById(p.id)
         if (el) observer.observe(el)
      })
      return () => observer.disconnect()
   }, [activeProduct])

   return (
      <section className="relative bg-white overflow-hidden pb-16">
         {/* Persistent Ambient Background Architecture (Same as Main Page) */}
         <div className="absolute inset-0 z-0">
            <div
               className="absolute inset-0 opacity-10"
               style={{
                  backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
               }}
            />
            <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />

            <div className="sticky top-0 h-screen w-full pointer-events-none">
               <div className="absolute inset-0 grid-pattern opacity-[0.2]" />
               <div className="absolute top-[20%] right-[-10%] w-[40%] h-[60%] bg-blue-50/50 rounded-full blur-[120px]" />
               <div className="absolute bottom-[10%] left-[-10%] w-[30%] h-[50%] bg-cyan-50/50 rounded-full blur-[100px]" />
            </div>
         </div>

         <StickyProductNav activeId={activeProduct} />

         <div className="relative z-10">

            {/* 1. LAPLACIAN */}
            <div id="laplacian" className="relative py-16 scroll-mt-20 overflow-hidden">
               <div className="max-w-7xl mx-auto px-6 lg:px-8">
                  <div className="flex flex-col lg:flex-row gap-16 items-center">
                     {/* Content Side */}
                     <div className="lg:w-1/2">
                        <motion.div
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true }}
                           variants={stagger}
                        >
                           <motion.div variants={fadeUp} className="mb-6">
                              <span className="badge border-blue-100 bg-blue-50 text-blue-600">
                                 <Star className="w-3.5 h-3.5 fill-blue-400 text-blue-400" />
                                 Flagship Workspace
                              </span>
                           </motion.div>

                           <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                              <span className="block opacity-70 text-lg md:text-2xl font-medium mb-1">Laplacian</span>
                              <span className="block">The OS for <span className="text-blue-600">AI Productivity</span></span>
                           </motion.h2>

                           <motion.p variants={fadeUp} className="body-large text-warmSlate-600 mb-10 max-w-xl">
                              Laplacian is your unified intelligence hub. It seamlessly integrates advanced LLMs
                              with your personal documentation, task management, and data visualization
                              to create a truly autonomous workspace.
                           </motion.p>

                           <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                              {[
                                 { icon: Brain, title: 'Smart Chat', desc: 'Context-aware LLM interaction' },
                                 { icon: FileSearch, title: 'DocIQ', desc: 'Deep document intelligence (RAG)' },
                                 { icon: LayoutDashboard, title: 'VizIQ', desc: 'Dynamic data visualization' },
                                 { icon: ListChecks, title: 'Smart Tasks', desc: 'AI-prioritized workflows' },
                                 { icon: StickyNote, title: 'Notes', desc: 'AI-enhanced note-taking' },
                                 { icon: Globe, title: 'Connect', desc: 'Unified productivity stack' },
                              ].map((f, i) => (
                                 <div key={i} className="flex gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100">
                                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                                       <f.icon className="w-5 h-5 text-blue-500" />
                                    </div>
                                    <div>
                                       <h4 className="text-sm font-bold text-slate-900">{f.title}</h4>
                                       <p className="text-[11px] text-slate-500 leading-tight">{f.desc}</p>
                                    </div>
                                 </div>
                              ))}
                           </motion.div>

                           <motion.div variants={fadeUp}>
                              <a
                                 href="https://laplacian.perfionixai.com/"
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 className="btn-primary bg-gradient-to-r from-blue-600 to-blue-800 border-none"
                              >
                                 Explore Laplacian
                                 <ArrowUpRight className="w-4 h-4" />
                              </a>
                           </motion.div>
                        </motion.div>
                     </div>

                     {/* Visual Side — Interactive Bento */}
                     <div className="lg:w-1/2 w-full">
                        <motion.div
                           initial={{ opacity: 0, scale: 0.9 }}
                           whileInView={{ opacity: 1, scale: 1 }}
                           viewport={{ once: true }}
                           className="relative -mt-12"
                        >
                           <div className="flex flex-col md:flex-row gap-0 h-[440px] border border-slate-200 overflow-hidden bg-slate-950">
                              {/* Panel 1: Context Accuracy */}
                              <div className="flex-1 hover:flex-[1.7] relative group overflow-hidden bg-slate-900 border-r border-white/10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer">
                                 <Image
                                    src="/laplacian_accuracy.png"
                                    alt="Laplacian AI RAG context accuracy visualization"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    loading="lazy"
                                    className="object-cover opacity-50 group-hover:opacity-30 group-hover:scale-105 transition-all duration-[1200ms] ease-out"
                                 />
                                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-80 transition-opacity" />

                                 <div className="absolute inset-0 z-10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-32">
                                    <h3 className="absolute top-[350px] left-6 text-xl group-hover:text-2xl font-bold text-white font-poppins leading-none transition-all duration-500 group-hover:scale-100 scale-90 origin-left">Accuracy</h3>
                                    <div className="absolute top-[386px] left-6 h-1 w-12 bg-blue-500 group-hover:w-20 transition-all duration-700 ease-in-out" />

                                    <div className="absolute top-[410px] left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                       <div className="text-5xl font-bold text-white mb-4">98%</div>
                                       <p className="text-xs text-slate-300 leading-relaxed font-inter max-w-[220px]">
                                          Precision-tuned RAG pipelines ensuring context-aware intelligence.
                                       </p>
                                    </div>
                                 </div>
                              </div>

                              {/* Panel 2: Unified Stack */}
                              <div className="flex-1 hover:flex-[1.7] relative group overflow-hidden bg-slate-900 border-r border-white/10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer">
                                 <Image
                                    src="/laplacian_stack.png"
                                    alt="Laplacian AI unified workspace technology stack"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    loading="lazy"
                                    className="object-cover opacity-50 group-hover:opacity-30 group-hover:scale-105 transition-all duration-[1200ms] ease-out"
                                 />
                                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-80 transition-opacity" />

                                 <div className="absolute inset-0 z-10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-32 -translate-y-[4px]">
                                    <h3 className="absolute top-[350px] left-6 text-xl group-hover:text-2xl font-bold text-white font-poppins leading-none transition-all duration-500 group-hover:scale-100 scale-90 origin-left">Stack</h3>
                                    <div className="absolute top-[386px] left-6 h-1 w-12 bg-blue-500 group-hover:w-20 transition-all duration-700 ease-in-out" />

                                    <div className="absolute top-[410px] left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                       <div className="text-lg font-bold text-blue-400 mb-4 tracking-widest uppercase">Autonomous Core</div>
                                       <p className="text-xs text-slate-300 leading-relaxed font-inter max-w-[220px]">
                                          Seamless integration of data, tasks, and intelligence in one OS.
                                       </p>
                                    </div>
                                 </div>
                              </div>

                              {/* Panel 3: Professional Community */}
                              <div className="flex-1 hover:flex-[1.7] relative group overflow-hidden bg-slate-900 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer">
                                 <Image
                                    src="/laplacian_community.png"
                                    alt="Laplacian AI developer and enterprise community workspace"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    loading="lazy"
                                    className="object-cover opacity-50 group-hover:opacity-30 group-hover:scale-105 transition-all duration-[1200ms] ease-out"
                                 />
                                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-80 transition-opacity" />

                                 <div className="absolute inset-0 z-10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-32">
                                    <h3 className="absolute top-[350px] left-6 text-xl group-hover:text-2xl font-bold text-white font-poppins leading-none transition-all duration-500 group-hover:scale-100 scale-90 origin-left">Community</h3>
                                    <div className="absolute top-[386px] left-6 h-1 w-12 bg-blue-500 group-hover:w-20 transition-all duration-700 ease-in-out" />

                                    <div className="absolute top-[410px] left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                       <div className="text-5xl font-bold text-white mb-4">10k+</div>
                                       <p className="text-xs text-slate-300 leading-relaxed font-inter max-w-[220px]">
                                          Global ecosystem for high-performance development and AI execution.
                                       </p>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </motion.div>
                     </div>
                  </div>
               </div>
            </div>

            {/* 2. CLICK4AI */}
            <div id="click4ai" className="relative py-16 scroll-mt-20">
               <div className="max-w-7xl mx-auto px-6 lg:px-8">
                  <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
                     {/* Content Side */}
                     <div className="lg:w-1/2">
                        <motion.div
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true }}
                           variants={stagger}
                        >
                           <motion.div variants={fadeUp} className="mb-6">
                              <span className="badge border-cyan-100 bg-cyan-50 text-cyan-600">
                                 <Zap className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" />
                                 Learning Ecosystem
                              </span>
                           </motion.div>

                           <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                              <span className="block opacity-70 text-lg md:text-2xl font-medium mb-1">Click4AI</span>
                              <span className="block">Master AI Through <span className="text-cyan-600">Execution</span></span>
                           </motion.h2>

                           <motion.p variants={fadeUp} className="body-large text-warmSlate-600 mb-10 max-w-xl">
                              Bridge the gap between theoretical AI and real-world implementation.
                              Click4AI provides an immersive coding environment with hundreds of
                              specialized challenges across ML, DL, and GenAI.
                           </motion.p>

                           <div className="flex flex-wrap gap-3 mb-10">
                              {[
                                 { icon: Code, label: '500+ Problems' },
                                 { icon: GraduationCap, label: '6 Mastery Tracks' },
                                 { icon: Play, label: 'Live IDE' },
                                 { icon: Trophy, label: 'Gamified Growth' },
                              ].map((f, i) => (
                                 <motion.span
                                    key={i}
                                    variants={fadeUp}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs text-slate-700 font-bold uppercase tracking-wide shadow-sm hover:border-cyan-300 transition-colors"
                                 >
                                    <f.icon className="w-3.5 h-3.5 text-cyan-500" />
                                    {f.label}
                                 </motion.span>
                              ))}
                           </div>

                           <motion.div variants={fadeUp}>
                              <a
                                 href="https://click4ai.perfionixai.com/"
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 className="btn-primary bg-cyan-600 hover:bg-cyan-700 shadow-cyan-600/20"
                              >
                                 Start Learning
                                 <Rocket className="w-4 h-4" />
                              </a>
                           </motion.div>
                        </motion.div>
                     </div>

                     {/* Visual Side — IDE Mockup */}
                     <div className="lg:w-1/2 w-full">
                        <motion.div
                           initial={{ opacity: 0, x: -40 }}
                           whileInView={{ opacity: 1, x: 0 }}
                           viewport={{ once: true }}
                           className="relative p-2 rounded-none bg-warmSlate-900 shadow-2xl overflow-hidden"
                        >
                           {/* IDE Header */}
                           <div className="flex items-center gap-2 px-4 py-3 bg-warmSlate-800 border-b border-warmSlate-700">
                              <div className="flex gap-1.5">
                                 <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                 <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                 <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                              </div>
                              <div className="ml-4 text-[10px] text-warmSlate-400 font-mono">train_model.py</div>
                           </div>
                           {/* IDE Content */}
                           <div className="p-6 font-mono text-[12px] leading-relaxed text-warmSlate-300 min-h-[240px]">
                              <div className="flex gap-4">
                                 <span className="text-warmSlate-600">01</span>
                                 <span><span className="text-secondary-400">import</span> tensorflow <span className="text-secondary-400">as</span> tf</span>
                              </div>
                              <div className="flex gap-4">
                                 <span className="text-warmSlate-600">02</span>
                                 <span><span className="text-secondary-400">from</span> click4ai <span className="text-secondary-400">import</span> Trainer</span>
                              </div>
                              <div className="flex gap-4">
                                 <span className="text-warmSlate-600">03</span>
                                 <span className="text-warmSlate-500"># Initializing AI Learning Agent</span>
                              </div>
                              <div className="flex gap-4">
                                 <span className="text-warmSlate-600">04</span>
                                 <span>agent = Trainer(track=<span className="text-emerald-400">"NLP_DeepDive"</span>)</span>
                              </div>
                              <div className="flex gap-4">
                                 <span className="text-warmSlate-600">05</span>
                                 <span>agent.solve(challenge_id=<span className="text-orange-400">542</span>)</span>
                              </div>
                              <div className="flex gap-4 mt-4 opacity-50">
                                 <span className="text-warmSlate-600">06</span>
                                 <span className="animate-pulse">|</span>
                              </div>
                           </div>
                           {/* Refined IDE Status Bar Replacement */}
                           <div className="absolute bottom-0 left-0 right-0 h-6 bg-warmSlate-800 border-t border-warmSlate-700 flex items-center justify-between px-4">
                              <div className="flex items-center gap-4">
                                 <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-[9px] text-warmSlate-400 font-mono uppercase tracking-wider">Compiling...</span>
                                 </div>
                                 <div className="hidden sm:flex items-center gap-3 border-l border-warmSlate-700 pl-3">
                                    <span className="text-[9px] text-warmSlate-500 font-mono">CPU: 42%</span>
                                    <span className="text-[9px] text-warmSlate-500 font-mono">RAM: 1.2GB</span>
                                 </div>
                              </div>
                              <div className="flex items-center gap-3">
                                 <div className="w-24 h-1 bg-warmSlate-700 rounded-full overflow-hidden">
                                    <motion.div
                                       initial={{ width: 0 }}
                                       whileInView={{ width: '75%' }}
                                       transition={{ duration: 2, delay: 0.5 }}
                                       className="h-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                                    />
                                 </div>
                                 <span className="text-[9px] text-warmSlate-400 font-mono">75%</span>
                              </div>
                           </div>
                        </motion.div>
                     </div>
                  </div>
               </div>
            </div>

            {/* 3 & 4. GRID: DOCNAVIGATOR + FRIDAY */}
            <div className="py-16 scroll-mt-20">
               <div className="max-w-7xl mx-auto px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                     {/* DocNavigator */}
                     <motion.div
                        id="docnavigator"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="group p-10 rounded-xl bg-white border border-sand-200 shadow-warm hover:shadow-warm-lg transition-all duration-500 flex flex-col justify-between relative overflow-hidden scroll-mt-20"
                     >
                        {/* Decorative Background */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-coral-50/30 rounded-full blur-3xl -translate-y-12 translate-x-12 group-hover:scale-150 transition-transform duration-700" />

                        <div className="relative z-10">
                           <div className="mb-6">
                              <span className="badge bg-slate-50 text-slate-600 border-slate-100/50">
                                 <Sparkles className="w-3.5 h-3.5" />
                                 Knowledge RAG
                              </span>
                           </div>
                           <h3 className="text-3xl font-bold text-slate-900 mb-4">
                              Doc<span className="text-blue-500">Navigator</span>
                           </h3>
                           <p className="text-warmSlate-500 leading-relaxed mb-8">
                              Instant intelligence for any documentation site. Transform static help pages
                              into dynamic conversation partners with source-linked accuracy.
                           </p>

                           <div className="flex flex-wrap gap-2 mb-8">
                              {['Auto-Crawler', 'Vector Indexing', 'Multi-lingual', 'Source Verification'].map(tag => (
                                 <span key={tag} className="px-3 py-1 bg-sand-50 border border-sand-200 text-[10px] font-bold text-warmSlate-500 uppercase tracking-wider rounded-lg">
                                    {tag}
                                 </span>
                              ))}
                           </div>
                        </div>

                        <div className="flex items-end justify-between relative z-10">
                           <a
                              href="https://docnavigator.perfionixai.com/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-sand-200 text-warmSlate-900 font-bold text-sm hover:bg-sand-50 transition-colors"
                           >
                              Try Navigator <ArrowRight className="w-4 h-4" />
                           </a>
                           <div className="w-10 h-10 rounded-xl bg-warmSlate-900 flex items-center justify-center">
                              <Search className="w-5 h-5 text-white" />
                           </div>
                        </div>
                     </motion.div>

                     {/* Friday */}
                     <motion.div
                        id="friday"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="group p-10 rounded-xl bg-[#131314] text-white shadow-2xl flex flex-col justify-between relative overflow-hidden scroll-mt-20"
                     >
                        {/* Dark Mode Decor */}
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2 group-hover:bg-blue-500/20 transition-all duration-700" />

                        <div className="relative z-10">
                           <div className="mb-6">
                              <span className="badge bg-slate-800 text-blue-400 border-slate-700">
                                 <Mic className="w-3.5 h-3.5" />
                                 Voice Core
                              </span>
                           </div>
                           <h3 className="text-3xl font-bold text-white mb-4">
                              Friday <span className="text-blue-400 opacity-60">AI</span>
                           </h3>
                           <p className="text-warmSlate-400 leading-relaxed mb-8">
                              Your multilingual voice companion. Bridging the gap between JARVIS-level
                              intuition and Hindi-first accessibility for a seamless hands-free experience.
                           </p>

                           <div className="flex flex-wrap gap-2 mb-8">
                              {['Hindi', 'English', 'Regional'].map(tag => (
                                 <span key={tag} className="px-3 py-1 bg-warmSlate-800/50 border border-warmSlate-700 text-[10px] font-bold text-warmSlate-300 uppercase tracking-wider rounded-lg">
                                    <Languages className="w-3 h-3 inline-block mr-1 opacity-50" />
                                    {tag}
                                 </span>
                              ))}
                           </div>
                        </div>

                        <div className="relative z-10">
                           <a
                              href="https://voicebot.perfionixai.com/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-dark-900 font-bold text-sm hover:bg-coral-50 hover:text-coral-600 transition-all duration-300 shadow-lg"
                           >
                              Talk to Friday <Mic className="w-4 h-4" />
                           </a>
                        </div>
                     </motion.div>

                  </div>
               </div>
            </div>

            {/* 5. RENEWFORECAST */}
            <div id="renewforecast" className="relative py-16 scroll-mt-20">
               <div className="max-w-7xl mx-auto px-6 lg:px-8">
                  <motion.div
                     initial={{ opacity: 0, y: 40 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     className="relative rounded-3xl overflow-hidden bg-[#FAF9F6] border border-slate-200 shadow-[0_40px_100px_rgba(0,0,0,0.03)]"
                  >
                     <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -skew-x-12 translate-x-1/4" />

                     <div className="relative p-6 md:p-12 flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
                        <div className="lg:w-3/5">
                           <div className="mb-6">
                              <div className="w-14 h-14 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center shadow-sm">
                                 <Sun className="w-7 h-7 text-cyan-600" />
                              </div>
                           </div>
                           <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                              Renew<span className="text-cyan-600">Forecast</span>
                           </h2>
                           <p className="text-slate-500 text-lg leading-relaxed mb-8">
                              The predictive engine for the green energy revolution.
                              Using deep learning and satellite weather telemetry to
                              optimize solar and wind plant yields with 99% precision.
                           </p>

                           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                              <div className="group p-6 rounded-2xl bg-white border border-slate-200/50 shadow-soft hover:shadow-soft-lg transition-all duration-500">
                                 <div className="text-4xl font-serif-editorial text-slate-900 mb-1 tracking-tight">99%</div>
                                 <div className="text-[9px] text-cyan-600 font-bold uppercase tracking-[0.2em]">Model Accuracy</div>
                              </div>
                              <div className="group p-6 rounded-2xl bg-white border border-slate-200/50 shadow-soft hover:shadow-soft-lg transition-all duration-500">
                                 <div className="text-4xl font-serif-editorial text-slate-900 mb-1 tracking-tight">50+</div>
                                 <div className="text-[9px] text-cyan-600 font-bold uppercase tracking-[0.2em]">Plants Managed</div>
                              </div>
                           </div>

                           <a
                              href="http://renewforecast.perfionixai.com"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-cyan-600 text-white font-bold text-base hover:bg-cyan-700 transition-all duration-300 shadow-2xl shadow-cyan-600/20"
                           >
                              Open Dashboard <LineChart className="w-5 h-5" />
                           </a>
                        </div>

                        <div className="lg:w-2/5 w-full">
                           <div className="flex flex-col gap-4">
                              {[
                                 { icon: Sun, label: 'Solar Yield', val: '+14%', color: 'text-amber-500', bg: 'bg-amber-50' },
                                 { icon: Wind, label: 'Wind Velocity', val: '18km/h', color: 'text-blue-500', bg: 'bg-blue-50' },
                                 { icon: TrendingUp, label: 'Grid Stability', val: '99.9%', color: 'text-emerald-500', bg: 'bg-emerald-50' },
                              ].map((stat, i) => (
                                 <motion.div
                                    key={i}
                                    whileHover={{ x: 10 }}
                                    className="p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200/50 flex items-center justify-between shadow-soft hover:shadow-soft-xl transition-all duration-500"
                                 >
                                    <div className="flex items-center gap-4">
                                       <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center shadow-inner`}>
                                          <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                       </div>
                                       <div>
                                          <div className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-1">{stat.label}</div>
                                          <div className="text-2xl font-serif-editorial text-slate-900 tracking-tight">{stat.val}</div>
                                       </div>
                                    </div>
                                    <ArrowUpRight className="w-5 h-5 text-slate-200" />
                                 </motion.div>
                              ))}
                           </div>
                        </div>
                     </div>
                  </motion.div>
               </div>
            </div>

            {/* SECURITY BANNER */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
               <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative rounded-xl bg-slate-50 p-8 md:p-12 overflow-hidden border border-slate-200"
               >
                  <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                     <Shield className="w-64 h-64" />
                  </div>
                  <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                     <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-sm text-blue-500">
                           <ShieldCheck className="w-8 h-8" />
                        </div>
                        <div>
                           <h3 className="text-2xl font-bold text-slate-900 mb-1">Privacy-First Architecture</h3>
                           <p className="text-slate-500">Local processing. End-to-end encryption. No data collection.</p>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-600 uppercase tracking-widest shadow-sm">
                           <Lock className="w-3.5 h-3.5 text-blue-500" />
                           Encrypted
                        </span>
                        <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-600 uppercase tracking-widest shadow-sm">
                           <Globe className="w-3.5 h-3.5 text-cyan-500" />
                           ISO Certified
                        </span>
                     </div>
                  </div>
               </motion.div>
            </div>

            {/* COMING SOON CTA */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20 pt-12">
               <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-center"
               >
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-xl bg-blue-50 border border-blue-100 text-blue-500 mb-10 shadow-lg">
                     <Layers className="w-10 h-10" />
                  </div>
                  <h3 className="heading-section text-slate-900 mb-6">
                     Innovating the <span className="text-blue-500">Unseen</span>
                  </h3>
                  <p className="body-large text-warmSlate-600 mb-12 max-w-2xl mx-auto">
                     Our labs are currently engineering three more products targeted at FinTech
                     and Autonomous Agents. Partner with us to shape the future.
                  </p>
                  <Link
                     href="/collaboration"
                     className="btn-primary bg-gradient-to-r from-blue-600 to-blue-800 border-none"
                  >
                     Partner With Us
                     <ArrowRight className="w-5 h-5" />
                  </Link>
               </motion.div>
            </div>

         </div>
      </section>
   )
}

export default ProductsList
