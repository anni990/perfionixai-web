'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const TrustedBy = () => {
  return (
    <section className="relative py-20 bg-[#060608] overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-500/[0.04] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[200px] bg-rose-500/[0.03] rounded-full blur-[100px]" />
      </div>

      {/* Top separator line with glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 py-2 mb-6 bg-gradient-to-r from-orange-500/10 to-rose-500/10 border border-orange-500/20 rounded-full"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
            </span>
            <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider">Trusted & Recognized</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Recognized for{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-rose-400 bg-clip-text text-transparent">
                Excellence
              </span>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-400 via-amber-400 to-rose-400 rounded-full origin-left"
              />
            </span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm sm:text-base">
            Officially registered with the Government of India — building AI with credibility and compliance
          </p>
        </motion.div>

        {/* Registered With — MSME & GeM */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-14 mb-14">
          {[
            { src: '/msme  logo.png', alt: 'MSME Certified - Perfionix AI', label: 'MSME Accredited', direction: -80 },
            { src: '/GEM .png', alt: 'GeM Authorized - Perfionix AI', label: 'GeM Empanelled', direction: 80 },
          ].map((badge) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, x: badge.direction }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="group flex items-center gap-5 px-8 py-5 bg-[#0b0b10] border border-white/[0.08] rounded-2xl hover:border-orange-500/25 hover:shadow-[0_0_30px_rgba(249,115,22,0.1)] transition-all duration-500"
            >
              <div className="relative w-40 h-24 sm:w-48 sm:h-28 flex-shrink-0 rounded-xl overflow-hidden bg-transparent border border-white/[0.15] p-2 group-hover:scale-105 transition-transform duration-300">
                <Image
                  src={badge.src}
                  alt={badge.alt}
                  fill
                  sizes="192px"
                  className="object-contain"
                  quality={100}
                  unoptimized
                />
                {/* Blink light sweep effect */}
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 pointer-events-none"
                  style={{ animation: 'blinkSweep 3s ease-in-out infinite' }}
                />
              </div>
              <div>
                <p className="text-white font-bold text-lg sm:text-xl tracking-tight">{badge.label}</p>
                <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-wider font-medium">Govt. of India</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </section>
  )
}

export default TrustedBy
