'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sprout,
  Heart,
  Zap,
  Utensils,
  CreditCard,
  Factory,
  GraduationCap,
  ShoppingCart,
  Truck,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Users,
  Target,
  Sparkles
} from 'lucide-react'

const IndustrySections = () => {
  const [activeIndustry, setActiveIndustry] = useState(0)

  const industries = [
    {
      id: 'agritech',
      icon: Sprout,
      name: 'AgriTech',
      title: 'Smart Agriculture',
      tagline: 'AI-powered farming for sustainable growth',
      color: 'green',
      gradient: 'from-green-500 to-emerald-500',
      stats: { efficiency: '40%', savings: '30%', accuracy: '95%' },
      description: 'Transform traditional farming with AI-driven insights for crop management, yield optimization, and sustainable agriculture practices.',
      solutions: [
        'Crop Health Detection & Disease Prediction',
        'Yield Forecasting & Optimization',
        'Smart Irrigation Management',
        'Soil Analysis & Nutrient Mapping',
        'Weather-based Farm Planning'
      ],
      useCases: ['Precision Farming', 'Greenhouse Automation', 'Supply Chain Tracking']
    },
    {
      id: 'healthcare',
      icon: Heart,
      name: 'Healthcare',
      title: 'HealthTech AI',
      tagline: 'Revolutionizing patient care with intelligent systems',
      color: 'red',
      gradient: 'from-red-500 to-rose-500',
      stats: { efficiency: '60%', savings: '45%', accuracy: '98%' },
      description: 'Empower healthcare providers with AI diagnostics, predictive analytics, and personalized patient care solutions.',
      solutions: [
        'Medical Image Analysis & Diagnostics',
        'Patient Risk Prediction Models',
        'Drug Discovery Acceleration',
        'Hospital Resource Optimization',
        'Personalized Treatment Plans'
      ],
      useCases: ['Radiology AI', 'Clinical Decision Support', 'Remote Patient Monitoring']
    },
    {
      id: 'energy',
      icon: Zap,
      name: 'Energy',
      title: 'Smart Energy',
      tagline: 'Sustainable energy meets intelligent analytics',
      color: 'yellow',
      gradient: 'from-yellow-500 to-orange-500',
      stats: { efficiency: '35%', savings: '25%', accuracy: '92%' },
      description: 'Optimize renewable energy generation, grid management, and consumption patterns with advanced AI forecasting.',
      solutions: [
        'Power Generation Forecasting',
        'Smart Grid Optimization',
        'Predictive Maintenance',
        'Energy Consumption Analytics',
        'Carbon Footprint Tracking'
      ],
      useCases: ['Solar/Wind Forecasting', 'Battery Management', 'Demand Response']
    },
    {
      id: 'foodtech',
      icon: Utensils,
      name: 'FoodTech',
      title: 'Food Intelligence',
      tagline: 'AI-driven quality and supply chain excellence',
      color: 'orange',
      gradient: 'from-orange-500 to-red-500',
      stats: { efficiency: '50%', savings: '35%', accuracy: '96%' },
      description: 'Ensure food quality, optimize supply chains, and reduce waste with computer vision and predictive analytics.',
      solutions: [
        'Food Quality & Freshness Detection',
        'Nutritional Content Analysis',
        'Demand Forecasting',
        'Supply Chain Optimization',
        'Inventory Management AI'
      ],
      useCases: ['Quality Control', 'Waste Reduction', 'Menu Optimization']
    },
    {
      id: 'fintech',
      icon: CreditCard,
      name: 'FinTech',
      title: 'Financial AI',
      tagline: 'Intelligent automation for modern finance',
      color: 'purple',
      gradient: 'from-purple-500 to-indigo-500',
      stats: { efficiency: '70%', savings: '40%', accuracy: '99%' },
      description: 'Transform financial services with fraud detection, risk assessment, and personalized banking experiences.',
      solutions: [
        'Fraud Detection & Prevention',
        'Credit Risk Scoring',
        'Algorithmic Trading',
        'Customer Behavior Analytics',
        'KYC & Document Automation'
      ],
      useCases: ['Anti-Money Laundering', 'Robo-Advisory', 'Claims Processing']
    },
    {
      id: 'manufacturing',
      icon: Factory,
      name: 'Manufacturing',
      title: 'Industry 4.0',
      tagline: 'Smart factories powered by AI',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      stats: { efficiency: '45%', savings: '30%', accuracy: '97%' },
      description: 'Enable predictive maintenance, quality control, and production optimization with industrial AI solutions.',
      solutions: [
        'Predictive Maintenance',
        'Quality Inspection Automation',
        'Production Optimization',
        'Supply Chain Analytics',
        'Worker Safety Monitoring'
      ],
      useCases: ['Defect Detection', 'OEE Optimization', 'Digital Twin']
    },
    {
      id: 'education',
      icon: GraduationCap,
      name: 'Education',
      title: 'EdTech AI',
      tagline: 'Personalized learning at scale',
      color: 'cyan',
      gradient: 'from-cyan-500 to-blue-500',
      stats: { efficiency: '55%', savings: '20%', accuracy: '94%' },
      description: 'Create adaptive learning experiences, automate assessments, and provide personalized education paths.',
      solutions: [
        'Adaptive Learning Platforms',
        'Automated Essay Grading',
        'Student Performance Prediction',
        'Content Recommendation',
        'Virtual Teaching Assistants'
      ],
      useCases: ['LMS Integration', 'Skill Gap Analysis', 'Plagiarism Detection']
    },
    {
      id: 'retail',
      icon: ShoppingCart,
      name: 'Retail',
      title: 'Smart Retail',
      tagline: 'AI-enhanced shopping experiences',
      color: 'pink',
      gradient: 'from-pink-500 to-rose-500',
      stats: { efficiency: '40%', savings: '25%', accuracy: '93%' },
      description: 'Drive sales with personalized recommendations, inventory optimization, and customer analytics.',
      solutions: [
        'Personalized Recommendations',
        'Demand Forecasting',
        'Dynamic Pricing',
        'Customer Segmentation',
        'Visual Search & Try-On'
      ],
      useCases: ['Chatbots', 'Shelf Analytics', 'Loyalty Programs']
    },
    {
      id: 'logistics',
      icon: Truck,
      name: 'Logistics',
      title: 'Smart Logistics',
      tagline: 'Optimized supply chains with AI',
      color: 'emerald',
      gradient: 'from-emerald-500 to-green-500',
      stats: { efficiency: '35%', savings: '30%', accuracy: '95%' },
      description: 'Streamline operations with route optimization, warehouse automation, and delivery predictions.',
      solutions: [
        'Route Optimization',
        'Warehouse Automation',
        'Delivery Time Prediction',
        'Fleet Management',
        'Last-Mile Optimization'
      ],
      useCases: ['Autonomous Vehicles', 'Drone Delivery', 'Real-time Tracking']
    }
  ]

  const activeData = industries[activeIndustry]
  const Icon = activeData.icon

  return (
    <section className="relative py-20 bg-[#0a0a0f] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Select Your Industry
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Explore tailored AI solutions designed for your specific sector
          </p>
        </motion.div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Sidebar - Industry Tabs */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-2">
              {industries.map((industry, index) => {
                const TabIcon = industry.icon
                const isActive = index === activeIndustry

                return (
                  <motion.button
                    key={industry.id}
                    onClick={() => setActiveIndustry(index)}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r ' + industry.gradient + ' shadow-lg'
                        : 'bg-white/5 hover:bg-white/10 border border-white/5'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isActive ? 'bg-white/20' : 'bg-white/5'
                    }`}>
                      <TabIcon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`font-semibold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                        {industry.name}
                      </div>
                      <div className={`text-xs truncate ${isActive ? 'text-white/70' : 'text-slate-500'}`}>
                        {industry.tagline}
                      </div>
                    </div>
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="w-2 h-2 bg-white rounded-full"
                      />
                    )}
                  </motion.button>
                )
              })}
            </div>
          </div>

          {/* Right Content Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Header Card */}
                <div className={`relative bg-gradient-to-br from-[#111118] to-[#0d0d12] rounded-2xl border border-white/5 p-8 overflow-hidden`}>
                  {/* Gradient accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${activeData.gradient}`} />
                  <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${activeData.gradient} opacity-5 rounded-full blur-3xl`} />

                  <div className="relative">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${activeData.gradient} text-white text-xs font-medium mb-4`}>
                          <Icon className="w-3 h-3" />
                          {activeData.name}
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                          {activeData.title}
                        </h3>
                        <p className="text-slate-400">
                          {activeData.description}
                        </p>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mt-8">
                      {[
                        { icon: TrendingUp, label: 'Efficiency Gain', value: activeData.stats.efficiency },
                        { icon: Target, label: 'Cost Savings', value: activeData.stats.savings },
                        { icon: Sparkles, label: 'Accuracy', value: activeData.stats.accuracy },
                      ].map((stat, index) => {
                        const StatIcon = stat.icon
                        return (
                          <div key={index} className="text-center p-4 bg-white/5 rounded-xl">
                            <StatIcon className={`w-5 h-5 mx-auto mb-2 text-${activeData.color}-400`} />
                            <div className="text-2xl font-bold text-white">{stat.value}</div>
                            <div className="text-xs text-slate-500">{stat.label}</div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Solutions Grid */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-[#111118] rounded-2xl border border-white/5 p-6">
                    <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${activeData.gradient} flex items-center justify-center`}>
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </div>
                      AI Solutions
                    </h4>
                    <ul className="space-y-3">
                      {activeData.solutions.map((solution, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-start gap-3 text-sm"
                        >
                          <div className={`w-1.5 h-1.5 rounded-full bg-${activeData.color}-400 mt-2 flex-shrink-0`} />
                          <span className="text-slate-300">{solution}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#111118] rounded-2xl border border-white/5 p-6">
                    <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${activeData.gradient} flex items-center justify-center`}>
                        <Users className="w-4 h-4 text-white" />
                      </div>
                      Use Cases
                    </h4>
                    <div className="space-y-3">
                      {activeData.useCases.map((useCase, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className={`p-3 bg-${activeData.color}-500/10 border border-${activeData.color}-500/20 rounded-lg`}
                        >
                          <span className="text-sm text-slate-300">{useCase}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA */}
                    <a
                      href="/contact"
                      className={`mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r ${activeData.gradient} text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300`}
                    >
                      Discuss Your Project
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-br from-[#111118] to-[#0d0d12] rounded-2xl border border-white/5 p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Don&apos;t See Your Industry?
            </h3>
            <p className="text-slate-400 max-w-xl mx-auto mb-8">
              We build custom AI solutions for any sector. Let&apos;s discuss how AI can transform your specific business.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] transition-all duration-300"
              >
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/5 transition-all duration-300"
              >
                View All Services
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default IndustrySections
