"use client"

import CollaborationForm from '@/components/CollaborationForm'
import TrustedCollaboration from '@/components/TrustedCollaboration'
import { motion } from 'framer-motion'
import { HeartHandshake, Rocket, MessageSquare, FileCheck, ArrowRight } from 'lucide-react'

const steps = [
  { icon: MessageSquare, title: 'Submit', desc: 'Share your vision' },
  { icon: FileCheck, title: 'Review', desc: 'We evaluate fit' },
  { icon: HeartHandshake, title: 'Connect', desc: 'Discovery call' },
  { icon: Rocket, title: 'Launch', desc: 'Begin partnership' },
]

export default function CollaborationPage() {
  return (
    <div className="bg-[#0a0a0f]">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center pt-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-purple-500/10 via-transparent to-transparent rounded-full" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-8"
          >
            <HeartHandshake className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">Partnership Program</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
          >
            Let&apos;s Build
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              Something Great
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12"
          >
            Partner with Perfionix AI to transform your ideas into intelligent solutions.
            We collaborate with startups, enterprises, and innovators.
          </motion.p>

          {/* Process Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 md:gap-2"
          >
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="flex items-center">
                  <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-purple-400" />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-semibold text-white">{step.title}</div>
                      <div className="text-xs text-slate-500">{step.desc}</div>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="hidden md:block w-5 h-5 text-slate-600 mx-2" />
                  )}
                </div>
              )
            })}
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-8 mt-12 pt-12 border-t border-white/5"
          >
            {[
              { value: '48h', label: 'Response Time' },
              { value: '50+', label: 'Partners' },
              { value: '100%', label: 'NDA Ready' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <CollaborationForm />
      <TrustedCollaboration />
    </div>
  )
}
