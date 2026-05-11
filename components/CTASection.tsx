'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Mail, Calendar, CheckCircle2, Sparkles } from 'lucide-react'

const CTASection = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-white border-t border-slate-100">
      {/* Editorial Grid Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full flex flex-col items-center"
        >
          {/* Classical Marker */}
          <div className="flex items-center gap-4 mb-14">
            <div className="h-px w-8 bg-blue-900/20" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-blue-900 uppercase">
              Phase 04 // Deployment
            </span>
            <div className="h-px w-8 bg-blue-900/20" />
          </div>

          {/* Heading */}
          <h2 className="text-5xl md:text-7xl font-serif text-slate-900 leading-[1.1] mb-8 tracking-tight">
            Ready to explore what{' '}
            <span className="italic text-blue-900">
              AI can do
            </span>{' '}
            for your business?
          </h2>

          <p className="text-lg md:text-xl text-slate-600 mb-14 max-w-2xl mx-auto leading-relaxed font-medium">
            Let&apos;s have a conversation about your challenges and how thoughtful AI solutions can transform your enterprise operations.
          </p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-6 justify-center w-full sm:w-auto"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-none bg-slate-900 text-white font-bold text-[12px] uppercase tracking-[0.2em] hover:bg-blue-900 transition-all duration-500 shadow-xl shadow-slate-200"
            >
              <Calendar className="w-4 h-4" />
              Schedule a Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="mailto:connect@perfionixai.com"
              className="group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-none bg-white text-slate-900 font-bold text-[12px] uppercase tracking-[0.2em] border border-slate-200 hover:border-slate-900 transition-all duration-500"
            >
              <Mail className="w-4 h-4" />
              Get in Touch
            </Link>
          </motion.div>

          {/* Trust points */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16"
          >
            {['Free Consultation', 'No Commitment Required', 'Response within 24 Hours'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-blue-900 rounded-none" />
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">{item}</span>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}

export default CTASection
