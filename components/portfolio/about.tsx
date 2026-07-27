'use client'

import { GraduationCap } from 'lucide-react'
import { useApp } from './app-provider'
import { Reveal } from './reveal'
import { T, TIMELINE } from '@/lib/content'

export function About() {
  const { lang } = useApp()
  const t = T[lang].about

  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-sm font-medium text-primary">
            {'// '}
            {t.tag}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {t.title}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
                <GraduationCap className="size-4" />
                UTP · Ingeniería de Sistemas
              </div>
              <p className="leading-relaxed text-muted-foreground">{t.p1}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {t.p2}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div>
              <h3 className="mb-6 text-lg font-semibold">{t.timelineTitle}</h3>
              <ol className="relative border-l border-border pl-6">
                {TIMELINE.map((item, i) => (
                  <li key={i} className="relative pb-8 last:pb-0">
                    <span className="absolute -left-[calc(1.5rem+1px)] top-1 grid size-4 -translate-x-1/2 place-items-center">
                      <span className="size-3 rounded-full border-2 border-primary bg-background" />
                    </span>
                    <p className="font-mono text-xs uppercase tracking-wide text-primary">
                      {item[lang].role}
                    </p>
                    <p className="mt-0.5 font-semibold">{item[lang].org}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item[lang].desc}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
