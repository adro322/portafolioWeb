'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Download, Sparkles } from 'lucide-react'
import { useApp } from './app-provider'
import { T } from '@/lib/content'
import DecryptedText from '@/components/DecryptedText'


export function Hero() {
  const { lang } = useApp()
  const t = T[lang].hero

  const goTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
       <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 relative z-10 pointer-events-none">
        {/* Contenedor interno para reactivar los clics solo en el contenido */}
        <div className="pointer-events-auto">
          <motion.span
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
          >
            <Sparkles className="size-3.5" />
            {t.badge}
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/70" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-balance text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
          >
            <DecryptedText
              text="Adriano Zuloaga"
              animateOn="view"
              speed={90}
              maxIterations={15}
            />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-4 min-h-10 font-mono text-base text-primary sm:text-lg md:text-xl"
          >
            <span className="text-muted-foreground">{'> '}</span>
            <DecryptedText
              text={t.subtitle}
              animateOn="view"
              speed={90}
              maxIterations={20}
            />
            <span className="caret-blink ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 bg-primary align-middle" />
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground"
          >
            {t.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <button
              onClick={() => goTo('projects')}
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5"
            >
              {t.viewProjects}
              <ArrowDown className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="/cv-adriano-zuloaga.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Download className="size-4" />
              {t.downloadCv}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
