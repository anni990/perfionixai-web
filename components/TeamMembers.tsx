'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Linkedin, Twitter, Github, Crown, Code2, Cpu, FlaskConical, Layers, ArrowRight } from 'lucide-react'

const TeamMembers = () => {
  const teamMembers = [
    {
      name: 'Shubham Rahangdale',
      role: 'Founder & CEO',
      expertise: 'Visionary founder leading Perfionix AI with a mission to make artificial intelligence accessible and impactful. Driving innovation, strategy, and building world-class AI solutions.',
      image: '/images/shubham-rahangdale.jpg',
      icon: Crown,
      featured: true,
      socials: { linkedin: '#', twitter: '#', github: '#' }
    },
    {
      name: 'Aniket Kumar Mishra',
      role: 'COO & Fullstack AI Developer',
      expertise: 'End-to-end AI deployment, responsive interfaces, and full-stack technical orchestration.',
      image: '/aniket_profile_image_1.jpg',
      icon: Layers,
      socials: { linkedin: '#', github: '#' }
    },
    {
      name: 'Malay Jain',
      role: 'CTO & Innovative Researcher',
      expertise: 'Deep learning research, exploratory AI models, and algorithmic experimentation.',
      image: '/Malay.jpg',
      icon: FlaskConical,
      socials: { linkedin: '#', github: '#' }
    }
  ]

  const ceo = teamMembers[0]
  const otherMembers = teamMembers.slice(1)

  return (
    <section className="relative py-32 bg-white overflow-hidden">
      {/* Background Architecture */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-left mb-24 border-l-4 border-blue-600 pl-8"
        >
          <h2 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6 tracking-tight leading-none">
            Strategic
            <br />
            <span className="text-blue-600 italic">Personnel</span> Directory
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl font-serif italic leading-relaxed">
            A specialized collective of intelligence architects and research experts dedicated to industrial excellence.
          </p>
        </motion.div>

        {/* Featured CEO Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-slate-50/80 border border-slate-200 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] p-8 md:p-14 relative group overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-600/10 transition-all duration-700" />
            
            <div className="relative z-10 flex flex-col lg:flex-row gap-12 lg:items-center">
              {/* Image Section */}
              <div className="relative flex-shrink-0">
                <div className="absolute -inset-4 border border-blue-600/10 transition-all duration-500" />
                <div className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden rounded-full bg-slate-50 border border-slate-100">
                  <Image
                    src={ceo.image}
                    alt={ceo.name}
                    fill
                    sizes="(max-width: 768px) 256px, 320px"
                    quality={85}
                    className="object-cover object-[50%_12%] transition-all duration-700 grayscale group-hover:grayscale-0"
                  />
                </div>
                <div className="absolute top-0 right-0 w-16 h-16 bg-blue-600 flex items-center justify-center text-white shadow-xl z-20">
                  <Crown className="w-8 h-8" />
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-xs font-mono text-blue-600">CHIEF_EXECUTIVE // CORE_ARCHITECTURE</span>
                </div>
                <h3 className="text-5xl md:text-6xl font-serif text-slate-900 mb-4 tracking-tighter leading-none">{ceo.name}</h3>
                <p className="text-2xl text-blue-600 font-serif italic mb-8">{ceo.role}</p>
                <p className="text-xl text-slate-600 font-serif leading-relaxed italic border-l-4 border-slate-100 pl-8 mb-10 max-w-2xl">
                  &quot;{ceo.expertise}&quot;
                </p>

                {/* Socials */}
                <div className="flex items-center gap-6 border-t border-slate-100 pt-8">
                  <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                    <Linkedin className="w-4 h-4" /> Linkedin
                  </a>
                  <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                    <Twitter className="w-4 h-4" /> Twitter
                  </a>
                  <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                    <Github className="w-4 h-4" /> Github
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Members Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {otherMembers.map((member, index) => {
            const Icon = member.icon
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex flex-col h-full bg-slate-50/80 border border-slate-200 p-8 hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.1)] transition-all duration-500 relative overflow-hidden"
              >
                {/* Header: Image & Role Icon */}
                <div className="flex items-start justify-between mb-8">
                  <div className="relative">
                    <div className="absolute -inset-2 border border-blue-600/10 transition-all duration-500" />
                    <div className="relative w-24 h-24 overflow-hidden rounded-full border border-slate-100 bg-slate-50">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      />
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Member Info */}
                <div className="flex-1 mb-8">
                  <h4 className="text-2xl font-serif text-slate-900 mb-1 leading-tight tracking-tight">
                    {member.name}
                  </h4>
                  <p className="text-sm font-mono text-blue-600 mb-4 uppercase tracking-widest">{member.role}</p>
                  <p className="text-base text-slate-500 font-serif italic leading-relaxed">
                    {member.expertise}
                  </p>
                </div>

                {/* Footer Social Link */}
                <div className="pt-6 border-t border-slate-100 mt-auto">
                  <a 
                    href="#" 
                    className="flex items-center justify-between group/link text-slate-400 hover:text-blue-600 transition-colors"
                  >
                    <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase">Connect Profile</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TeamMembers
