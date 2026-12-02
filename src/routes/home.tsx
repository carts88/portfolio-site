import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight, Github, Mail, SquareTerminal } from 'lucide-react'

import { profile } from '#/data/profile'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#/components/ui/card'
import { Separator } from '#/components/ui/separator'

export const Route = createFileRoute('/home')({
  head: () => ({ meta: [{ title: `${profile.name} — ${profile.role}` }] }),
  component: Home,
})

const NAV = ['about', 'projects', 'skills', 'contact']

function SectionTitle({ index, children }: { index: string; children: string }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <h2 className="font-mono text-2xl font-bold tracking-tight">
        <span className="text-term-green">{index}.</span> {children}
      </h2>
      <Separator className="flex-1" />
    </div>
  )
}

function Home() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
      {/* nav */}
      <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 font-mono text-sm">
          <a href="#top" className="font-bold text-term-green">
            ~/{profile.handle}
          </a>
          <div className="flex items-center gap-1 sm:gap-4">
            {NAV.map((n) => (
              <a
                key={n}
                href={`#${n}`}
                className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
              >
                {n}
              </a>
            ))}
            <Button asChild variant="outline" size="sm" className="font-mono">
              <Link to="/" title="Back to terminal">
                <SquareTerminal /> terminal
              </Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-4">
        {/* hero */}
        <section id="top" className="flex min-h-[80dvh] flex-col justify-center py-20">
          <p className="font-mono text-term-green">$ whoami</p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-7xl">{profile.name}</h1>
          <p className="mt-2 text-2xl font-semibold text-muted-foreground sm:text-4xl">{profile.role}</p>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-term-green text-black hover:bg-term-green/90">
              <a href="#projects">View my work</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contact">Get in touch</a>
            </Button>
          </div>
        </section>

        {/* about */}
        <section id="about" className="scroll-mt-20 py-16">
          <SectionTitle index="01">about</SectionTitle>
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* projects */}
        <section id="projects" className="scroll-mt-20 py-16">
          <SectionTitle index="02">projects</SectionTitle>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {profile.projects.map((p) => (
              <Card
                key={p.slug}
                className="group transition-all hover:-translate-y-1 hover:border-term-green/60"
              >
                <CardHeader>
                  <CardTitle className="text-lg">{p.name}</CardTitle>
                  <CardDescription>{p.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-wrap content-start gap-2">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="outline" className="border-term-green/30 font-mono text-term-green">
                      {t}
                    </Badge>
                  ))}
                </CardContent>
                <CardFooter className="gap-2">
                  {p.repo && (
                    <Button asChild variant="ghost" size="sm">
                      <a href={p.repo} target="_blank" rel="noreferrer">
                        <Github /> code
                      </a>
                    </Button>
                  )}
                  {p.live && (
                    <Button asChild variant="ghost" size="sm">
                      <a href={p.live} target="_blank" rel="noreferrer">
                        <ArrowUpRight /> live
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* skills */}
        <section id="skills" className="scroll-mt-20 py-16">
          <SectionTitle index="03">skills</SectionTitle>
          <div className="grid gap-6 sm:grid-cols-2">
            {Object.entries(profile.skills).map(([group, items]) => (
              <div key={group}>
                <h3 className="mb-3 font-mono text-sm text-term-blue">{group}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <Badge key={s} variant="secondary" className="px-3 py-1 text-sm">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* contact */}
        <section id="contact" className="scroll-mt-20 py-16">
          <SectionTitle index="04">contact</SectionTitle>
          <p className="mb-6 max-w-xl text-lg text-muted-foreground">
            Want to work together, or just say hi? My inbox is always open.
          </p>
          <div className="flex flex-wrap gap-3">
            {profile.socials.map((s) => (
              <Button key={s.label} asChild variant="outline" className="font-mono">
                <a href={s.href} target={s.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                  {s.label === 'Email' ? <Mail /> : <ArrowUpRight />} {s.handle}
                </a>
              </Button>
            ))}
          </div>
        </section>
      </main>

      <footer className="py-12 text-center font-mono text-xs text-muted-foreground">
        built with React, TanStack Start & shadcn/ui · © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  )
}
