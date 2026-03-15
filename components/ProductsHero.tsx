'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Landmark, Code, Sparkles, Mic, Sun, Layers } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'

const products = [
  { name: 'Laplacian', id: 'laplacian', icon: Layers, color: '#3b82f6', gradient: 'from-blue-500 to-indigo-600' },
  { name: 'Covexis AI', id: 'covexis', icon: Landmark, color: '#f97316', gradient: 'from-orange-500 to-rose-600' },
  { name: 'Click4AI', id: 'click4ai', icon: Code, color: '#8b5cf6', gradient: 'from-violet-500 to-purple-600' },
  { name: 'DocNavigator', id: 'docnavigator', icon: Sparkles, color: '#10b981', gradient: 'from-emerald-500 to-cyan-600' },
  { name: 'Friday', id: 'friday', icon: Mic, color: '#f97316', gradient: 'from-orange-500 to-red-600' },
  { name: 'RenewForecast', id: 'renewforecast', icon: Sun, color: '#22c55e', gradient: 'from-green-500 to-teal-600' },
]

// Particle dot component
const ParticleDots = () => {
  const [particles] = useState(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 3,
      opacity: Math.random() * 0.4 + 0.1,
    }))
  )

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            opacity: [p.opacity, p.opacity * 2.5, p.opacity],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

const ProductsHero = () => {
  const scrollToProduct = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center bg-[#050507] pt-20 overflow-hidden">
      {/* Animated Particle Dots */}
      <ParticleDots />

      {/* Floating Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-[15%] w-[400px] h-[400px] bg-gradient-to-br from-orange-500/20 to-rose-500/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-[15%] w-[500px] h-[500px] bg-gradient-to-br from-purple-500/20 to-blue-500/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-cyan-500/10 to-emerald-500/5 rounded-full blur-[100px]"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Glowing Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block mb-8"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/50 to-purple-500/50 rounded-full blur-lg opacity-60" />
            <div className="relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0a0a0f]/80 border border-white/10 backdrop-blur-xl">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse delay-75" />
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse delay-150" />
              </div>
              <span className="text-sm font-medium text-white/90">6 AI Products Available</span>
            </div>
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9] tracking-tight">
            <span className="block">Next-Gen</span>
            <span className="block mt-2 relative">
              <span className="relative z-10 bg-gradient-to-r from-orange-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">
                AI Products
              </span>
              <motion.svg
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[80%] md:w-[60%]"
                viewBox="0 0 200 8"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <motion.path
                  d="M0 4 Q50 0 100 4 Q150 8 200 4"
                  fill="none"
                  stroke="url(#heroGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="50%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Intelligent solutions engineered for productivity, documentation, voice AI, renewable energy forecasting, and financial technology
        </motion.p>

        {/* Product Icon Strip - Glassmorphic Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center justify-start sm:justify-center gap-3 sm:gap-4 mb-16 px-2 overflow-x-auto pb-2 scrollbar-hide"
        >
          {products.map((product, index) => (
            <motion.button
              key={product.id}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToProduct(product.id)}
              className="group relative flex-shrink-0 flex flex-col items-center gap-2.5 w-[100px] sm:w-[110px] py-4 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] hover:border-white/20 transition-all duration-300 cursor-pointer"
            >
              {/* Colored glow on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"
                style={{ backgroundColor: product.color + '20' }}
              />
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: product.color + '25', borderColor: product.color + '40' }}
              >
                <product.icon className="w-5 h-5" style={{ color: product.color }} />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-300 group-hover:text-white transition-colors whitespace-nowrap">
                {product.name}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-slate-500 text-sm tracking-wide uppercase">Explore Products</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center"
          >
            <ArrowDown className="w-5 h-5 text-slate-500" />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050507] to-transparent" />
    </section>
  )
}

export default ProductsHero
