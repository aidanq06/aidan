'use client'

import { useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  }, [])

  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  function toggleTheme() {
    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)
    try {
      localStorage.setItem('aq-portfolio-theme', nextTheme)
    } catch {
      // Keep the current page usable when storage is unavailable.
    }
  }

  return (
    <div className="site-controls">
      <button className="theme-toggle" type="button" onClick={toggleTheme}>
        <span className="theme-dot" aria-hidden="true" />
        {nextTheme === 'light' ? 'Light mode' : 'Dark mode'}
      </button>
    </div>
  )
}
