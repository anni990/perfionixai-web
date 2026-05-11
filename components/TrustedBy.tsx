'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, CheckCircle2, ShieldCheck, Award } from 'lucide-react'

const certifications = [
  {
    abbr: 'MSME',
    fullName: 'Micro, Small & Medium Enterprises',
    label: 'MSME Registered',
    regBody: 'Ministry of MSME, Government of India',
    status: 'Active',
    color: 'from-indigo-600 via-indigo-500 to-blue-500',
    lightBg: 'bg-indigo-50/50',
    border: 'border-indigo-100',
    tagBg: 'bg-indigo-100 text-indigo-700',
    description: 'Officially recognized by the Ministry of MSME to ensure compliance and support for growth within the technological ecosystem.',
    points: ['Udyam Registration Validated', 'Eligible for Government Schemes', 'Verified Corporate Identity']
  },
  {
    abbr: 'GeM',
    fullName: 'Government e-Marketplace',
    label: 'GeM Empanelled',
    regBody: 'Ministry of Commerce & Industry, Govt. of India',
    status: 'Verified',
    color: 'from-violet-600 via-violet-500 to-purple-500',
    lightBg: 'bg-violet-50/50',
    border: 'border-violet-100',
    tagBg: 'bg-violet-100 text-violet-700',
    description: 'Empanelled on the centralized portal for procurement by Central & State Government Organizations.',
    points: ['Direct Public Procurement Access', 'Compliance Checked Vendor', 'Authorized Government Supplier']
  },
]

const AUTO_INTERVAL = 4500

const TrustedBy = () => {
  const [active, setActive] = useState(0)
  const [dir, setDir] = useState(1) 
  const [paused, setPaused] = useState(false)

  const go = useCallback((next: number, direction: number) => {
    setDir(direction)
    setActive(next)
  }, [])

  const prev = () => go((active - 1 + certifications.length) % certifications.length, -1)
  const next = () => go((active + 1) % certifications.length, 1)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      go((active + 1) % certifications.length, 1)
    }, AUTO_INTERVAL)
    return () => clearInterval(id)
  }, [active, paused, go])

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 150, opacity: 0, scale: 0.95 }),
  }

  const cert = certifications[active]

  return (
    <section className="relative py-24 bg-slate-50 overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-5 bg-white rounded-full border border-slate-200 text-xs font-semibold text-indigo-500 uppercase tracking-[0.12em] shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
            Government Registered
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Recognized for{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Excellence
            </span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base leading-relaxed">
            Officially registered with the Government of India — building AI with credibility, trust, and full compliance.
          </p>
        </motion.div>

        {/* Full Area Carousel */}
        <div 
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative flex items-center justify-center min-h-[320px]">
            
            {/* Prev Button */}
            <button 
              onClick={prev}
              className="absolute -left-4 lg:-left-12 z-20 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-200 hover:shadow-lg transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Animated Card taking full area */}
            <div className="w-full overflow-hidden px-4">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={active}
                  custom={dir}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                  className="w-full"
                >
                  <div className="relative rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[300px]">
                    
                    {/* Left Visual Area */}
                    <div className={`w-full md:w-[320px] lg:w-[340px] bg-gradient-to-b ${cert.color} p-6 flex flex-col items-center justify-center relative overflow-hidden flex-shrink-0`}>
                      
                      {/* Huge Abstract Logo bg */}
                      <div className="absolute text-white/10 font-black text-[140px] leading-none select-none pointer-events-none -bottom-8 left-4">
                        {cert.abbr}
                      </div>

                      <div className="relative z-10 flex flex-col items-center gap-5">
                        {/* Logo Box */}
                        <motion.div 
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.15 }}
                          className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 shadow-lg flex items-center justify-center"
                        >
                          <span className="text-3xl font-black text-white tracking-widest">{cert.abbr}</span>
                        </motion.div>
                        
                        {/* Verified Badge */}
                        <div className="flex items-center gap-2 px-4 py-1 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-xs font-bold text-white uppercase tracking-widest shadow-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          {cert.status}
                        </div>
                      </div>
                    </div>

                    {/* Right Content Area */}
                    <div className="p-6 md:p-8 lg:p-10 flex-1 flex flex-col justify-center bg-white">
                      <div className="flex items-center gap-2 text-indigo-600 mb-2 text-sm font-bold tracking-wide">
                        <Award className="w-4 h-4" />
                        Official Certification
                      </div>
                      
                      <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-1 tracking-tight">
                        {cert.label}
                      </h3>
                      <p className="text-base text-slate-500 font-medium mb-3">
                        {cert.fullName}
                      </p>
                      
                      <p className="text-slate-600 text-sm leading-relaxed mb-4 max-w-xl">
                        {cert.description}
                      </p>

                      <div className="h-px bg-slate-100 mb-4 w-full" />

                      <div className="grid sm:grid-cols-2 gap-y-2 gap-x-6 mb-4 max-w-2xl">
                        {cert.points.map((point, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm text-slate-700 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto">
                        <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                            <svg className="w-4 h-4 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                            </svg>
                          </div>
                          <p className="text-sm text-slate-600 font-semibold">{cert.regBody}</p>
                        </div>
                      </div>
                    </div>

                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next Button */}
            <button 
              onClick={next}
              className="absolute -right-4 lg:-right-12 z-20 w-12 h-12 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-200 hover:shadow-lg transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {certifications.map((_, i) => (
              <button 
                key={i}
                onClick={() => go(i, i > active ? 1 : -1)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-indigo-600' : 'w-2 bg-slate-300'}`}
              />
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-xs text-slate-400 mt-10 flex items-center justify-center gap-1.5"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          All registrations are verifiable through official government portals
        </motion.p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
    </section>
  )
}

export default TrustedBy
