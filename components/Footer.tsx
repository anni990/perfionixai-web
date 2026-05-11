'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, ArrowRight, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Products', href: '/products' },
    { label: 'Industries', href: '/industries' },
    { label: 'Our Team', href: '/team' },
  ]

  const products = [
    { label: 'Click4AI', href: '/products#click4ai' },
    { label: 'DocNavigator AI', href: '/products#docnavigator' },
    { label: 'Friday AI', href: '/products#friday' },
    { label: 'RenewForecast', href: '/products#renewforecast' },
  ]

  const services = [
    { label: 'AI Consulting', href: '/services' },
    { label: 'Machine Learning', href: '/services' },
    { label: 'Predictive Analytics', href: '/services' },
    { label: 'Process Automation', href: '/services' },
  ]

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/company/perfionix-ai-solutions', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com/perfionixai', label: 'Twitter' },
    { icon: Instagram, href: 'https://www.instagram.com/perfionix_ai.io', label: 'Instagram' },
  ]

  return (
    <footer className="relative bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 bg-white/5">
                <Image src="/PerfioNix logo.png" alt="Perfionix AI" width={40} height={40} className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="font-bold text-base text-white block">Perfionix AI</span>
                <span className="text-[10px] text-white/40 font-medium">AI Product Company</span>
              </div>
            </Link>

            <p className="text-sm text-white/50 leading-relaxed mb-6 max-w-sm">
              Empowering industries with intelligent AI innovation. We build thoughtful AI solutions that enhance human capabilities and drive business transformation.
            </p>

            <div className="space-y-3">
              <a href="mailto:connect@perfionixai.com" className="flex items-center gap-3 text-white/50 hover:text-white transition-colors group text-sm">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                connect@perfionixai.com
              </a>
              <a href="tel:+916261330148" className="flex items-center gap-3 text-white/50 hover:text-white transition-colors text-sm">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                +91 6261330148
              </a>
              <div className="flex items-center gap-3 text-white/40 text-sm">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                Nagpur, Maharashtra, India
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm">Products</h4>
            <ul className="space-y-2.5">
              {products.map((product) => (
                <li key={product.label}>
                  <Link href={product.href} className="text-sm text-white/50 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {product.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm">Services</h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.label}>
                  <Link href={service.href} className="text-sm text-white/50 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-white/10" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                  aria-label={social.label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-white/30">
            <span>&copy; {currentYear} Perfionix AI Technology Pvt. Ltd.</span>
            <span>·</span>
            <span className="flex items-center gap-1">Made with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> in India</span>
          </div>

          <Link
            href="/collaboration"
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-600/30 transition-all text-sm font-medium"
          >
            Partner with Us
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
