'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import {
  Code,
  FileText,
  TrendingUp,
  Mic,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Zap
} from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'AICodePractitioner',
    tagline: 'AI Learning Platform',
    description: 'Master AI & ML through hands-on coding challenges with 500+ problems, 6 learning tracks, and real-time code execution.',
    icon: Code,
    features: ['500+ Problems', '6 Tracks', 'Monaco Editor', 'Gamification'],
    link: '/products#aicodepractitioner',
    status: 'Live',
    gradient: 'from-violet-500 to-purple-600',
    bgGradient: 'from-violet-500/5 to-purple-500/5'
  },
  {
    id: 2,
    name: 'DocNavigator AI',
    tagline: 'Documentation Intelligence',
    description: 'Turn any documentation into an AI-powered knowledge base using RAG technology for instant answers.',
    icon: FileText,
    features: ['RAG System', 'Doc Crawling', 'Smart Search'],
    link: '/products#docnavigator',
    status: 'Live',
    gradient: 'from-amber-500 to-orange-600',
    bgGradient: 'from-amber-500/5 to-orange-500/5'
  },
  {
    id: 3,
    name: 'Friday AI',
    tagline: 'Voice Assistant',
    description: 'Multilingual AI voice assistant with real-time speech recognition supporting Hindi, English & more.',
    icon: Mic,
    features: ['Multilingual', 'Voice Recognition', 'Natural Response'],
    link: '/products#friday',
    status: 'Live',
    gradient: 'from-rose-500 to-pink-500',
    bgGradient: 'from-rose-500/5 to-pink-500/5'
  },
  {
    id: 4,
    name: 'RenewForecast',
    tagline: 'Energy AI',
    description: 'AI-powered renewable energy forecasting for solar and wind power plants with real-time weather integration.',
    icon: TrendingUp,
    features: ['Solar Forecast', 'Wind Prediction', 'Weather Integration'],
    link: '/products#renewforecast',
    status: 'Live',
    gradient: 'from-yellow-500 to-orange-500',
    bgGradient: 'from-yellow-500/5 to-orange-500/5'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const }
  }
}

const ProductsShowcase = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 bg-[#0d1117] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-white/[0.03] border border-white/[0.08] rounded-full">
            <Zap className="w-4 h-4 text-orange-400" />
            <span className="text-sm text-slate-400">Our Products</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI-Powered{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">
              Product Suite
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            AI-powered solutions built to solve real-world business challenges and enhance productivity.
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {products.map((product) => {
            const Icon = product.icon
            return (
              <motion.div
                key={product.id}
                variants={cardVariants}
                className="group"
              >
                <Link href={product.link} className="block h-full">
                  <div className="relative h-full p-6 md:p-8 bg-white/[0.02] border border-white/[0.06] rounded-2xl hover:border-orange-500/20 hover:bg-white/[0.03] transition-all duration-300 overflow-hidden">
                    {/* Background gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${product.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                    {/* Status Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <span className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                        {product.status}
                      </span>
                    </div>

                    <div className="relative z-10">
                      {/* Icon */}
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>

                      {/* Content */}
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-orange-400 mb-4 font-medium">{product.tagline}</p>
                      <p className="text-slate-400 leading-relaxed mb-6">
                        {product.description}
                      </p>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {product.features.map((feature, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 text-xs bg-white/[0.03] text-slate-400 rounded-full border border-white/[0.06]"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="flex items-center gap-2 text-orange-400 font-medium group-hover:text-rose-400 transition-colors">
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>

        {/* View All Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-white font-medium hover:border-orange-500/30 hover:bg-white/[0.04] transition-all duration-300"
          >
            <Sparkles className="w-5 h-5 text-orange-400" />
            <span>View All Products</span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default ProductsShowcase
