'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Linkedin, Twitter, Github, Crown, Code2, Cpu, FlaskConical, Layers } from 'lucide-react'

const TeamMembers = () => {
  const teamMembers = [
    {
      name: 'Shubham Rahangdale',
      role: 'Founder & CEO',
      expertise: 'Visionary founder leading Perfionix AI with a mission to make artificial intelligence accessible and impactful. Driving innovation, strategy, and building world-class AI solutions.',
      image: '/shubham CEO.png',
      icon: Crown,
      color: 'orange',
      featured: true,
      socials: { linkedin: '#', twitter: '#', github: '#' }
    },
    {
      name: 'Nikky Bisen',
      role: 'Python Developer',
      expertise: 'Python automation, data pipelines, API integrations',
      image: '/Nikky B .png',
      icon: Code2,
      color: 'blue',
      socials: { linkedin: '#', github: '#' }
    },
    {
      name: 'Atul Jaitwar',
      role: 'Software Engineer',
      expertise: 'Cloud-native apps, performance optimization',
      image: '/atul jaitwar.jpg',
      icon: Cpu,
      color: 'cyan',
      socials: { linkedin: '#', github: '#' }
    },
    {
      name: 'Aniket Kumar Mishra',
      role: 'Fullstack AI Developer',
      expertise: 'End-to-end AI solutions, full-stack development',
      image: '/aniket_profile_image_1.jpg',
      icon: Layers,
      color: 'purple',
      socials: { linkedin: '#', github: '#' }
    },
    {
      name: 'Malay Jain',
      role: 'Innovative Researcher',
      expertise: 'AI research, experimentation & novel approaches',
      image: '/Malay.jpg',
      icon: FlaskConical,
      color: 'green',
      socials: { linkedin: '#', github: '#' }
    }
  ]

  const ceo = teamMembers[0]
  const otherMembers = teamMembers.slice(1)

  const colorMap: Record<string, { bg: string; border: string; text: string; glow: string }> = {
    orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400', glow: 'shadow-orange-500/20' },
    blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400', glow: 'shadow-blue-500/20' },
    cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', text: 'text-cyan-400', glow: 'shadow-cyan-500/20' },
    purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400', glow: 'shadow-purple-500/20' },
    green: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', glow: 'shadow-emerald-500/20' },
  }

  return (
    <section className="relative py-20 bg-[#0a0a0f] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Leadership & Experts
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A diverse team of strategists, engineers, and researchers
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* CEO Featured Card - Spans 2 columns on large screens */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 lg:col-span-4"
          >
            <div className="group relative h-full bg-gradient-to-br from-[#111118] to-[#0d0d12] rounded-3xl border border-white/5 hover:border-orange-500/30 transition-all duration-500 overflow-hidden">
              {/* Glow Effect */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl group-hover:bg-orange-500/10 transition-all" />

              <div className="relative p-8 md:p-10 h-full flex flex-col md:flex-row gap-8 items-center">
                {/* Image */}
                <div className="relative flex-shrink-0">
                  {/* Outer Circle Outline */}
                  <div className="absolute -inset-3 rounded-full border-2 border-orange-500/30 group-hover:border-orange-500/50 transition-all" />
                  <div className="absolute -inset-6 rounded-full border border-orange-500/10 group-hover:border-orange-500/20 transition-all" />

                  <div className="relative w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-orange-500/30 group-hover:border-orange-500/50 transition-all shadow-2xl shadow-orange-500/10">
                    <Image
                      src={ceo.image}
                      alt={ceo.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  {/* Crown Badge */}
                  <div className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-br from-orange-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg z-10">
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-500/10 rounded-full border border-orange-500/20 mb-4">
                    <span className="text-xs font-medium text-orange-400">Leadership</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{ceo.name}</h3>
                  <p className="text-lg text-orange-400 font-medium mb-4">{ceo.role}</p>
                  <p className="text-slate-400 mb-6 leading-relaxed">{ceo.expertise}</p>

                  {/* Social Links */}
                  <div className="flex gap-3 justify-center md:justify-start">
                    <a href="#" className="w-10 h-10 bg-white/5 hover:bg-orange-500/20 rounded-xl flex items-center justify-center border border-white/10 hover:border-orange-500/30 transition-all">
                      <Linkedin className="w-4 h-4 text-slate-400 hover:text-orange-400" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/5 hover:bg-orange-500/20 rounded-xl flex items-center justify-center border border-white/10 hover:border-orange-500/30 transition-all">
                      <Twitter className="w-4 h-4 text-slate-400 hover:text-orange-400" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/5 hover:bg-orange-500/20 rounded-xl flex items-center justify-center border border-white/10 hover:border-orange-500/30 transition-all">
                      <Github className="w-4 h-4 text-slate-400 hover:text-orange-400" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Other Team Members - Smaller Cards */}
          {otherMembers.map((member, index) => {
            const Icon = member.icon
            const colors = colorMap[member.color]
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={`group relative h-full bg-[#111118] rounded-2xl border border-white/5 hover:${colors.border} transition-all duration-300 overflow-hidden`}>
                  <div className="p-6">
                    {/* Header with Image and Icon */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="relative">
                        {/* Outer Circle Outlines */}
                        <div className={`absolute -inset-2 rounded-full border ${colors.border} group-hover:border-opacity-70 transition-all`} />
                        <div className={`absolute -inset-4 rounded-full border border-white/5 group-hover:border-white/10 transition-all`} />

                        <div className={`relative w-16 h-16 rounded-full overflow-hidden border-2 ${colors.border} group-hover:border-opacity-70 transition-all`}>
                          <Image
                            src={member.image}
                            alt={member.name}
                            fill
                            sizes="(max-width: 768px) 50vw, 25vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <div className={`w-10 h-10 ${colors.bg} rounded-full flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${colors.text}`} />
                      </div>
                    </div>

                    {/* Info */}
                    <h4 className="text-lg font-semibold text-white mb-1 group-hover:text-white transition-colors">
                      {member.name}
                    </h4>
                    <p className={`text-sm font-medium ${colors.text} mb-3`}>{member.role}</p>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4">{member.expertise}</p>

                    {/* Social Links */}
                    <div className="flex gap-2">
                      {member.socials.linkedin && (
                        <a href="#" className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-all">
                          <Linkedin className="w-3.5 h-3.5 text-slate-500 hover:text-white" />
                        </a>
                      )}
                      {member.socials.twitter && (
                        <a href="#" className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-all">
                          <Twitter className="w-3.5 h-3.5 text-slate-500 hover:text-white" />
                        </a>
                      )}
                      {member.socials.github && (
                        <a href="#" className="w-8 h-8 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-all">
                          <Github className="w-3.5 h-3.5 text-slate-500 hover:text-white" />
                        </a>
                      )}
                    </div>
                  </div>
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
