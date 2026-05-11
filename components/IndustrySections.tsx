'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Zap, 
  Shield, 
  TrendingUp, 
  Target, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight,
  Database,
  Cpu,
  BarChart3,
  Network,
  Users,
  Lightbulb,
  Building2,
  Stethoscope,
  Factory,
  ShoppingBag,
  Leaf,
  Globe2,
  Truck,
  GraduationCap,
  Utensils
} from 'lucide-react'

const industries = [
  {
    id: 'agritech',
    name: 'AgriTech',
    icon: Leaf,
    tagline: 'AI-powered farming for sustainable growth',
    title: 'Precision Agriculture AI',
    description: 'Empower farmers with data-driven insights for crop health, yield optimization, and resource management.',
    stats: { efficiency: '40%', savings: '30%', accuracy: '88%' },
    solutions: [
      'Crop Yield Prediction',
      'Soil Health Monitoring',
      'Pest & Disease Detection',
      'Automated Irrigation',
      'Supply Chain Traceability'
    ],
    useCases: ['Yield Optimization', 'Precision Spraying', 'Harvest Planning']
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: Stethoscope,
    tagline: 'Revolutionizing patient care with intelligent systems',
    title: 'AI-Driven Healthcare',
    description: 'Enhance clinical decision-making, patient outcomes, and operational efficiency through medical AI.',
    stats: { efficiency: '30%', savings: '20%', accuracy: '95%' },
    solutions: [
      'Medical Image Analysis',
      'Patient Risk Stratification',
      'Drug Discovery Acceleration',
      'Remote Patient Monitoring',
      'Administrative Automation'
    ],
    useCases: ['Diagnostic Support', 'Resource Allocation', 'Patient Triage']
  },
  {
    id: 'energy',
    name: 'Energy',
    icon: Zap,
    tagline: 'Sustainable energy meets intelligent analytics',
    title: 'Smart Energy Management',
    description: 'Optimize renewable energy generation, grid management, and consumption patterns with advanced AI forecasting.',
    stats: { efficiency: '35%', savings: '25%', accuracy: '92%' },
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
    name: 'FoodTech',
    icon: Utensils,
    tagline: 'AI-driven quality and supply chain excellence',
    title: 'Food Intelligence Systems',
    description: 'Ensure food quality, optimize supply chains, and reduce waste with computer vision and predictive analytics.',
    stats: { efficiency: '50%', savings: '35%', accuracy: '96%' },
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
    name: 'FinTech',
    icon: Building2,
    tagline: 'Intelligent automation for modern finance',
    title: 'Next-Gen Financial AI',
    description: 'Secure, scale, and optimize financial services with advanced fraud detection and algorithmic intelligence.',
    stats: { efficiency: '45%', savings: '35%', accuracy: '99%' },
    solutions: [
      'Fraud Detection & Prevention',
      'Algorithmic Trading',
      'Credit Risk Assessment',
      'Customer Sentiment Analysis',
      'Automated Compliance'
    ],
    useCases: ['KYC/AML Automation', 'Portfolio Management', 'Market Prediction']
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: Factory,
    tagline: 'Smart factories powered by AI',
    title: 'Industry 4.0 Intelligence',
    description: 'Transform production lines into self-optimizing ecosystems with real-time industrial AI.',
    stats: { efficiency: '50%', savings: '40%', accuracy: '94%' },
    solutions: [
      'Defect Detection',
      'Supply Chain Optimization',
      'Predictive Maintenance',
      'Inventory Forecasting',
      'Robotic Process Automation'
    ],
    useCases: ['Quality Control', 'Assembly Line Balance', 'Safety Monitoring']
  },
  {
    id: 'education',
    name: 'Education',
    icon: GraduationCap,
    tagline: 'Personalized learning at scale',
    title: 'EdTech AI Solutions',
    description: 'Create adaptive learning experiences, automate assessments, and provide personalized education paths.',
    stats: { efficiency: '55%', savings: '20%', accuracy: '94%' },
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
    name: 'Retail',
    icon: ShoppingBag,
    tagline: 'AI-enhanced shopping experiences',
    title: 'Cognitive Retail Solutions',
    description: 'Personalize customer journeys and optimize stock levels with deep retail analytics.',
    stats: { efficiency: '25%', savings: '20%', accuracy: '85%' },
    solutions: [
      'Personalized Recommendations',
      'Inventory Optimization',
      'Dynamic Pricing',
      'Visual Search',
      'Customer Loyalty Prediction'
    ],
    useCases: ['Churn Reduction', 'Stock Management', 'A/B Testing']
  },
  {
    id: 'logistics',
    name: 'Logistics',
    icon: Truck,
    tagline: 'Streamline operations with intelligent supply chain management',
    title: 'Smart Logistics & Supply Chain',
    description: 'Streamline operations with route optimization, warehouse automation, and delivery predictions.',
    stats: { efficiency: '35%', savings: '30%', accuracy: '95%' },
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

const IndustrySections = () => {
  const [activeIndustry, setActiveIndustry] = useState(0)
  const activeData = industries[activeIndustry]
  const Icon = activeData.icon

  return (
    <section className="relative py-32 bg-white overflow-hidden">
      {/* Premium Industrial Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        {/* Technical Coordinates */}
        <div className="absolute top-10 left-10 text-[10px] text-slate-300 font-mono rotate-90 origin-left tracking-widest uppercase text-opacity-30">
          PERFIONIX // CORE_SYSTEM // {activeData.id.toUpperCase()}
        </div>
        <div className="absolute bottom-10 right-10 text-[10px] text-slate-300 font-mono tracking-widest uppercase text-opacity-30">
          COORD: 40.7128° N, 74.0060° W
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left mb-12 lg:mb-24 border-l-4 border-blue-600 pl-6 lg:pl-8"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 mb-6 tracking-tight leading-tight md:leading-none">
            Strategic
            <br />
            <span className="text-blue-600 italic">Industry</span> Verticals
          </h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl font-serif italic">
            Tailored artificial intelligence architectures designed for the specific demands of global enterprise sectors.
          </p>
        </motion.div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Sidebar - Industry Tabs */}
          <div className="lg:col-span-3 mb-8 lg:mb-0 w-full min-w-0 overflow-hidden">
            <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible lg:sticky lg:top-32 space-y-0 border-b lg:border-b-0 lg:border-r border-slate-100 scrollbar-hide">
              {industries.map((industry, index) => {
                const isActive = index === activeIndustry

                return (
                  <motion.button
                    key={industry.id}
                    onClick={() => setActiveIndustry(index)}
                    className={`flex-shrink-0 lg:w-full flex items-center justify-between p-4 lg:p-6 text-left transition-all duration-500 group border-b lg:border-b-0 lg:border-r-0 ${
                      isActive
                        ? 'bg-slate-50 border-b-2 lg:border-b-0 lg:border-r-2 border-blue-600'
                        : 'bg-white hover:bg-slate-50/50 border-b-2 border-transparent lg:border-b-0'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className={`text-[10px] lg:text-xs font-mono mb-1 ${isActive ? 'text-blue-600' : 'text-slate-300'}`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className={`text-base lg:text-xl font-serif whitespace-nowrap lg:whitespace-normal transition-colors duration-300 ${
                        isActive ? 'text-slate-900' : 'text-slate-400 group-hover:text-slate-600'
                      }`}>
                        {industry.name}
                      </span>
                    </div>
                    <ArrowRight className={`w-4 h-4 transition-all duration-300 ${
                      isActive ? 'text-blue-600 translate-x-0 opacity-100' : 'text-slate-200 -translate-x-4 opacity-0'
                    }`} />
                  </motion.button>
                )
              })}
            </div>
          </div>

          {/* Right Content Panel */}
          <div className="lg:col-span-9 lg:pl-8 w-full min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="bg-white border border-slate-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)] p-5 md:p-8 relative w-full overflow-hidden"
              >
                {/* Header Content */}
                <div className="relative">
                  <div className="flex flex-col lg:flex-row gap-12">
                      <div className="w-full">
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-12 h-12 bg-blue-600 flex items-center justify-center text-white">
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="text-[10px] font-mono tracking-[0.3em] text-slate-400 uppercase">
                            System // {activeData.id}
                          </span>
                        </div>
                        
                        <h3 className="text-3xl md:text-5xl font-serif text-slate-900 mb-6 tracking-tight break-words">
                          {activeData.title}
                        </h3>
                        
                        <p className="text-lg md:text-xl text-slate-600 font-serif leading-relaxed italic border-l-4 border-slate-100 pl-6 py-1 break-words whitespace-normal">
                          {activeData.description}
                        </p>
                      </div>
                    </div>

                    {/* Stats Box Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                      {[
                        { icon: TrendingUp, label: 'Efficiency Gain', value: activeData.stats.efficiency },
                        { icon: Target, label: 'Cost Savings', value: activeData.stats.savings },
                        { icon: Sparkles, label: 'Accuracy', value: activeData.stats.accuracy },
                      ].map((stat, index) => {
                        const StatIcon = stat.icon
                        return (
                          <div key={index} className="bg-slate-50 border border-slate-100 p-6 group hover:bg-blue-600 hover:border-blue-600 transition-all duration-500">
                            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-3 flex items-center gap-2 group-hover:text-blue-100 transition-colors">
                              <StatIcon className="w-3.5 h-3.5" />
                              {stat.label}
                            </div>
                            <div className="text-4xl font-serif text-slate-900 group-hover:text-white transition-colors">{stat.value}</div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                {/* Solutions Grid */}
                <div className="grid lg:grid-cols-2 gap-12 mt-12 pt-8 border-t border-slate-100">
                  <div className="space-y-8">
                    <h4 className="text-xl md:text-2xl font-serif text-slate-900 flex items-center gap-4">
                      <span className="w-8 h-[1px] bg-blue-600" />
                      Industrial AI Solutions
                    </h4>
                    <ul className="grid grid-cols-1 gap-4">
                      {activeData.solutions.map((solution, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center gap-4 group"
                        >
                          <div className="w-1.5 h-1.5 bg-blue-600" />
                          <span className="text-lg text-slate-700 font-serif group-hover:text-blue-600 transition-colors cursor-default">
                            {solution}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-8">
                    <h4 className="text-xl md:text-2xl font-serif text-slate-900 flex items-center gap-4">
                      <span className="w-8 h-[1px] bg-cyan-600" />
                      Core Use Cases
                    </h4>
                    <div className="grid grid-cols-1 gap-3">
                      {activeData.useCases.map((useCase, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="p-5 bg-slate-50 border border-slate-100 hover:bg-blue-50/50 hover:border-blue-200 transition-all duration-500"
                        >
                          <span className="text-base text-slate-600 font-serif font-medium">{useCase}</span>
                        </motion.div>
                      ))}
                    </div>

                    <a
                      href="/contact"
                      className="group flex items-center justify-between w-full p-6 bg-slate-900 text-white font-serif text-lg hover:bg-blue-600 transition-all duration-500 shadow-xl"
                    >
                      <span>Initialize Strategic Partnership</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Final CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 lg:mt-32 p-8 lg:p-12 bg-white border border-slate-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)] text-center relative overflow-hidden"
        >
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6 tracking-tight">
              Don&apos;t See Your Industry?
            </h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 font-serif italic">
              We build custom AI solutions for any sector. Let&apos;s discuss how AI can transform your specific business.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="/contact"
                className="group flex items-center gap-3 px-8 py-4 bg-blue-600 text-white font-serif text-lg hover:bg-slate-900 transition-all duration-500 shadow-xl shadow-blue-500/20"
              >
                <span>Contact Us Today</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </a>
              <a
                href="/services"
                className="px-8 py-4 border border-slate-200 text-slate-600 font-serif text-lg hover:bg-slate-50 hover:text-slate-900 transition-all duration-300"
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
