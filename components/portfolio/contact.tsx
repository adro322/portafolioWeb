'use client'

import { Mail, Phone } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import { SiGithub } from 'react-icons/si'
import { useApp } from './app-provider'
import { Reveal } from './reveal'
import { CONTACTS, T } from '@/lib/content'

export function Contact() {
  const { lang } = useApp()
  const t = T[lang].contact
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <p className="font-mono text-sm font-medium text-primary">
              {'// '}
              {t.tag}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {t.title}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground">
              {t.desc}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Email — plain text, no link */}
            <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-5 text-center">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <Mail className="size-5" />
              </span>
              <span className="text-sm font-semibold">{t.email}</span>
              <span className="select-all break-all text-xs text-muted-foreground">
                {CONTACTS.email}
              </span>
            </div>

            <a
              href={CONTACTS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-5 text-center transition-colors hover:border-primary/40 hover:bg-accent"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <FaLinkedin className="size-5" />
              </span>
              <span className="text-sm font-semibold">LinkedIn</span>
              <span className="text-xs text-muted-foreground">
                /in/adrianozuloaga
              </span>
            </a>

            <a
              href={CONTACTS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-5 text-center transition-colors hover:border-primary/40 hover:bg-accent"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <SiGithub className="size-5" />
              </span>
              <span className="text-sm font-semibold">GitHub</span>
              <span className="text-xs text-muted-foreground">
                @adro322
              </span>
            </a>

            <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-5 text-center">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <Phone className="size-5" />
              </span>
              <span className="text-sm font-semibold">{t.phone}</span>
              <span className="select-all text-xs text-muted-foreground">
                {CONTACTS.phone}
              </span>
            </div>
          </div>
        </Reveal>

        <p className="mt-14 text-center text-xs text-muted-foreground">
          © {year} Adriano Zuloaga. {t.rights}
        </p>
      </div>
    </footer>
  )
}
