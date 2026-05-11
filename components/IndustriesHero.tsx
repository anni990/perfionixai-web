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
    { icon: Sprout, name: 'AgriTech', color: 'text-blue-600' },
    { icon: Heart, name: 'Healthcare', color: 'text-cyan-600' },
    { icon: Zap, name: 'Energy', color: 'text-blue-500' },
    { icon: Utensils, name: 'FoodTech', color: 'text-slate-600' },
    { icon: CreditCard, name: 'FinTech', color: 'text-blue-800' },
    { icon: Factory, name: 'Manufacturing', color: 'text-cyan-500' },
    { icon: GraduationCap, name: 'Education', color: 'text-blue-400' },
    { icon: ShoppingCart, name: 'Retail', color: 'text-slate-500' },
    { icon: Truck, name: 'Logistics', color: 'text-cyan-700' },
  ]

  // Duplicate for seamless loop
  const marqueeItems = [...industries, ...industries]

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center bg-white pt-32 pb-32 overflow-hidden">
      {/* High-Fidelity Background Architecture */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        />
        <div className="absolute inset-0 bg-white/90 backdrop-blur-[2px]" />
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-blue-500/5 via-transparent to-transparent rounded-full" />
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
              <div key={index} className="flex items-center gap-3 px-6 py-3 bg-slate-50 border border-slate-100 rounded-full shadow-sm">
                <Icon className={`w-5 h-5 ${item.color}`} />
                <span className="text-slate-600 text-sm font-medium">{item.name}</span>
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
              <div key={index} className="flex items-center gap-3 px-6 py-3 bg-slate-50 border border-slate-100 rounded-full shadow-sm">
                <Icon className={`w-5 h-5 ${item.color}`} />
                <span className="text-slate-600 text-sm font-medium">{item.name}</span>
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
                  className="w-10 h-10 rounded-full bg-slate-50 border-2 border-white shadow-sm flex items-center justify-center"
                >
                  <Icon className={`w-4 h-4 ${item.color}`} />
                </motion.div>
              )
            })}
          </div>
          <span className="text-sm text-slate-500 font-medium">
            <span className="text-blue-600 font-bold">9+</span> Industries Served
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-9xl font-bold text-slate-900 mb-8 tracking-tighter leading-[0.9] font-serif"
        >
          AI for
          <br />
          <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Every Industry
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg md:text-2xl text-slate-500 max-w-2xl mx-auto font-medium"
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
            <div key={index} className="text-center group cursor-default">
              <div className="text-3xl md:text-5xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">{stat.value}</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-2">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  )
}

export default IndustriesHero
