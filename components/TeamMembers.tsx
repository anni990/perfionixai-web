'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Linkedin, Twitter, Github, Crown, FlaskConical, Layers, type LucideIcon } from 'lucide-react'

interface SocialLinks {
  linkedin?: string
  twitter?: string
  github?: string
}

interface TeamMember {
  tag: string
  name: string
  role: string
  expertise: string
  image: string
  imagePosition: string
  reverseLayout?: boolean
  icon: LucideIcon
  socials: SocialLinks
}

const SOCIAL_ITEMS = [
  { key: 'linkedin', label: 'Linkedin', icon: Linkedin },
  { key: 'twitter', label: 'Twitter', icon: Twitter },
  { key: 'github', label: 'Github', icon: Github },
] as const

const TEAM_MEMBERS: TeamMember[] = [
  {
    tag: 'CHIEF_EXECUTIVE // CORE_ARCHITECTURE',
    name: 'Shubham Rahangdale',
    role: 'Founder & CEO',
    expertise: 'Visionary founder leading Perfionix AI with a mission to make artificial intelligence accessible and impactful. Driving innovation, strategy, and building world-class AI solutions.',
    image: '/images/shubham-rahangdale.jpg',
    imagePosition: 'object-[50%_12%]',
    icon: Crown,
    socials: { linkedin: '#', twitter: '#', github: '#' },
  },
  {
    tag: 'CHIEF_OPERATIONS // FULLSTACK_AI',
    name: 'Aniket Kumar Mishra',
    role: 'COO & Fullstack AI Developer',
    expertise: 'End-to-end AI deployment, responsive interfaces, and full-stack technical orchestration.',
    image: '/images/aniket-kumar-mishra.jpg',
    imagePosition: 'object-center',
    reverseLayout: true,
    icon: Layers,
    socials: { linkedin: '#', github: '#' },
  },
  {
    tag: 'CHIEF_TECHNOLOGY // AI_RESEARCH',
    name: 'Malay Jain',
    role: 'CTO & Innovative Researcher',
    expertise: 'Deep learning research, exploratory AI models, and algorithmic experimentation.',
    image: '/Malay.jpg',
    imagePosition: 'object-center',
    icon: FlaskConical,
    socials: { linkedin: '#', github: '#' },
  },
]

/** Renders a full-width horizontal leadership profile card matching the executive showcase layout. */
const TeamProfileCard = ({ member, index }: { member: TeamMember; index: number }) => {
  const Icon = member.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="bg-slate-50/80 border border-slate-200 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] p-6 sm:p-8 md:p-10 lg:p-14 relative group overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-600/10 transition-all duration-700" />

        <div
          className={`relative z-10 flex flex-col ${
            member.reverseLayout ? 'md:flex-row-reverse' : 'md:flex-row'
          } gap-8 md:gap-10 lg:gap-12 md:items-center`}
        >
          {/* Image Section */}
          <div className="relative flex-shrink-0 mx-auto md:mx-0">
            <div className="absolute -inset-3 sm:-inset-4 border border-blue-600/10 transition-all duration-500" />
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 overflow-hidden rounded-full bg-slate-50 border border-slate-100">
              <Image
                src={member.image}
                alt={member.name}
                fill
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 320px"
                quality={85}
                className={`object-cover ${member.imagePosition} transition-all duration-700 grayscale group-hover:grayscale-0`}
              />
            </div>
            <div className="absolute top-0 right-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-blue-600 flex items-center justify-center text-white shadow-xl z-20">
              <Icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-4 mb-4 lg:mb-6">
              <span className="text-xs font-mono text-blue-600 break-words">{member.tag}</span>
            </div>
            <h3 className="text-3xl sm:text-4xl lg:text-6xl font-serif text-slate-900 mb-3 lg:mb-4 tracking-tighter leading-none break-words">
              {member.name}
            </h3>
            <p className="text-xl lg:text-2xl text-blue-600 font-serif italic mb-6 lg:mb-8">{member.role}</p>
            <p className="text-lg lg:text-xl text-slate-600 font-serif leading-relaxed italic border-l-4 border-slate-100 pl-6 lg:pl-8 mb-8 lg:mb-10 max-w-2xl">
              &quot;{member.expertise}&quot;
            </p>

            {/* Socials */}
            <div className="flex flex-wrap items-center gap-6 border-t border-slate-100 pt-8">
              {SOCIAL_ITEMS.map(({ key, label, icon: SocialIcon }) => {
                const href = member.socials[key]
                if (!href) return null
                return (
                  <a
                    key={key}
                    href={href}
                    className="text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-2 font-mono text-xs uppercase tracking-widest"
                  >
                    <SocialIcon className="w-4 h-4" /> {label}
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const TeamMembers = () => {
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

        {/* Vertical Stack of Full-Width Horizontal Profile Sections */}
        <div>
          {TEAM_MEMBERS.map((member, index) => (
            <div key={member.name}>
              {index > 0 && (
                <div className="my-12 md:my-16 flex items-center" aria-hidden="true">
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                </div>
              )}
              <TeamProfileCard member={member} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TeamMembers
