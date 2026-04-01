'use client'

import { motion } from 'framer-motion'

const certifications = [
  {
    abbr: 'MSME',
    fullName: 'Micro, Small & Medium Enterprises',
    label: 'MSME Registered',
    regBody: 'Ministry of MSME, Government of India',
    status: 'Active',
    direction: -60,
  },
  {
    abbr: 'GeM',
    fullName: 'Government e-Marketplace',
    label: 'GeM Empanelled',
    regBody: 'Ministry of Commerce & Industry, Govt. of India',
    status: 'Verified',
    direction: 60,
  },
]

const TrustedBy = () => {
  return (
    <section className="relative py-24 bg-[#060608] overflow-hidden">
      {/* Ambient backgrounds */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-gradient-radial from-orange-500/[0.03] to-transparent rounded-full blur-[100px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-500/[0.02] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-600/[0.02] rounded-full blur-[120px]" />
      </div>

      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-5 py-2 mb-6 bg-gradient-to-r from-orange-500/[0.08] to-amber-500/[0.08] border border-orange-500/15 rounded-full backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
            </span>
            <span className="text-[11px] font-semibold text-orange-400/90 uppercase tracking-[0.15em]">Official Registrations</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-white mb-4 tracking-tight leading-tight">
            Recognized for{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-400 bg-clip-text text-transparent">
                Excellence
              </span>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-400/80 via-amber-400 to-orange-400/80 rounded-full origin-left"
              />
            </span>
          </h2>
          <p className="text-slate-400/80 max-w-xl mx-auto text-sm sm:text-[15px] leading-relaxed">
            Officially registered with the Government of India — building AI with credibility, trust, and full compliance
          </p>
        </motion.div>

        {/* Certification Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.abbr}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative"
            >
              {/* Card outer glow on hover */}
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative bg-[#0a0a0f] border border-white/[0.06] rounded-2xl p-7 sm:p-8 overflow-hidden group-hover:border-white/[0.1] transition-all duration-500">
                
                {/* Decorative corner lines */}
                <div className="absolute top-0 right-0 w-16 h-16">
                  <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-l from-orange-500/20 to-transparent" />
                  <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-orange-500/20 to-transparent" />
                </div>

                {/* Top row: Shield emblem + Status */}
                <div className="flex items-start justify-between mb-6">
                  {/* Shield / Seal emblem */}
                  <div className="relative">
                    <div className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-xl bg-gradient-to-br from-orange-500/10 via-amber-500/[0.06] to-transparent border border-orange-500/[0.12] flex flex-col items-center justify-center group-hover:border-orange-500/20 transition-colors duration-500">
                      {/* Inner shield icon */}
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-orange-400/60 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                      </svg>
                      <span className="text-[10px] sm:text-[11px] font-bold text-orange-400/70 tracking-wider uppercase">{cert.abbr}</span>
                    </div>
                  </div>

                  {/* Status badge */}
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/[0.08] border border-emerald-500/15">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.5)]" />
                    <span className="text-[10px] sm:text-[11px] font-semibold text-emerald-400/90 uppercase tracking-wider">{cert.status}</span>
                  </div>
                </div>

                {/* Title & Full Name */}
                <div className="mb-5">
                  <h3 className="text-[17px] sm:text-lg font-bold text-white tracking-tight mb-1">{cert.label}</h3>
                  <p className="text-[13px] text-slate-400/70 font-medium">{cert.fullName}</p>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-white/[0.04] via-white/[0.08] to-white/[0.04] mb-5" />

                {/* Issuing body */}
                <div className="flex items-center gap-3">
                  {/* India emblem circle */}
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500/10 to-amber-500/[0.05] border border-white/[0.06] flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-orange-400/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[11px] sm:text-xs text-slate-500/80 font-medium leading-snug">{cert.regBody}</p>
                  </div>
                </div>

                {/* Bottom gradient line */}
                <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-orange-500/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom official note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex items-center justify-center gap-2 mt-10"
        >
          <svg className="w-3.5 h-3.5 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          <p className="text-[11px] sm:text-xs text-slate-600 tracking-wide">All registrations are verifiable through official government portals</p>
        </motion.div>

      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </section>
  )
}

export default TrustedBy
