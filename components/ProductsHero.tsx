'use client'

import { motion } from 'framer-motion'
import { Sparkles, Boxes, Zap, Shield, ArrowDown } from 'lucide-react'

const ProductsHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#050507] pt-20 overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[15%] w-[400px] h-[400px] bg-gradient-to-br from-orange-500/20 to-rose-500/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            y: [0, 40, 0],
            x: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-[15%] w-[500px] h-[500px] bg-gradient-to-br from-purple-500/20 to-blue-500/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-cyan-500/10 to-emerald-500/5 rounded-full blur-[100px]"
        />
      </div>

      {/* Floating Product Cards Preview */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Left floating card */}
        <motion.div
          initial={{ opacity: 0, x: -100, rotateY: 15 }}
          animate={{ opacity: 1, x: 0, rotateY: 15 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="absolute top-[25%] left-[5%] hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-48 h-32 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/10 backdrop-blur-xl border border-blue-500/20 p-4 transform perspective-1000"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/30 flex items-center justify-center mb-3">
              <Sparkles className="w-5 h-5 text-blue-400" />
            </div>
            <div className="h-2 w-20 bg-blue-500/30 rounded-full mb-2" />
            <div className="h-2 w-14 bg-blue-500/20 rounded-full" />
          </motion.div>
        </motion.div>

        {/* Right floating card */}
        <motion.div
          initial={{ opacity: 0, x: 100, rotateY: -15 }}
          animate={{ opacity: 1, x: 0, rotateY: -15 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="absolute top-[30%] right-[5%] hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="w-52 h-36 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 backdrop-blur-xl border border-emerald-500/20 p-4 transform perspective-1000"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/30 flex items-center justify-center mb-3">
              <Boxes className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="h-2 w-24 bg-emerald-500/30 rounded-full mb-2" />
            <div className="h-2 w-16 bg-emerald-500/20 rounded-full mb-2" />
            <div className="h-2 w-20 bg-emerald-500/15 rounded-full" />
          </motion.div>
        </motion.div>

        {/* Bottom left floating card */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="absolute bottom-[20%] left-[10%] hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-44 h-28 rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-500/10 backdrop-blur-xl border border-orange-500/20 p-4 transform perspective-1000"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-500/30 flex items-center justify-center mb-3">
              <Zap className="w-5 h-5 text-orange-400" />
            </div>
            <div className="h-2 w-20 bg-orange-500/30 rounded-full mb-2" />
            <div className="h-2 w-12 bg-orange-500/20 rounded-full" />
          </motion.div>
        </motion.div>

        {/* Bottom right floating card */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="absolute bottom-[25%] right-[8%] hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, 15, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="w-40 h-24 rounded-2xl bg-gradient-to-br from-green-500/20 to-teal-500/10 backdrop-blur-xl border border-green-500/20 p-4 transform perspective-1000"
          >
            <div className="w-10 h-10 rounded-xl bg-green-500/30 flex items-center justify-center mb-2">
              <Shield className="w-5 h-5 text-green-400" />
            </div>
            <div className="h-2 w-16 bg-green-500/30 rounded-full" />
          </motion.div>
        </motion.div>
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
              <span className="text-sm font-medium text-white/90">4 AI Products Available</span>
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
              {/* Underline decoration */}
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
          Intelligent solutions engineered for productivity, documentation, voice AI, and renewable energy forecasting
        </motion.p>

        {/* Product Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-16 px-2"
        >
          {[
            { name: 'AICodePractitioner', id: 'aicodepractitioner', gradient: 'from-violet-500 to-purple-600', shadow: 'shadow-violet-500/25' },
            { name: 'DocNavigator', id: 'docnavigator', gradient: 'from-emerald-500 to-cyan-600', shadow: 'shadow-emerald-500/25' },
            { name: 'Friday', id: 'friday', gradient: 'from-orange-500 to-red-600', shadow: 'shadow-orange-500/25' },
            { name: 'RenewForecast', id: 'renewforecast', gradient: 'from-green-500 to-teal-600', shadow: 'shadow-green-500/25' },
          ].map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById(product.id)?.scrollIntoView({ behavior: 'smooth' })
              }}
              className={`px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-r ${product.gradient} text-white text-sm sm:text-base font-semibold shadow-lg ${product.shadow} cursor-pointer transition-all duration-300`}
            >
              {product.name}
            </motion.div>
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
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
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
