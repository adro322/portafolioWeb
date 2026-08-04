'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Code2, ExternalLink } from 'lucide-react'
import { useApp } from './app-provider'
import { Reveal } from './reveal'
import { PROJECTS, T } from '@/lib/content'

export function Projects() {
  const { lang } = useApp()
  const t = T[lang].projects
  const [[index, dir], setState] = useState<[number, number]>([0, 0])

  const paginate = (d: number) =>
    setState(([i]) => [(i + d + PROJECTS.length) % PROJECTS.length, d])

  const project = PROJECTS[index]

  return (
    <section id="projects" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-sm font-medium text-primary">
            {'// '}
            {t.tag}
          </p>
          <div className="flex items-end justify-between gap-4">
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {t.title}
            </h2>
            <div className="hidden gap-2 sm:flex">
              <button
                onClick={() => paginate(-1)}
                aria-label={t.prev}
                className="grid size-10 place-items-center rounded-full border border-border transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                onClick={() => paginate(1)}
                aria-label={t.next}
                className="grid size-10 place-items-center rounded-full border border-border transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-8 overflow-hidden rounded-2xl border border-border bg-card">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={project.id}
                custom={dir}
                initial={{ opacity: 0, x: dir >= 0 ? 60 : -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir >= 0 ? -60 : 60 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="grid gap-6 p-6 sm:p-10 md:grid-cols-2"
              >
                <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl ring-1 ring-border bg-card">
                    <img
                        src={project.image}
                        alt={project[lang].title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        onError={(event) => {
                          const target = event.currentTarget
                          const fallback = '/capturas/project-placeholder.svg'
                          if (target.src !== fallback) target.src = fallback
                        }}
                    />
                </div>

                <div className="flex flex-col justify-center">
                  <h3 className="text-2xl font-bold">{project[lang].title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {project[lang].desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      <Code2 className="size-4" />
                      {t.code}
                    </a>
                    {project.demo.trim().length > 0 ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                      >
                        <ExternalLink className="size-4" />
                        {t.demo}
                      </a>
                    ) : (
                      <span
                        className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-semibold text-primary-foreground opacity-50 blur-sm"
                        aria-disabled="true"
                      >
                        <ExternalLink className="size-4" />
                        {t.demo}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={() => paginate(-1)}
            aria-label={t.prev}
            className="grid size-10 place-items-center rounded-full border border-border transition-colors hover:bg-accent hover:text-accent-foreground sm:hidden"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex gap-2">
            {PROJECTS.map((p, i) => (
              <button
                key={p.id}
                aria-label={p.es.title}
                onClick={() => setState(([prev]) => [i, i > prev ? 1 : -1])}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-6 bg-primary' : 'w-2 bg-border'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => paginate(1)}
            aria-label={t.next}
            className="grid size-10 place-items-center rounded-full border border-border transition-colors hover:bg-accent hover:text-accent-foreground sm:hidden"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
