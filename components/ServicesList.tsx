'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Route,
  TrendingUp,
  MessageSquare,
  Eye,
  Cog,
  Database,
  Cloud,
  Code,
  Layers,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react'

const ServicesList = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const services = [
    {
      id: 1,
      number: '01',
      icon: Route,
      title: 'AI Strategy & Consulting',
      shortDesc: 'Roadmap Design',
      description: 'We help you navigate the AI landscape with strategic planning, technology assessment, and implementation roadmaps tailored to your business objectives.',
      tags: ['Strategy', 'Assessment', 'ROI Planning'],
    },
    {
      id: 2,
      number: '02',
      icon: TrendingUp,
      title: 'Predictive Analytics',
      shortDesc: 'Data-Driven Insights',
      description: 'Transform your data into actionable insights with advanced forecasting models, trend analysis, and predictive intelligence solutions.',
      tags: ['Forecasting', 'Analytics', 'Insights'],
    },
    {
      id: 3,
      number: '03',
      icon: MessageSquare,
      title: 'Natural Language Processing',
      shortDesc: 'Language AI',
      description: 'Build intelligent conversational AI, sentiment analysis systems, and document processing solutions that understand human language.',
      tags: ['Chatbots', 'NLP', 'Text Analysis'],
    },
    {
      id: 4,
      number: '04',
      icon: Eye,
      title: 'Computer Vision',
      shortDesc: 'Visual Intelligence',
      description: 'Implement image recognition, object detection, and visual analysis systems for quality control, security, and automation.',
      tags: ['Detection', 'Recognition', 'OCR'],
    },
    {
      id: 5,
      number: '05',
      icon: Database,
      title: 'Generative AI & LLMs',
      shortDesc: 'Next-Gen AI',
      description: 'Harness the power of large language models and generative AI for content creation, RAG systems, and intelligent automation.',
      tags: ['LLM', 'RAG', 'Gen AI'],
    },
    {
      id: 6,
      number: '06',
      icon: Cog,
      title: 'AI Automation',
      shortDesc: 'Smart Workflows',
      description: 'Automate complex business processes with intelligent workflow automation, document processing, and decision systems.',
      tags: ['RPA', 'Workflows', 'Automation'],
    },
    {
      id: 7,
      number: '07',
      icon: Cloud,
      title: 'Cloud AI Infrastructure',
      shortDesc: 'Scalable Deployment',
      description: 'Deploy and scale AI solutions on cloud platforms with optimized infrastructure, monitoring, and cost management.',
      tags: ['AWS', 'GCP', 'MLOps'],
    },
    {
      id: 8,
      number: '08',
      icon: Code,
      title: 'Custom Development',
      shortDesc: 'Full-Stack Solutions',
      description: 'End-to-end software development with AI integration, from web applications to mobile solutions and APIs.',
      tags: ['Web', 'Mobile', 'APIs'],
    },
    {
      id: 9,
      number: '09',
      icon: Layers,
      title: 'Data Engineering',
      shortDesc: 'Data Infrastructure',
      description: 'Build robust data pipelines, warehouses, and lakes that power your AI and analytics initiatives.',
      tags: ['ETL', 'Pipelines', 'Data Lakes'],
    },
  ]

  return (
    <section className="relative py-20 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-16"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              What We Do
            </h2>
            <p className="text-slate-500">9 specialized services to power your AI journey</p>
          </div>
          <a
            href="/contact"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-orange-400 border border-orange-500/30 rounded-full hover:bg-orange-500/10 transition-colors"
          >
            Get Quote
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Services List */}
        <div className="space-y-4">
          {services.map((service, index) => {
            const Icon = service.icon
            const isHovered = hoveredId === service.id

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group cursor-pointer"
              >
                <div className={`relative border-b border-white/5 py-6 md:py-8 transition-all duration-300 ${isHovered ? 'border-orange-500/30' : ''}`}>
                  {/* Background highlight */}
                  <div className={`absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />

                  <div className="relative flex items-start md:items-center gap-4 md:gap-8">
                    {/* Number */}
                    <span className={`text-sm font-mono transition-colors duration-300 ${isHovered ? 'text-orange-400' : 'text-slate-600'}`}>
                      {service.number}
                    </span>

                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${isHovered ? 'bg-orange-500/20' : 'bg-white/5'}`}>
                      <Icon className={`w-5 h-5 transition-colors duration-300 ${isHovered ? 'text-orange-400' : 'text-slate-500'}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
                        <h3 className={`text-lg md:text-xl font-semibold transition-colors duration-300 ${isHovered ? 'text-white' : 'text-slate-300'}`}>
                          {service.title}
                        </h3>
                        <span className="text-xs text-slate-600 md:px-2 md:py-1 md:bg-white/5 md:rounded">
                          {service.shortDesc}
                        </span>
                      </div>

                      {/* Expanded content */}
                      <motion.div
                        initial={false}
                        animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-slate-500 mt-3 max-w-2xl">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {service.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 text-xs bg-white/5 text-slate-400 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    {/* Arrow */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isHovered ? 'bg-orange-500 text-white' : 'bg-white/5 text-slate-600'}`}>
                      <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-0.5' : ''}`} />
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-slate-500 mb-6">
            Don&apos;t see what you need? We build custom solutions too.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] transition-all duration-300"
            >
              Start a Project
              <ArrowUpRight className="w-5 h-5" />
            </a>
            <a
              href="/collaboration"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/5 transition-all duration-300"
            >
              Partner With Us
            </a>
          </div>
        </motion.div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 pt-12 border-t border-white/5"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '50+', label: 'Projects Delivered' },
              { value: '99%', label: 'Client Satisfaction' },
              { value: '24/7', label: 'Support Available' },
              { value: '3x', label: 'Faster Deployment' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ServicesList
