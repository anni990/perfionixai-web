'use client'

import { motion } from 'framer-motion'
import {
  Sprout,
  Heart,
  Zap,
  Utensils,
  CreditCard,
  Factory,
  GraduationCap,
  ShoppingCart,
  Truck
} from 'lucide-react'

const IndustriesHero = () => {
  const industries = [
    { icon: Sprout, name: 'AgriTech', color: 'text-green-400' },
    { icon: Heart, name: 'Healthcare', color: 'text-red-400' },
    { icon: Zap, name: 'Energy', color: 'text-yellow-400' },
    { icon: Utensils, name: 'FoodTech', color: 'text-orange-400' },
    { icon: CreditCard, name: 'FinTech', color: 'text-purple-400' },
    { icon: Factory, name: 'Manufacturing', color: 'text-blue-400' },
    { icon: GraduationCap, name: 'Education', color: 'text-cyan-400' },
    { icon: ShoppingCart, name: 'Retail', color: 'text-pink-400' },
    { icon: Truck, name: 'Logistics', color: 'text-emerald-400' },
  ]

  // Duplicate for seamless loop
  const marqueeItems = [...industries, ...industries]

  return (
    <section className="relative min-h-[70vh] flex flex-col justify-center bg-[#0a0a0f] pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-orange-500/5 via-transparent to-transparent rounded-full" />
      </div>

      {/* Top Marquee */}
      <div className="absolute top-32 left-0 right-0 overflow-hidden opacity-20">
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-8 whitespace-nowrap"
        >
          {marqueeItems.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-full">
                <Icon className={`w-5 h-5 ${item.color}`} />
                <span className="text-slate-400 text-sm">{item.name}</span>
              </div>
            )
          })}
        </motion.div>
      </div>

      {/* Bottom Marquee (reverse) */}
      <div className="absolute bottom-32 left-0 right-0 overflow-hidden opacity-20">
        <motion.div
          animate={{ x: [-1920, 0] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="flex gap-8 whitespace-nowrap"
        >
          {marqueeItems.map((item, index) => {
            const Icon = item.icon
            return (
              <div key={index} className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-full">
                <Icon className={`w-5 h-5 ${item.color}`} />
                <span className="text-slate-400 text-sm">{item.name}</span>
              </div>
            )
          })}
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Number badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 mb-8"
        >
          <div className="flex -space-x-2">
            {industries.slice(0, 5).map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="w-10 h-10 rounded-full bg-[#111118] border-2 border-[#0a0a0f] flex items-center justify-center"
                >
                  <Icon className={`w-4 h-4 ${item.color}`} />
                </motion.div>
              )
            })}
          </div>
          <span className="text-sm text-slate-400">
            <span className="text-white font-semibold">9+</span> Industries
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight leading-[0.9]"
        >
          AI for
          <br />
          <span className="relative inline-block mt-2">
            <span className="bg-gradient-to-r from-orange-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">
              Every Industry
            </span>
            <motion.svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 12"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <motion.path
                d="M0 6 Q75 0 150 6 Q225 12 300 6"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="50%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </motion.svg>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto"
        >
          Tailored AI solutions that understand your industry&apos;s unique challenges and opportunities
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center justify-center gap-8 md:gap-12 mt-12"
        >
          {[
            { value: '9+', label: 'Industries' },
            { value: '50+', label: 'Solutions' },
            { value: '100%', label: 'Customized' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  )
}

export default IndustriesHero
