'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Code,
  FileText,
  TrendingUp,
  Mic,
  Landmark,
  ArrowRight,
  Sparkles,
  Zap,
  ExternalLink,
  ChevronRight
} from 'lucide-react'

const products = [
  {
    id: 0,
    name: 'Laplacian',
    tagline: 'AI Productivity Platform',
    description: 'All-in-one AI workspace with Smart Chat, Document Intelligence, Data Visualization, and Task Management.',
    icon: Sparkles,
    features: ['Smart Chat', 'DocIQ', 'VizIQ'],
    link: '/products#laplacian',
    status: 'Live',
    gradient: 'from-blue-500 to-indigo-600',
    color: '#3b82f6',
    glow: 'shadow-blue-500/20',
  },
  {
    id: 1,
    name: 'Covexis AI',
    tagline: 'FinTech AI',
    description: 'AI-driven insights, analytics, and smart automation for financial decisions.',
    icon: Landmark,
    features: ['Smart Analytics', 'AI Assistant', 'Real-Time Data'],
    link: '/products#covexis',
    status: 'Live',
    gradient: 'from-orange-500 to-rose-600',
    color: '#f97316',
    glow: 'shadow-orange-500/20',
  },
  {
    id: 2,
    name: 'Click4AI',
    tagline: 'AI Learning Platform',
    description: 'Master AI & ML through 500+ coding challenges with real-time execution.',
    icon: Code,
    features: ['500+ Problems', '6 Tracks', 'Monaco Editor'],
    link: '/products#click4ai',
    status: 'Live',
    gradient: 'from-violet-500 to-purple-600',
    color: '#8b5cf6',
    glow: 'shadow-violet-500/20',
  },
  {
    id: 3,
    name: 'DocNavigator',
    tagline: 'Documentation Intelligence',
    description: 'Turn any documentation into an AI knowledge base with RAG technology.',
    icon: FileText,
    features: ['RAG System', 'Doc Crawling', 'Smart Search'],
    link: '/products#docnavigator',
    status: 'Live',
    gradient: 'from-emerald-500 to-cyan-600',
    color: '#10b981',
    glow: 'shadow-emerald-500/20',
  },
  {
    id: 4,
    name: 'Friday AI',
    tagline: 'Voice Assistant',
    description: 'Multilingual voice assistant with real-time speech recognition.',
    icon: Mic,
    features: ['Multilingual', 'Voice Recognition', 'Natural Response'],
    link: '/products#friday',
    status: 'Live',
    gradient: 'from-orange-500 to-red-600',
    color: '#f97316',
    glow: 'shadow-orange-500/20',
  },
  {
    id: 5,
    name: 'RenewForecast',
    tagline: 'Energy AI',
    description: 'AI-powered solar & wind energy forecasting with weather integration.',
    icon: TrendingUp,
    features: ['Solar Forecast', 'Wind Prediction', 'Weather API'],
    link: '/products#renewforecast',
    status: 'Live',
    gradient: 'from-green-500 to-teal-600',
    color: '#22c55e',
    glow: 'shadow-green-500/20',
  }
]

// Animated flowing dot on the chain line
const FlowingDot = ({ delay, color }: { delay: number; color: string }) => (
  <motion.div
    className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
    style={{ backgroundColor: color }}
    animate={{
      top: ['0%', '100%'],
      opacity: [0, 1, 1, 0],
    }}
    transition={{
      duration: 2,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
)

const ProductsShowcase = () => {
  return (
    <section className="relative py-28 bg-[#0a0a0f] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-orange-500/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 mb-6 bg-orange-500/[0.08] border border-orange-500/20 rounded-full backdrop-blur-sm">
            <Zap className="w-4 h-4 text-orange-400" />
            <span className="text-sm font-medium text-orange-300">Our Products</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
            AI-Powered{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">
              Product Suite
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A connected ecosystem of AI solutions built to solve real-world business challenges.
          </p>
        </motion.div>

        {/* Chain System Layout */}
        <div className="relative">
          {/* Central vertical chain line (desktop only) */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px">
            <div className="h-full w-full bg-gradient-to-b from-transparent via-white/[0.08] to-transparent" />
            {/* Flowing dots */}
            <FlowingDot delay={0} color="#f97316" />
            <FlowingDot delay={0.7} color="#8b5cf6" />
            <FlowingDot delay={1.4} color="#10b981" />
          </div>

          {/* Product Nodes */}
          <div className="space-y-8 md:space-y-0">
            {products.map((product, index) => {
              const Icon = product.icon
              const isLeft = index % 2 === 0

              return (
                <div key={product.id} className="relative md:py-8">
                  {/* Chain node dot (desktop) */}
                  <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      className="relative"
                    >
                      {/* Ping effect */}
                      <div
                        className="absolute inset-0 rounded-full animate-ping opacity-20"
                        style={{ backgroundColor: product.color }}
                      />
                      {/* Outer ring */}
                      <div
                        className="w-12 h-12 rounded-full border-2 flex items-center justify-center backdrop-blur-sm"
                        style={{
                          borderColor: product.color + '60',
                          backgroundColor: product.color + '15',
                        }}
                      >
                        {/* Inner dot */}
                        <div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: product.color }}
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* Card - alternating sides */}
                  <div className={`md:w-[calc(50%-40px)] ${isLeft ? 'md:mr-auto' : 'md:ml-auto'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      whileHover={{ y: -6 }}
                      className="group"
                    >
                      <Link href={product.link} className="block">
                        <div className={`relative rounded-2xl border border-white/[0.08] group-hover:border-white/[0.15] transition-all duration-500 overflow-hidden bg-gradient-to-br from-white/[0.04] to-white/[0.01] backdrop-blur-sm shadow-xl ${product.glow} group-hover:shadow-2xl`}>
                          {/* Colored top accent bar */}
                          <div className={`h-1 w-full bg-gradient-to-r ${product.gradient}`} />

                          {/* Ambient glow */}
                          <div
                            className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-[0.07] group-hover:opacity-[0.15] transition-opacity duration-500 pointer-events-none"
                            style={{ backgroundColor: product.color }}
                          />

                          <div className="p-6 md:p-8">
                            {/* Header row: Icon + Status + Arrow */}
                            <div className="flex items-start justify-between mb-5">
                              <div className="flex items-center gap-4">
                                <motion.div
                                  whileHover={{ rotate: [0, -10, 10, 0] }}
                                  transition={{ duration: 0.5 }}
                                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center shadow-lg`}
                                >
                                  <Icon className="w-7 h-7 text-white" />
                                </motion.div>
                                <div>
                                  <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all">
                                    {product.name}
                                  </h3>
                                  <span className="text-sm font-medium" style={{ color: product.color }}>
                                    {product.tagline}
                                  </span>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                {/* Live status */}
                                <span className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                                  {product.status}
                                </span>
                              </div>
                            </div>

                            {/* Description */}
                            <p className="text-slate-400 text-sm leading-relaxed mb-5">
                              {product.description}
                            </p>

                            {/* Feature pills */}
                            <div className="flex flex-wrap gap-2 mb-5">
                              {product.features.map((feature, i) => (
                                <span
                                  key={i}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-300"
                                  style={{
                                    backgroundColor: product.color + '08',
                                    borderColor: product.color + '20',
                                    color: product.color,
                                  }}
                                >
                                  <ChevronRight className="w-3 h-3" />
                                  {feature}
                                </span>
                              ))}
                            </div>

                            {/* CTA row */}
                            <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                              <div className="flex items-center gap-2 font-semibold text-sm group-hover:gap-3 transition-all duration-300" style={{ color: product.color }}>
                                <span>Explore</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                              </div>

                              {/* System-style status indicators */}
                              <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1">
                                  {[0, 1, 2, 3].map((i) => (
                                    <motion.div
                                      key={i}
                                      className="w-1 rounded-full"
                                      style={{ backgroundColor: product.color }}
                                      animate={{
                                        height: [4, 12, 6, 16, 4],
                                        opacity: [0.3, 0.8, 0.5, 1, 0.3],
                                      }}
                                      transition={{
                                        duration: 1.5,
                                        delay: i * 0.15,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                      }}
                                    />
                                  ))}
                                </div>
                                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">SYS.OK</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  </div>

                  {/* Horizontal connector line from card to center chain (desktop) */}
                  <div
                    className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-px ${
                      isLeft ? 'right-[calc(50%-40px)] left-[calc(50%-40px)] w-[40px] ml-auto' : 'left-[calc(50%-40px)] w-[40px]'
                    }`}
                    style={{
                      right: isLeft ? 'auto' : undefined,
                      left: isLeft ? undefined : 'auto',
                    }}
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="h-full w-full"
                      style={{
                        backgroundColor: product.color + '30',
                        transformOrigin: isLeft ? 'right' : 'left',
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* View All Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link
            href="/products"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500/10 to-rose-500/10 border border-orange-500/20 text-white font-semibold hover:from-orange-500/20 hover:to-rose-500/20 hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-1"
          >
            <Sparkles className="w-5 h-5 text-orange-400" />
            <span>View All Products</span>
            <ExternalLink className="w-4 h-4 text-orange-400 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default ProductsShowcase
