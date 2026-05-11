'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Mail, Calendar, CheckCircle2, Sparkles } from 'lucide-react'

const CTASection = () => {
  return (
    <section className="relative py-28 overflow-hidden bg-[#0A0A16] border-b border-white/5">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full flex flex-col items-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 mb-10 bg-white/5 border border-white/10 rounded-full shadow-sm">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-indigo-200 font-semibold tracking-wide">Let's Build Together</span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
            Ready to explore what{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400">
              AI can do
            </span>{' '}
            for you?
          </h2>

          <p className="text-lg md:text-xl text-indigo-100/60 mb-14 max-w-2xl mx-auto leading-relaxed">
            Let's have a conversation about your challenges and how thoughtful AI solutions can transform your business.
          </p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-indigo-950 font-bold text-[15px] hover:bg-indigo-50 hover:scale-[1.02] transition-all duration-300 shadow-xl"
            >
              <Calendar className="w-5 h-5" />
              Schedule a Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="mailto:connect@perfionixai.com"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 text-white font-bold text-[15px] border border-white/10 hover:bg-white/10 hover:scale-[1.02] transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
              Get in Touch
            </Link>
          </motion.div>

          {/* Trust points */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 flex flex-wrap justify-center gap-6 md:gap-10 text-sm font-medium text-indigo-200/40"
          >
            {['Free Consultation', 'No Commitment Required', 'Response within 24 Hours'].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-500/80" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}

export default CTASection
