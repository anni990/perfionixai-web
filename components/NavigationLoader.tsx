'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function NavigationLoader() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)
  const pathname = usePathname()
  const t1 = useRef<NodeJS.Timeout | null>(null)
  const t2 = useRef<NodeJS.Timeout | null>(null)

  // Register service worker once on mount
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }
  }, [])

  // Complete + hide bar when route changes
  useEffect(() => {
    setProgress(100)
    const hide = setTimeout(() => {
      setVisible(false)
      setProgress(0)
    }, 350)
    return () => clearTimeout(hide)
  }, [pathname])

  // Start progress bar on internal link click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest('a')
      if (
        link?.href &&
        !link.href.includes('#') &&
        link.href.startsWith(window.location.origin)
      ) {
        const target = new URL(link.href).pathname
        if (target !== pathname) {
          setVisible(true)
          setProgress(25)
          t1.current = setTimeout(() => setProgress(55), 150)
          t2.current = setTimeout(() => setProgress(75), 400)
        }
      }
    }

    document.addEventListener('click', handleClick)
    return () => {
      document.removeEventListener('click', handleClick)
      if (t1.current) clearTimeout(t1.current)
      if (t2.current) clearTimeout(t2.current)
    }
  }, [pathname])

  if (!visible) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)] transition-all ease-out"
        style={{ width: `${progress}%`, transitionDuration: progress === 100 ? '200ms' : '400ms' }}
      />
    </div>
  )
}
