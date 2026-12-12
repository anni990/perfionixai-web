'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowRight } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks: Array<{ href: string; label: string; external?: boolean }> = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/products', label: 'Products' },
    { href: '/industries', label: 'Industries' },
    { href: '/collaboration', label: 'Collaborate' },
    { href: '/team', label: 'Team' },
    { href: 'https://trainings.perfionixai.com/', label: 'AI Training', external: true },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm'
        : 'bg-white/80 backdrop-blur-md border-b border-slate-200/40'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm group-hover:border-indigo-200 transition-colors">
              <Image
                src="/PerfioNix logo.png"
                alt="Perfionix AI Logo"
                width={36}
                height={36}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-base text-slate-900 tracking-tight">Perfionix AI</span>
              <span className="text-[10px] text-slate-400 font-medium">AI Product Company</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive = !item.external && pathname === item.href
              const classes = `relative px-3 xl:px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-all duration-200 rounded-lg ${
                isActive
                  ? 'text-slate-900 bg-slate-50'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`

              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classes}
                  >
                    <span className="relative z-10">{item.label}</span>
                  </a>
                )
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={classes}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-1 left-3 right-3 h-[1.5px] bg-slate-900 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-700 transition-colors shadow-sm"
            >
              Contact Us
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-slate-100"
          >
            <div className="px-4 py-3 bg-white space-y-1">
                {navLinks.map((item, index) => {
                  const isActive = !item.external && pathname === item.href
                  const mobileClasses = `flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                    isActive
                      ? 'text-slate-900 bg-slate-50 border-l-2 border-slate-900'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                    >
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={mobileClasses}
                          onClick={() => setIsOpen(false)}
                        >
                          {item.label}
                          <ArrowRight className="w-3.5 h-3.5 transition-colors text-slate-300" />
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className={mobileClasses}
                          onClick={() => setIsOpen(false)}
                        >
                          {item.label}
                          <ArrowRight className={`w-3.5 h-3.5 transition-colors ${isActive ? 'text-slate-900' : 'text-slate-300'}`} />
                        </Link>
                      )}
                    </motion.div>
                  )
                })}
              <div className="pt-2 pb-1">
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-slate-700 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
