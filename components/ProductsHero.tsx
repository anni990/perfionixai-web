'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Code, Sparkles, Mic, Sun, Layers } from 'lucide-react'
import { useCallback } from 'react'

const products = [
  { name: 'Laplacian', id: 'laplacian', icon: Layers, color: '#0047ab' },
  { name: 'Click4AI', id: 'click4ai', icon: Code, color: '#00bcd4' },
  { name: 'DocNavigator', id: 'docnavigator', icon: Sparkles, color: '#64748b' },
  { name: 'Friday', id: 'friday', icon: Mic, color: '#0047ab' },
  { name: 'RenewForecast', id: 'renewforecast', icon: Sun, color: '#00bcd4' },
]

const ProductsHero = () => {
  const scrollToProduct = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const offset = 80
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
    <section className="relative min-h-[70vh] flex items-center justify-center bg-slate-50 pt-20 overflow-hidden">
      {/* Premium Background Architecture */}
      <div className="absolute inset-0 z-0">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 grid-pattern opacity-[0.4]" />

        {/* Animated Background Elements */}
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-100/30 rounded-full blur-[120px] animate-float-slow" />
        <div className="absolute bottom-[10%] right-[-5%] w-[50%] h-[50%] bg-cyan-100/20 rounded-full blur-[140px] animate-float" />

        {/* Center Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[40%] bg-white/40 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-[11px] text-blue-600 font-bold tracking-[0.15em] uppercase">The Product Suite</span>
            <div className="w-1 h-1 rounded-full bg-slate-300 mx-1" />
            <span className="text-[11px] text-slate-500 font-bold uppercase">v2.0 Update</span>
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-warmSlate-900 mb-4 tracking-tight leading-[1.1]">
            <span className="block opacity-90">Intelligent Solutions</span>
            <span className="font-cursive text-3xl md:text-5xl lg:text-6xl text-blue-600/80 block mt-1">
              &quot; For Every Frontier &quot;
            </span>
          </h1>

          {/* Refined Replacement for the "Bar" */}
          <div className="flex items-center justify-center gap-6 mt-10 mb-2">
            <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-slate-200" />
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-blue-600 tracking-[0.2em] uppercase">01 // Discovery</span>
            </div>
            <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-slate-200" />
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="body-large max-w-2xl mx-auto mb-14 text-warmSlate-600"
        >
          Engineered at the intersection of human intuition and artificial intelligence.
          Our suite empowers developers, businesses, and researchers to transcend limits.
        </motion.p>

        {/* Product Navigation Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-5 mb-12"
        >
          {products.map((product, index) => (
            <motion.button
              key={product.id}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              whileTap={{ scale: 0.98 }}
              onClick={() => scrollToProduct(product.id)}
              className="group relative flex flex-col items-center gap-4 p-6 rounded-xl bg-white border border-sand-200 shadow-soft-lg hover:shadow-warm-lg hover:border-coral-200/50 transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center bg-slate-50 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors duration-300 shadow-inner"
              >
                <product.icon className="w-6 h-6 text-slate-400 group-hover:text-blue-500 transition-colors duration-300" />
              </div>
              <div className="text-center">
                <span className="block text-xs font-bold text-warmSlate-900 group-hover:text-coral-600 transition-colors uppercase tracking-wider">
                  {product.name}
                </span>
              </div>

              {/* Subtle Indicator */}
              <div className="absolute bottom-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowDown className="w-3 h-3 text-coral-300" />
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col items-center gap-4 cursor-pointer group"
          onClick={() => scrollToProduct('laplacian')}
        >
          <span className="text-[10px] text-slate-400 font-bold tracking-[0.2em] uppercase group-hover:text-blue-500 transition-colors">Discover the Suite</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-10 h-16 rounded-full border-2 border-slate-200 flex items-start justify-center p-2 group-hover:border-blue-200 transition-colors"
          >
            <div className="w-1.5 h-3 bg-slate-300 rounded-full group-hover:bg-blue-400 transition-colors" />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Side Elements */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden xl:block">
        <div className="flex flex-col gap-12">
          {[1, 2, 3].map(i => (
            <div key={i} className="w-px h-16 bg-gradient-to-b from-transparent via-sand-300 to-transparent" />
          ))}
        </div>
      </div>

      <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden xl:block">
        <div className="flex flex-col gap-12">
          {[1, 2, 3].map(i => (
            <div key={i} className="w-px h-16 bg-gradient-to-b from-transparent via-sand-300 to-transparent" />
          ))}
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent z-10" />
    </section>
  )
}

export default ProductsHero
