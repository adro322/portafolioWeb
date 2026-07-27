'use client'

import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, ChevronLeft, ChevronRight, ExternalLink, Image as ImageIcon } from 'lucide-react'
import { useApp } from './app-provider'
import { Reveal } from './reveal'
import { CERTIFICATIONS, T } from '@/lib/content'

export function Certifications() {
  const { lang } = useApp()
  const t = T[lang].certs
  const [active, setActive] = useState(0)
  const n = CERTIFICATIONS.length

  const go = useCallback(
    (d: number) => setActive((a) => (a + d + n) % n),
    [n],
  )

  useEffect(() => {
    const id = setInterval(() => go(1), 8000)
    return () => clearInterval(id)
  }, [go])

  // signed shortest offset for wrap-around
  const offsetOf = (i: number) => {
    let o = i - active
    if (o > n / 2) o -= n
    if (o < -n / 2) o += n
    return o
  }

  return (
    <section id="certifications" className="scroll-mt-20 py-24">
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

        <Reveal delay={0.1}>
          <div className="relative mt-28 flex h-[28rem] items-center justify-center pb-24 [perspective:1200px]">
            {CERTIFICATIONS.map((cert, i) => {
              const offset = offsetOf(i)
              const isActive = offset === 0
              return (
                <motion.article
                  key={cert.id}
                  className="absolute w-[19rem] overflow-hidden rounded-2xl border border-border bg-card sm:w-[22rem]"
                  animate={{
                    x: `${offset * 55}%`,
                    scale: isActive ? 1 : 0.82,
                    rotateY: offset * -18,
                    filter: isActive ? 'blur(0px)' : 'blur(4px)',
                    opacity: isActive ? 1 : 0.55,
                    zIndex: isActive ? 20 : 10 - Math.abs(offset),
                  }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Diploma preview */}
                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-primary/15 to-primary/5">
                    {cert.previewImage ? (
                      <img
                        src={cert.previewImage}
                        alt={`${cert[lang].title} preview`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <>
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                          <ImageIcon className="size-8" />
                          <span className="text-xs">{t.preview}</span>
                        </div>
                        <span className="absolute inset-0 [background:radial-gradient(120px_circle_at_70%_20%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent)]" />
                      </>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="mb-2 inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                      <Award className="size-3.5" />
                      {cert.issuer}
                    </div>
                    <h3 className="text-lg font-semibold leading-snug">
                      {cert[lang].title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {cert[lang].desc}
                    </p>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform duration-200 hover:scale-[1.02]"
                    >
                      <span>{t.viewCertificate}</span>
                      <ExternalLink className="size-4" />
                    </a>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-12 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label={t.prev}
            className="grid size-10 place-items-center rounded-full border border-border transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex gap-2">
            {CERTIFICATIONS.map((c, i) => (
              <button
                key={c.id}
                aria-label={c[lang].title}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all ${
                  i === active ? 'w-6 bg-primary' : 'w-2 bg-border'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label={t.next}
            className="grid size-10 place-items-center rounded-full border border-border transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
