'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Linkedin, Instagram, Twitter } from 'lucide-react'

const ContactInfo = () => {
  const contactCards = [
    {
      icon: Mail,
      title: 'Email Us',
      value: 'connect@perfionixai.com',
      href: 'mailto:connect@perfionixai.com',
      gradient: 'from-orange-500 to-orange-600',
    },
    {
      icon: Phone,
      title: 'Call Us',
      value: '+91 6261330148',
      href: 'tel:+916261330148',
      gradient: 'from-rose-500 to-pink-600',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      value: 'Nagpur, Maharashtra, India',
      href: '#',
      gradient: 'from-purple-500 to-purple-600',
    },
    {
      icon: Clock,
      title: 'Working Hours',
      value: 'Mon - Sat: 9AM - 7PM',
      href: '#',
      gradient: 'from-pink-500 to-rose-600',
    },
  ]

  const socials = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ]

  return (
    <section className="relative py-16 bg-[#0a0a0f] overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactCards.map((card, index) => {
            const Icon = card.icon
            return (
              <motion.a
                key={card.title}
                href={card.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative p-6 bg-[#111118] rounded-2xl border border-white/5 hover:border-orange-500/30 transition-all duration-300 overflow-hidden"
              >
                {/* Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />

                <div className="relative">
                  <div className={`w-12 h-12 bg-gradient-to-br ${card.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm text-slate-500 mb-1">{card.title}</p>
                  <p className="text-white font-medium">{card.value}</p>
                </div>
              </motion.a>
            )
          })}
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-4 mt-10"
        >
          <span className="text-slate-500 text-sm">Follow us:</span>
          {socials.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.href}
                className="w-10 h-10 bg-white/5 hover:bg-gradient-to-br hover:from-orange-500 hover:to-rose-500 rounded-xl flex items-center justify-center border border-white/10 hover:border-transparent transition-all duration-300"
              >
                <Icon className="w-5 h-5 text-slate-400 hover:text-white" />
              </a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default ContactInfo
