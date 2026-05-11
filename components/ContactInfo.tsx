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
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      icon: Phone,
      title: 'Call Us',
      value: '+91 6261330148',
      href: 'tel:+916261330148',
      gradient: 'from-sky-500 to-sky-600',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      value: 'Nagpur, Maharashtra, India',
      href: '#',
      gradient: 'from-indigo-500 to-indigo-600',
    },
    {
      icon: Clock,
      title: 'Working Hours',
      value: 'Mon - Sat: 9AM - 7PM',
      href: '#',
      gradient: 'from-blue-600 to-indigo-700',
    },
  ]

  const socials = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ]

  return (
    <section className="relative py-16 bg-white overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                className="group relative p-8 bg-white rounded-none border border-slate-200 hover:border-slate-900 transition-all duration-500 overflow-hidden shadow-sm hover:shadow-2xl flex flex-col min-h-[220px]"
              >
                {/* Classical Marker */}
                <span className="absolute top-6 right-6 text-[9px] font-bold tracking-[0.4em] text-slate-300 group-hover:text-blue-900 transition-colors">
                  0{index + 1}
                </span>

                <div className="relative flex-1 flex flex-col justify-between">
                  <div className="mb-6">
                    <div className="w-10 h-10 border border-slate-200 rounded-none flex items-center justify-center group-hover:bg-slate-900 group-hover:border-slate-900 transition-all duration-500">
                      <Icon className="w-4 h-4 text-slate-900 group-hover:text-white transition-colors" />
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mb-2 font-bold">{card.title}</p>
                    <p className="text-base md:text-lg text-slate-900 font-serif font-medium leading-tight group-hover:translate-x-1 transition-transform break-words">
                      {card.value}
                    </p>
                  </div>
                </div>

                {/* Bottom Decorative Line */}
                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-slate-100">
                  <div className="h-full bg-blue-900 w-0 group-hover:w-full transition-all duration-700 ease-in-out" />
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
                className="w-10 h-10 bg-slate-100 hover:bg-blue-600 rounded-xl flex items-center justify-center border border-slate-200 hover:border-transparent transition-all duration-300"
              >
                <Icon className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
              </a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default ContactInfo
