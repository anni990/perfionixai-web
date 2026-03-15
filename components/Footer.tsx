'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  ArrowRight,
  Heart,
  Sparkles
} from 'lucide-react'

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
    { label: 'Covexis AI', href: '/products#covexis' },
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
    <footer className="relative bg-[#0a0a0f] border-t border-slate-800/50 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-orange-500/[0.03] rounded-full filter blur-[150px]" />
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-rose-500/[0.03] rounded-full filter blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center group mb-6">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-rose-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition-all duration-300" />
                <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
                  <Image
                    src="/PerfioNix logo.png"
                    alt="Perfionix AI Logo"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="ml-3">
                <span className="font-bold text-xl text-white font-space">Perfionix AI</span>
                <span className="block text-xs text-slate-500">AI Product Company</span>
              </div>
            </Link>
            <p className="text-slate-400 leading-relaxed mb-6 max-w-md">
              Empowering industries with intelligent AI innovation. We build thoughtful
              AI solutions that enhance human capabilities and drive business transformation.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="mailto:connect@perfionixai.com"
                className="flex items-center gap-3 text-slate-400 hover:text-orange-400 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center group-hover:border-orange-500/50 transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">connect@perfionixai.com</span>
              </a>
              <a
                href="tel:+916261330148"
                className="flex items-center gap-3 text-slate-400 hover:text-orange-400 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center group-hover:border-orange-500/50 transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm">+91 6261330148</span>
              </a>
              <div className="flex items-center gap-3 text-slate-400">
                <div className="w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-sm">Nagpur, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 font-space">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group text-sm"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-6 font-space">Products</h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product.href}>
                  <Link
                    href={product.href}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group text-sm"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {product.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 font-space">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group text-sm"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-white hover:border-orange-500/50 hover:bg-slate-800 transition-all"
                  aria-label={social.label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            })}
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>&copy; {currentYear} Perfionix AI Technology Pvt. Ltd.</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> in India
            </span>
          </div>

          {/* CTA */}
          <Link
            href="/collaboration"
            className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-400 hover:bg-orange-500/20 transition-all text-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>Partner with Us</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
