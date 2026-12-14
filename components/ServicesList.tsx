'use client'

import Image from 'next/image'
import Link from 'next/link'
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
  ArrowRight
} from 'lucide-react'

const ServicesList = () => {
  const services = [
    {
      id: 1,
      number: '01',
      icon: Route,
      title: 'AI Strategy & Consulting',
      category: 'STRATEGY',
      description: 'Strategic planning, technology assessment, and implementation roadmaps tailored to your enterprise objectives.',
      image: '/images/services/ai-strat.jpg'
    },
    {
      id: 2,
      number: '02',
      icon: TrendingUp,
      title: 'Predictive Analytics',
      category: 'INTELLIGENCE',
      description: 'Transform your data into actionable assets with advanced forecasting models and trend analysis solutions.',
      image: '/images/services/analytics.jpg'
    },
    {
      id: 3,
      number: '03',
      icon: MessageSquare,
      title: 'Natural Language Processing',
      category: 'NLP RESEARCH',
      description: 'Build intelligent conversational systems and document processing solutions that master human language.',
      image: '/images/services/nlp.jpg'
    },
    {
      id: 4,
      number: '04',
      icon: Eye,
      title: 'Computer Vision',
      category: 'OPTICAL AI',
      description: 'Implement image recognition and object detection systems for precision quality control and automation.',
      image: '/images/services/vision.jpg'
    },
    {
      id: 5,
      number: '05',
      icon: Database,
      title: 'Generative AI & LLMs',
      category: 'GEN AI',
      description: 'Harness large language models for specialized content creation and RAG-powered enterprise automation.',
      image: '/images/services/genai.jpg'
    },
    {
      id: 6,
      number: '06',
      icon: Cog,
      title: 'AI Automation',
      category: 'AUTOMATION',
      description: 'Automate high-complexity business processes with intelligent workflow orchestration and autonomous systems.',
      image: '/images/services/automation.jpg'
    },
    {
      id: 7,
      number: '07',
      icon: Cloud,
      title: 'Cloud AI Infrastructure',
      category: 'SYSTEMS',
      description: 'Deploy and scale robust AI solutions with optimized MLOps infrastructure and cost-efficient management.',
      image: '/images/services/cloud.jpg'
    },
    {
      id: 8,
      number: '08',
      icon: Code,
      title: 'Custom AI Development',
      category: 'ENGINEERING',
      description: 'End-to-end software engineering with seamless AI integration for specialized enterprise microservices.',
      image: '/images/services/custom.jpg'
    },
    {
      id: 9,
      number: '09',
      icon: Layers,
      title: 'Data Architecture',
      category: 'DATA TECH',
      description: 'Build resilient data pipelines and warehouses that serve as the bedrock for your AI initiatives.',
      image: '/images/services/data.jpg'
    },
  ]

  return (
    <section className="relative pt-12 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-slate-200" />
            <span className="text-xs font-black text-slate-400 uppercase tracking-[0.4em]">Expertise</span>
            <div className="w-12 h-px bg-slate-200" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter mb-6">
            Our <span className="italic font-serif">Services</span>
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative h-[450px] w-full overflow-hidden bg-slate-900 cursor-pointer shadow-xl shadow-slate-200/50"
              >
                {/* Background Image */}
                <Image
                  src={service.image}
                  alt={`${service.title} — Perfionix AI ${service.category.toLowerCase()} service in Nagpur`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                  className="object-cover opacity-70 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700 ease-in-out"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:from-slate-950/100 group-hover:via-slate-950/70 transition-all duration-500" />
                
                {/* Content */}
                <div className="relative h-full p-10 flex flex-col justify-between z-10">
                  {/* Top Section */}
                  <div className="flex justify-between items-start">
                    {/* Big Background Number */}
                    <span className="text-7xl font-serif font-bold text-white/10 select-none transform -translate-x-4 -translate-y-4 group-hover:text-white/5 transition-colors">
                      {service.number}
                    </span>
                    
                    {/* Category Badge */}
                    <div className="px-4 py-1.5 border border-white/20 rounded-full backdrop-blur-sm group-hover:border-white/40 transition-colors">
                      <span className="text-[10px] font-bold text-white uppercase tracking-widest">
                        {service.category}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Section */}
                  <div className="relative">
                    {/* Title */}
                    <h3 className="text-3xl md:text-4xl font-serif text-white leading-tight mb-4 transform group-hover:-translate-y-2 transition-transform duration-500">
                      {service.title}
                    </h3>
                    
                    {/* Description (Reveal on Hover) */}
                    <p className="text-slate-300 text-sm font-medium leading-relaxed max-w-[280px] opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      {service.description}
                    </p>

                    {/* Bottom Utility (Arrow) */}
                    <div className="mt-8 flex justify-end">
                      <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300">
                        <ArrowRight className="w-5 h-5 text-white group-hover:text-slate-900 transform group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Strategic CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 tracking-tight">
              Ready to build the future?
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/contact"
                className="px-10 py-4 bg-slate-900 text-white font-black hover:bg-indigo-600 transition-all"
              >
                Launch Your Project
              </Link>
              <Link
                href="/collaboration"
                className="px-10 py-4 border border-slate-900 text-slate-900 font-black hover:bg-slate-900 hover:text-white transition-all"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default ServicesList
