/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Anthropic-inspired Warm Color Palette
        // Primary accent - Warm Coral
        coral: {
          DEFAULT: '#d97757',
          50: '#fef7f4',
          100: '#fceee8',
          200: '#f9d5c7',
          300: '#f4b69e',
          400: '#ec8e6d',
          500: '#d97757',
          600: '#c45f3f',
          700: '#a34a32',
          800: '#853d2c',
          900: '#6d3428',
        },
        // Warm sand/cream backgrounds
        sand: {
          DEFAULT: '#faf9f0',
          50: '#fdfcf7',
          100: '#faf9f0',
          200: '#f5f3e6',
          300: '#ebe8d6',
          400: '#d8d4be',
          500: '#c4bfa4',
          600: '#a9a387',
          700: '#8a8672',
          800: '#6b685a',
          900: '#504e44',
        },
        // Warm neutrals for text
        warmSlate: {
          50: '#f8f7f5',
          100: '#f0efeb',
          200: '#e2e0d9',
          300: '#ccc9bf',
          400: '#a8a499',
          500: '#87867f',
          600: '#6b6a64',
          700: '#565550',
          800: '#3d3c38',
          900: '#131314',
        },
        // Keep primary for backwards compatibility but map to coral
        primary: {
          DEFAULT: '#d97757',
          50: '#fef7f4',
          100: '#fceee8',
          200: '#f9d5c7',
          300: '#f4b69e',
          400: '#ec8e6d',
          500: '#d97757',
          600: '#c45f3f',
          700: '#a34a32',
          800: '#853d2c',
          900: '#6d3428',
          950: '#4a2419',
        },
        // Secondary - softer warm tone
        secondary: {
          DEFAULT: '#e8a54a',
          50: '#fef9ed',
          100: '#fcf0d4',
          200: '#f8dea8',
          300: '#f4c872',
          400: '#e8a54a',
          500: '#d98a2e',
          600: '#c06d23',
          700: '#a05320',
          800: '#834221',
          900: '#6c371f',
        },
        // Keep accent for compatibility
        accent: {
          DEFAULT: '#e8a54a',
          50: '#fef9ed',
          100: '#fcf0d4',
          200: '#f8dea8',
          300: '#f4c872',
          400: '#e8a54a',
          500: '#d98a2e',
          600: '#c06d23',
          700: '#a05320',
          800: '#834221',
          900: '#6c371f',
        },
        // Dark theme option (for dark sections)
        dark: {
          DEFAULT: '#131314',
          50: '#f8f7f5',
          100: '#f0efeb',
          200: '#e2e0d9',
          300: '#ccc9bf',
          400: '#a8a499',
          500: '#87867f',
          600: '#6b6a64',
          700: '#565550',
          800: '#3d3c38',
          900: '#131314',
          950: '#0a0a0b',
        },
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
        'space': ['Space Grotesk', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        // Neural Network Animations
        'pulse-node': 'pulseNode 3s ease-in-out infinite',
        'pulse-node-delayed': 'pulseNode 3s ease-in-out 1s infinite',
        'line-draw': 'lineDraw 2s ease-out forwards',
        'line-pulse': 'linePulse 4s ease-in-out infinite',
        // Particle Animations
        'float-particle': 'floatParticle 15s linear infinite',
        'float-particle-slow': 'floatParticle 20s linear infinite',
        'drift': 'drift 10s ease-in-out infinite',
        // Text Animations
        'text-reveal': 'textReveal 0.8s ease-out forwards',
        'word-reveal': 'wordReveal 0.6s ease-out forwards',
        // Card Animations
        'card-hover': 'cardHover 0.3s ease-out forwards',
        'tilt-in': 'tiltIn 0.4s ease-out forwards',
        // Counter
        'count-up': 'countUp 2s ease-out forwards',
        // Glow
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        // Stagger
        'stagger-1': 'fadeInUp 0.6s ease-out 0.1s forwards',
        'stagger-2': 'fadeInUp 0.6s ease-out 0.2s forwards',
        'stagger-3': 'fadeInUp 0.6s ease-out 0.3s forwards',
        'stagger-4': 'fadeInUp 0.6s ease-out 0.4s forwards',
        'stagger-5': 'fadeInUp 0.6s ease-out 0.5s forwards',
        'gradient': 'gradient 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        // Neural Network Keyframes
        pulseNode: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.6' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
        },
        lineDraw: {
          '0%': { strokeDashoffset: '100%', opacity: '0' },
          '100%': { strokeDashoffset: '0%', opacity: '1' },
        },
        linePulse: {
          '0%, 100%': { opacity: '0.2', strokeWidth: '1' },
          '50%': { opacity: '0.6', strokeWidth: '1.5' },
        },
        // Particle Keyframes
        floatParticle: {
          '0%': { transform: 'translateY(100vh) translateX(0)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-100vh) translateX(20px)', opacity: '0' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '25%': { transform: 'translate(10px, -10px)' },
          '50%': { transform: 'translate(-5px, 5px)' },
          '75%': { transform: 'translate(-10px, -5px)' },
        },
        // Text Keyframes
        textReveal: {
          '0%': { opacity: '0', transform: 'translateY(20px)', filter: 'blur(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        wordReveal: {
          '0%': { opacity: '0', transform: 'translateY(100%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        // Card Keyframes
        cardHover: {
          '0%': { transform: 'translateY(0) scale(1)' },
          '100%': { transform: 'translateY(-8px) scale(1.02)' },
        },
        tiltIn: {
          '0%': { transform: 'perspective(1000px) rotateX(10deg) rotateY(-10deg)', opacity: '0' },
          '100%': { transform: 'perspective(1000px) rotateX(0) rotateY(0)', opacity: '1' },
        },
        // Glow Keyframes
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(37, 99, 235, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(37, 99, 235, 0.6), 0 0 60px rgba(14, 165, 233, 0.3)' },
        },
        // Counter Keyframes
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'perfionix-gradient': 'linear-gradient(135deg, #d97757 0%, #e8a54a 100%)',
        'perfionix-gradient-light': 'linear-gradient(135deg, #ec8e6d 0%, #f4c872 100%)',
        'coral-gradient': 'linear-gradient(135deg, #d97757 0%, #c45f3f 100%)',
        'warm-gradient': 'linear-gradient(180deg, #fdfcf7 0%, #faf9f0 50%, #f5f3e6 100%)',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.05), 0 10px 20px -2px rgba(0, 0, 0, 0.03)',
        'soft-lg': '0 10px 40px -10px rgba(0, 0, 0, 0.08), 0 2px 10px -2px rgba(0, 0, 0, 0.03)',
        'soft-xl': '0 20px 50px -12px rgba(0, 0, 0, 0.1)',
        'coral-glow': '0 0 20px rgba(217, 119, 87, 0.15), 0 0 40px rgba(217, 119, 87, 0.1)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 10px 40px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
        'warm': '0 4px 20px rgba(19, 19, 20, 0.06)',
        'warm-lg': '0 8px 30px rgba(19, 19, 20, 0.08)',
      },
    },
  },
  plugins: [],
}
