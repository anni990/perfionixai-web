'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/products', label: 'Products' },
    { href: '/industries', label: 'Industries' },
    { href: '/collaboration', label: 'Collaborate' },
    { href: '/team', label: 'Team' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-slate-950/95 backdrop-blur-xl border-b border-slate-800/50 shadow-lg shadow-black/10'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center group">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-rose-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition-all duration-300" />
                <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-slate-700 group-hover:border-orange-500/50 transition-all duration-300 bg-slate-900">
                  <Image
                    src="/PerfioNix logo.png"
                    alt="Perfionix AI Logo"
                    width={44}
                    height={44}
                    className="w-full h-full object-cover"
                    priority
                  />
                </div>
              </div>
              <div className="flex flex-col ml-3">
                <span className="font-bold text-xl text-white font-space tracking-tight">Perfionix AI</span>
                <span className="text-xs text-slate-500 font-medium">AI Product Company</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative px-4 py-2 text-slate-400 hover:text-white transition-colors duration-200 group"
              >
                <span className="relative z-10 text-sm font-medium">{item.label}</span>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-rose-500 group-hover:w-2/3 transition-all duration-300" />
              </Link>
            ))}

            <Link
              href="/contact"
              className="group relative ml-4 px-5 py-2.5 rounded-xl font-medium text-white overflow-hidden transition-all duration-300 hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-rose-600" />
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-rose-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative flex items-center gap-2 text-sm">
                Contact Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-slate-400 hover:text-white focus:outline-none p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-orange-500/50 transition-all backdrop-blur-xl"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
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
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="px-2 pt-2 pb-4">
                <div className="bg-slate-900/95 backdrop-blur-xl rounded-2xl border border-slate-800/50 shadow-xl shadow-black/20 overflow-hidden">
                  {navLinks.map((item, index) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        className="flex items-center justify-between px-5 py-4 text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all border-b border-slate-800/50 last:border-0"
                        onClick={() => setIsOpen(false)}
                      >
                        <span className="font-medium">{item.label}</span>
                        <ArrowRight className="w-4 h-4 opacity-50" />
                      </Link>
                    </motion.div>
                  ))}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navLinks.length * 0.05 }}
                    className="p-4"
                  >
                    <Link
                      href="/contact"
                      className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-xl font-medium text-white bg-gradient-to-r from-orange-600 to-rose-600 hover:from-orange-500 hover:to-rose-500 transition-all"
                      onClick={() => setIsOpen(false)}
                    >
                      <Sparkles className="w-4 h-4" />
                      Contact Us
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default Navbar
