'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Code, Sparkles, Mic, Sun, Layers } from 'lucide-react'
import { useCallback, useState } from 'react'

const products = [
  { name: 'Laplacian', id: 'laplacian', icon: Layers, color: '#3b82f6', gradient: 'from-blue-500 to-indigo-600' },

  { name: 'Click4AI', id: 'click4ai', icon: Code, color: '#8b5cf6', gradient: 'from-violet-500 to-purple-600' },
  { name: 'DocNavigator', id: 'docnavigator', icon: Sparkles, color: '#10b981', gradient: 'from-emerald-500 to-cyan-600' },
  { name: 'Friday', id: 'friday', icon: Mic, color: '#f97316', gradient: 'from-orange-500 to-red-600' },
  { name: 'RenewForecast', id: 'renewforecast', icon: Sun, color: '#22c55e', gradient: 'from-green-500 to-teal-600' },
]

// Particle dot component — CSS only, reduced count
const ParticleDots = () => {
  const [particles] = useState(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 4,
      delay: Math.random() * 3,
      opacity: Math.random() * 0.3 + 0.1,
    }))
  )

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `pulseSoft ${p.duration}s ${p.delay}s ease-in-out infinite`,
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
    <section className="relative min-h-[85vh] flex items-center justify-center bg-slate-50 pt-20 overflow-hidden">
      {/* Home Page Style Background */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

        {/* Floating Orbs — CSS only */}
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-gradient-to-br from-indigo-400/20 to-violet-400/10 rounded-full blur-[120px] animate-float-slow" />
        <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-gradient-to-br from-blue-400/20 to-sky-400/10 rounded-full blur-[140px] animate-float" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="relative inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-sm text-indigo-600 font-bold tracking-wide uppercase">Innovation Hub</span>
            </div>
            <div className="w-px h-4 bg-slate-200" />
            <span className="text-sm text-slate-500 font-medium">5 AI Products Available</span>
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-slate-900 leading-[0.9] tracking-tight">
            <span className="block">Next-Gen</span>
            <span className="block mt-2 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-800 bg-clip-text text-transparent">
                AI Products
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
        >
          Intelligent solutions engineered for productivity, documentation, voice AI, renewable energy forecasting, and financial technology.
        </motion.p>

        {/* Product Icon Strip - Home Style Cards */}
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
              className="group relative flex-shrink-0 flex flex-col items-center gap-2.5 w-[100px] sm:w-[110px] py-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 cursor-pointer"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center border transition-colors"
                style={{ backgroundColor: product.color + '10', borderColor: product.color + '20' }}
              >
                <product.icon className="w-5 h-5" style={{ color: product.color }} />
              </div>
              <span className="text-xs sm:text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors whitespace-nowrap">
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
          <span className="text-slate-400 text-sm font-bold tracking-wide uppercase">Explore Products</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center bg-white shadow-sm"
          >
            <ArrowDown className="w-5 h-5 text-slate-400" />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}

export default ProductsHero
