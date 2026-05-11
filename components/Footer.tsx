'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram, ArrowRight, Heart, Github, Globe } from 'lucide-react'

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
    <footer className="relative bg-[#020617] overflow-hidden pt-24 pb-0">
      {/* Background Architecture */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px]" />
        
        {/* Editorial Glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px] translate-y-1/2" />
        
        {/* Technical Border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-16 lg:gap-12 mb-20">

          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-8">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative">
                <div className="absolute -inset-2 bg-blue-600/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/20 bg-white/5 flex items-center justify-center backdrop-blur-sm group-hover:border-blue-500/50 transition-all duration-500">
                  <Image src="/PerfioNix logo.png" alt="Perfionix AI" width={48} height={48} className="w-8 h-8 object-contain" />
                </div>
              </div>
              <div>
                <span className="text-xl font-bold text-white block tracking-tight">Perfionix <span className="text-blue-500">AI</span></span>
                <span className="text-[9px] text-blue-400 font-mono font-bold uppercase tracking-[0.2em] opacity-60">Intelligence Architects</span>
              </div>
            </Link>

            <p className="text-base text-slate-400 leading-relaxed max-w-sm">
              &quot;Engineering the future of industrial intelligence through ethical, 
              high-fidelity AI solutions that empower the global enterprise.&quot;
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 text-slate-400 group">
                <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center group-hover:border-blue-500/30 transition-colors">
                  <Mail className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-0.5">Inquiry Channel</div>
                  <a href="mailto:connect@perfionixai.com" className="text-sm hover:text-white transition-colors">connect@perfionixai.com</a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-slate-400 group">
                <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center group-hover:border-blue-500/30 transition-colors">
                  <Phone className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-0.5">Direct Line</div>
                  <a href="tel:+916261330148" className="text-sm hover:text-white transition-colors">+91 6261330148</a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-500">
                <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-blue-500/50" />
                </div>
                <div>
                  <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-0.5">Operational Base</div>
                  <div className="text-sm">Nagpur, MH, India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Directory Sections */}
          <div className="lg:col-span-1">
            <div className="text-[10px] font-mono text-blue-500 font-black uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
              <span className="opacity-40">01 //</span> NAVIGATION
            </div>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-all hover:translate-x-2 flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-1">
            <div className="text-[10px] font-mono text-blue-500 font-black uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
              <span className="opacity-40">02 //</span> PRODUCTS
            </div>
            <ul className="space-y-4">
              {products.map((product) => (
                <li key={product.label}>
                  <Link href={product.href} className="text-sm text-slate-400 hover:text-white transition-all font-serif italic hover:translate-x-2 flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {product.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="text-[10px] font-mono text-blue-500 font-black uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
              <span className="opacity-40">03 //</span> ENTERPRISE
            </div>
            <div className="grid grid-cols-1 gap-4">
              {services.map((service) => (
                <Link key={service.label} href={service.href} className="group p-4 bg-white/5 border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.08] transition-all rounded-xl flex items-center justify-between">
                  <div>
                    <div className="text-sm text-white mb-0.5">{service.label}</div>
                    <div className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">Specialized Core</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-blue-500 transition-colors" />
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Bottom Architectural Line */}
        <div className="relative pt-12 pb-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            
            {/* Social Matrix */}
            <div className="flex items-center gap-4">
              <div className="text-[9px] font-mono text-slate-600 uppercase tracking-[0.3em] mr-4 hidden lg:block">CONNECT MATRIX</div>
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600/10 hover:border-blue-500/30 transition-all duration-500"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>

            {/* Copyright & Identity */}
            <div className="flex flex-col items-center gap-2">
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] text-center">
                &copy; {currentYear} PERFIONIX AI TECHNOLOGY PVT. LTD. // NAGPUR_IN
              </div>
              <div className="flex items-center gap-2 text-[9px] font-bold text-slate-600 uppercase tracking-widest">
                <span>CRAFTED WITH</span>
                <Heart className="w-3 h-3 text-rose-600 animate-pulse" />
                <span>FOR THE INTELLIGENT FRONTIER</span>
              </div>
            </div>

            {/* Final CTA */}
            <Link
              href="/collaboration"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-950 font-bold text-sm overflow-hidden transition-all duration-500"
            >
              <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <span className="relative z-10 group-hover:text-white transition-colors">Initiate Partnership</span>
              <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 group-hover:text-white transition-all" />
            </Link>

          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
