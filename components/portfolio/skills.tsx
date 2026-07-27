'use client'

import { useRef } from 'react'
import { Database, Network, ShieldCheck, Server } from 'lucide-react'
import {
  SiJavascript,
  SiHtml5,
  SiCss,
  SiGithub,
  SiReact,
  SiSpringboot,
  SiPostgresql,
  SiGit,
  SiMysql,
  SiBootstrap,
  SiVite,
  SiPostman,
  SiTypescript,
  SiNodedotjs,
  SiNextdotjs,
  SiPython,
  SiSupabase,
} from 'react-icons/si'
import { FaJava, FaFileExcel, FaMicrosoft } from 'react-icons/fa'
import { VscCode } from 'react-icons/vsc'
import { useApp } from './app-provider'
import { Reveal } from './reveal'
import { FOCUS_AREAS, LEVEL_LABEL, T, TECH_STACK } from '@/lib/content'
import LogoLoop from '@/components/LogoLoop' 

const ICONS = {
  network: Network,
  database: Database,
  shield: ShieldCheck,
  server: Server, // <--- Soporte para la 4ta cajita
} as const

const TECH_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  JavaScript: SiJavascript,
  HTML5: SiHtml5,
  CSS3: SiCss,
  GitHub: SiGithub,
  'VS Code': VscCode,
  React: SiReact,
  Java: FaJava,
  'Spring Boot': SiSpringboot,
  PostgreSQL: SiPostgresql,
  Excel: FaFileExcel,
  Git: SiGit,
  MySQL: SiMysql,
  Bootstrap: SiBootstrap,
  Vite: SiVite,
  Postman: SiPostman,
  TypeScript: SiTypescript,
  'Node.js': SiNodedotjs,
  'Next.js': SiNextdotjs,
  'Power BI': FaMicrosoft,
  Python: SiPython,
  Supabase: SiSupabase,
}

const TECH_COLORS: Record<string, string> = {
  JavaScript: 'text-yellow-500 border-yellow-500/25 ring-yellow-500/15',
  HTML5: 'text-orange-500 border-orange-500/25 ring-orange-500/15',
  CSS3: 'text-sky-500 border-sky-500/25 ring-sky-500/15',
  GitHub: 'text-slate-600 border-slate-600/25 ring-slate-600/10',
  'VS Code': 'text-cyan-500 border-cyan-500/25 ring-cyan-500/15',
  React: 'text-sky-500 border-sky-500/25 ring-sky-500/15',
  Java: 'text-rose-500 border-rose-500/25 ring-rose-500/15',
  'Spring Boot': 'text-emerald-500 border-emerald-500/25 ring-emerald-500/15',
  PostgreSQL: 'text-sky-500 border-sky-500/25 ring-sky-500/15',
  Excel: 'text-emerald-500 border-emerald-500/25 ring-emerald-500/15',
  Git: 'text-orange-600 border-orange-600/25 ring-orange-600/15',
  MySQL: 'text-cyan-500 border-cyan-500/25 ring-cyan-500/15',
  Bootstrap: 'text-violet-500 border-violet-500/25 ring-violet-500/15',
  Vite: 'text-emerald-500 border-emerald-500/25 ring-emerald-500/15',
  Postman: 'text-orange-500 border-orange-500/25 ring-orange-500/15',
  TypeScript: 'text-sky-500 border-sky-500/25 ring-sky-500/15',
  'Node.js': 'text-lime-600 border-lime-600/25 ring-lime-600/15',
  'Next.js': 'text-slate-600 border-slate-600/25 ring-slate-600/10',
  Python: 'text-slate-600 border-slate-600/25 ring-slate-600/10',
  Supabase: 'text-emerald-500 border-emerald-500/25 ring-emerald-500/15',
}

function SpotlightCard({
  children,
}: {
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(320px circle at var(--x) var(--y), color-mix(in oklab, var(--primary) 22%, transparent), transparent 70%)',
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  )
}

export function Skills() {
  const { lang, theme } = useApp()
  const t = T[lang].skills
  const isLight = theme === 'light'

  const loopItems = TECH_STACK.filter((tech) => tech.name !== 'Power BI').map((tech) => {
    const TechIcon = TECH_ICONS[tech.name] ?? Server
    const colorClasses = TECH_COLORS[tech.name] ?? 'text-primary border-primary/25 ring-primary/15'
    const iconBgClasses = isLight
      ? `${colorClasses} bg-white shadow-lg shadow-slate-200/50`
      : 'bg-slate-100/10 shadow-sm shadow-slate-950/10 dark:bg-slate-950/35 dark:shadow-slate-950/10'

    return {
      title: tech.name,
      node: (
        <div className="group flex w-24 flex-col items-center gap-2">
          <span className="inline-flex items-center justify-center rounded-full border border-slate-300/70 bg-slate-200/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.3em] text-slate-950 shadow-sm shadow-slate-900/10 dark:border-slate-700/50 dark:bg-slate-950/40 dark:text-slate-100 dark:shadow-slate-950/10">
            {LEVEL_LABEL[tech.level][lang]}
          </span>
          <div className={`grid h-16 w-16 place-items-center rounded-full border ${colorClasses} ${iconBgClasses} transition duration-300 group-hover:scale-110`}>
            <TechIcon className="size-9" />
          </div>
          <span className="text-xs font-semibold text-foreground whitespace-nowrap">
            {tech.name}
          </span>
        </div>
      ),
    }
  })

  return (
    <section id="skills" className="scroll-mt-20 py-24">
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
          <h3 className="mb-6 mt-10 text-lg font-semibold">{t.areasTitle}</h3>
        </Reveal>
        
        {/* Cambié el grid para soportar hasta 4 columnas (lg:grid-cols-4) */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS_AREAS.map((area, i) => {
            // @ts-ignore - Ignoramos tipado estricto por si la 4ta área aún no tiene icono en TS
            const Icon = ICONS[area.icon] || Server 
            return (
              <Reveal key={area.icon} delay={i * 0.1}>
                <SpotlightCard>
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                    <Icon className="size-5" />
                  </div>
                  <h4 className="text-lg font-semibold">{area[lang].title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {area[lang].desc}
                  </p>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1}>
          <h3 className="mb-6 mt-16 text-lg font-semibold">{t.stackTitle}</h3>
        </Reveal>
      </div>

      <Reveal>
        <div className="relative py-8">
          {/* LogoLoop reemplaza toda la lógica manual del marquee */}
          <LogoLoop 
            logos={loopItems} 
            speed={90} 
            direction="left" 
            gap={60}
            // Puedes activar o desactivar el difuminado en los bordes con fadeOut
            fadeOut={true}
            fadeOutColor="transparent" // Cambia esto si el fondo de tu web es diferente (ej. "#0b0f18")
          />
        </div>
      </Reveal>
    </section>
  )
}