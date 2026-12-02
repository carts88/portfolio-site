import { createFileRoute } from '@tanstack/react-router'
import { ArrowDown, MapPin, Send } from 'lucide-react'

import { profile, type Project } from '#/data/profile'
import { Button } from '#/components/ui/button'
import { Separator } from '#/components/ui/separator'
import { SiteFooter, SiteHeader } from '#/components/site/site-header'
import { SocialIcon } from '#/components/site/social-icon'
import { ProjectCard, Roadmap, type WorkKind } from '#/components/site/project-card'

export const Route = createFileRoute('/home')({
  head: () => ({ meta: [{ title: `${profile.name} — ${profile.role}` }] }),
  component: Home,
})

function SectionTitle({ index, children, kicker }: { index: string; children: string; kicker?: string }) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-4">
        <h2 className="font-mono text-2xl font-bold tracking-tight sm:text-3xl">
          <span className="text-term-green">{index}.</span> {children}
        </h2>
        <Separator className="flex-1 bg-gradient-to-r from-border to-transparent" />
      </div>
      {kicker && <p className="mt-3 max-w-xl text-muted-foreground">{kicker}</p>}
    </div>
  )
}

/** Built work as full cards (the first one featured, if asked), then planned items as a roadmap. */
function WorkList({ items, kind, featureFirst = false }: { items: Project[]; kind: WorkKind; featureFirst?: boolean }) {
  const active = items.filter((p) => p.status !== 'planned')
  const planned = items.filter((p) => p.status === 'planned')

  return (
    <>
      {active.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2">
          {active.map((p, i) => (
            <ProjectCard key={p.slug} project={p} kind={kind} featured={featureFirst && i === 0} />
          ))}
        </div>
      )}
      {planned.length > 0 && (
        <div className={active.length > 0 ? 'mt-10' : undefined}>
          <Roadmap items={planned} kind={kind} />
        </div>
      )}
    </>
  )
}

function Home() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
      <SiteHeader />

      {/* hero */}
      <section id="top" className="relative isolate overflow-hidden">
        <div aria-hidden className="hero-glow absolute inset-0 -z-10" />
        <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto flex min-h-[85dvh] max-w-5xl flex-col justify-center px-4 py-24">
          <p className="font-mono text-sm text-term-green">
            <span className="text-term-muted">$</span> whoami
          </p>
          <h1 className="mt-4 bg-gradient-to-br from-foreground via-foreground to-foreground/50 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-2xl font-semibold text-muted-foreground sm:text-4xl">
            {profile.role}
            <span className="cursor-block ml-2 align-[-0.1em]" />
          </p>
          <p className="mt-6 inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground">
            <MapPin className="size-4 text-term-green" /> {profile.location}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="bg-term-green font-semibold text-black hover:bg-term-green/90">
              <a href="#projects">
                View my work <ArrowDown />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contact">Get in touch</a>
            </Button>
            <div className="ml-1 flex items-center gap-1">
              {profile.socials.map((s) => (
                <Button key={s.label} asChild variant="ghost" size="icon" className="text-muted-foreground">
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
                    <SocialIcon label={s.label} />
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4">
        {/* about */}
        <section id="about" className="scroll-mt-20 py-20">
          <SectionTitle index="01">about</SectionTitle>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {/* skills */}
        <section id="skills" className="scroll-mt-20 py-20">
          <SectionTitle index="02">skills</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.entries(profile.skills).map(([group, items]) => (
              <div
                key={group}
                className="rounded-xl border border-border/70 bg-card/50 p-5 transition-colors hover:border-term-blue/40"
              >
                <h3 className="mb-4 font-mono text-sm text-term-blue">
                  <span className="text-term-muted">./</span>
                  {group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-border bg-secondary/60 px-2.5 py-1 text-sm text-secondary-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* contact */}
        <section id="contact" className="scroll-mt-20 py-20">
          <SectionTitle index="03">contact</SectionTitle>
          <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/50 p-8 sm:p-10">
            <div aria-hidden className="hero-glow absolute inset-0 -z-10 opacity-70" />
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Let's build something.</h3>
            <p className="mt-3 max-w-xl text-lg text-muted-foreground">
              Want to work together, or just say hi? My inbox is always open.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {profile.socials.map((s) => (
                <Button key={s.label} asChild variant="outline" className="font-mono">
                  <a
                    href={s.href}
                    target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noreferrer"
                  >
                    <SocialIcon label={s.label} /> {s.handle}
                  </a>
                </Button>
              ))}
              {profile.resumeUrl && (
                <Button asChild className="bg-term-green font-mono text-black hover:bg-term-green/90">
                  <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
                    <Send /> resume
                  </a>
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* projects */}
        <section id="projects" className="scroll-mt-20 py-20">
          <SectionTitle index="04" kicker="A few things I've built. Click any project for the full story.">
            projects
          </SectionTitle>
          <WorkList items={profile.projects} kind="projects" featureFirst />
        </section>

        {/* research */}
        <section id="research" className="scroll-mt-20 py-20">
          <SectionTitle
            index="05"
            kicker="Hockey analytics: models of the business side of the NHL. Click any item for the plan."
          >
            research
          </SectionTitle>
          <WorkList items={profile.research} kind="research" />
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
