'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const ContactHero = () => {
  return (
    <section className="relative min-h-[50vh] flex items-center bg-white pt-28 pb-12 overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/5 via-transparent to-sky-600/5" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,71,171,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,71,171,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Floating Shapes — CSS only */}
      <div className="absolute top-20 right-[20%] w-32 h-32 bg-gradient-to-br from-blue-500/10 to-sky-500/10 rounded-3xl blur-sm animate-float" />
      <div className="absolute bottom-20 left-[15%] w-24 h-24 bg-gradient-to-br from-sky-500/10 to-blue-500/10 rounded-full blur-sm animate-float-slow" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center">
          {/* Classical Section Marker */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <div className="h-px w-8 bg-blue-900/30" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-blue-900 uppercase">
              Section 01 // Inquiry
            </span>
            <div className="h-px w-8 bg-blue-900/30" />
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-serif text-slate-900 mb-8 leading-tight tracking-tight"
          >
            Get in{' '}
            <span className="italic text-blue-900">
              Touch
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
          >
            Have a project idea or question? Let&apos;s create something extraordinary together.
          </motion.p>

          {/* Quick Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <a
              href="#contact-form"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-blue-600 rounded-none font-semibold text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
            >
              Send a Message
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="mailto:connect@perfionixai.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-slate-100 border border-slate-200 rounded-none font-semibold text-slate-700 hover:bg-slate-200 transition-all"
            >
              connect@perfionixai.com
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ContactHero
