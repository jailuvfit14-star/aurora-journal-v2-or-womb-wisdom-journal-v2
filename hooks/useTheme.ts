import { useEffect, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

export type Theme = 'light' | 'dark'

export function useTheme() {
  const [theme, setTheme, isInitialized] = useLocalStorage<Theme>('theme', 'light')

  useEffect(() => {
    if (!isInitialized) return

    const root = window.document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(theme)
  }, [theme, isInitialized])

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return { theme, toggleTheme }
}
