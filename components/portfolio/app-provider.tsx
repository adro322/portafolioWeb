'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'

type Theme = 'dark' | 'light'
type Lang = 'es' | 'en'

type AppContextValue = {
  theme: Theme
  lang: Lang
  toggleTheme: () => void
  toggleLang: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark')
  const [lang, setLang] = useState<Lang>('es')

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('portfolio-theme') as
      | Theme
      | null
    const storedLang = window.localStorage.getItem('portfolio-lang') as
      | Lang
      | null
    if (storedTheme) setTheme(storedTheme)
    if (storedLang) setLang(storedLang)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('dark', 'light')
    root.classList.add(theme)
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem('portfolio-lang', lang)
  }, [lang])

  const toggleTheme = () =>
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  const toggleLang = () => setLang((l) => (l === 'es' ? 'en' : 'es'))

  return (
    <AppContext.Provider value={{ theme, lang, toggleTheme, toggleLang }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
