import { Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github } from 'lucide-react'

import { profile, type Project } from '#/data/profile'
import { Button } from '#/components/ui/button'
import { SiteFooter, SiteHeader } from '#/components/site/site-header'
import { StatusBadge, TechChip, workTransitionName, type WorkKind } from '#/components/site/project-card'
import { ShellIcon, WindowControls } from '#/components/site/window-chrome'
import { ProjectGallery } from '#/components/site/project-gallery'
import { VideoPlayer } from '#/components/site/media'

export function workItems(kind: WorkKind): Project[] {
  return kind === 'research' ? profile.research : profile.projects
}

/** Shared loader for /projects/$slug and /research/$slug. */
export function findWorkItem(kind: WorkKind, slug: string) {
  const index = workItems(kind).findIndex((p) => p.slug === slug)
  return index === -1 ? undefined : { index }
}

export function workHead(kind: WorkKind, index: number | undefined) {
  const p = index === undefined ? undefined : workItems(kind)[index]
  return {
    meta: p
      ? [{ title: `${p.name} — ${profile.name}` }, { name: 'description', content: p.description }]
      : [{ title: `Not found — ${profile.name}` }],
  }
}

function SiblingLink({ kind, item, direction }: { kind: WorkKind; item: Project; direction: 'previous' | 'next' }) {
  const isNext = direction === 'next'
  return (
    <Link
      to={kind === 'research' ? '/research/$slug' : '/projects/$slug'}
      params={{ slug: item.slug }}
      className={`group rounded-xl border border-border/70 bg-card/50 p-5 transition-colors hover:border-term-green/50 ${isNext ? 'text-right' : ''}`}
    >
      <span
        className={`flex items-center gap-1.5 font-mono text-xs text-muted-foreground ${isNext ? 'justify-end' : ''}`}
      >
        {isNext ? (
          <>
            next <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </>
        ) : (
          <>
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" /> previous
          </>
        )}
      </span>
      <span className="mt-1 block font-semibold">{item.name}</span>
    </Link>
  )
}

export function WorkPage({ kind, index }: { kind: WorkKind; index: number }) {
  const items = workItems(kind)
  const p = items[index]
  const prev = items[(index - 1 + items.length) % items.length]
  const next = items[(index + 1) % items.length]
  const planned = p.status === 'planned'

  return (
    // same transition name as this item's card on /home, so the card grows into this page
    <div
      style={{ viewTransitionName: workTransitionName(kind, p.slug), viewTransitionClass: 'work-window' }}
      className="animate-in fade-in slide-in-from-bottom-2 duration-500"
    >
      <SiteHeader />

      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="hero-glow absolute inset-0 -z-10" />
        <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto max-w-4xl px-4 pt-12 pb-16 sm:pt-16">
          <Link
            to="/home"
            hash={kind}
            className="inline-flex items-center gap-1.5 font-mono text-sm text-muted-foreground transition-colors hover:text-term-green"
          >
            <ArrowLeft className="size-4" /> all {kind}
          </Link>

          <p className="mt-10 flex flex-wrap items-center gap-3 font-mono text-sm text-term-green">
            <span>
              <span className="text-term-muted">$</span> cd ~/{kind}/{p.slug}
            </span>
            {p.status && <StatusBadge status={p.status} />}
          </p>
          <h1 className="mt-3 bg-gradient-to-br from-foreground via-foreground to-foreground/50 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl">
            {p.name}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{p.description}</p>

          {(p.live || p.repo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.live && (
                <Button asChild size="lg" className="bg-term-green font-semibold text-black hover:bg-term-green/90">
                  <a href={p.live} target="_blank" rel="noreferrer">
                    Visit site <ArrowUpRight />
                  </a>
                </Button>
              )}
              {p.repo && (
                <Button asChild size="lg" variant="outline">
                  <a href={p.repo} target="_blank" rel="noreferrer">
                    <Github /> Source code
                  </a>
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      {p.images && p.images.length > 0 && (
        <section aria-label="Screenshots" className="mx-auto max-w-5xl px-4 pb-16">
          <h2 className="mb-4 font-mono text-sm text-term-blue">
            <span className="text-term-muted">$</span> ls screenshots/
          </h2>
          <ProjectGallery images={p.images} url={p.live} />
        </section>
      )}

      {p.videos && p.videos.length > 0 && (
        <section aria-label="Demo videos" className="mx-auto max-w-5xl px-4 pb-16">
          <h2 className="mb-6 font-mono text-sm text-term-blue">
            <span className="text-term-muted">$</span> ls demos/
          </h2>
          <div className="relative isolate overflow-hidden rounded-2xl border border-border/70 bg-card/40 px-4 py-10 sm:px-10">
            <div aria-hidden className="hero-glow absolute inset-0 -z-10 opacity-80" />
            <div className="flex flex-wrap justify-center gap-8">
              {p.videos.map((v, i) => (
                <div key={v.src} className="w-full max-w-xs">
                  <VideoPlayer video={v} label={`${p.name} demo video ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <main className="mx-auto max-w-4xl space-y-12 px-4 pb-20">
        {/* readme-style panel */}
        <div className="overflow-hidden rounded-xl border border-term-border bg-term-bg/80">
          <div className="flex items-center gap-2.5 border-b border-term-border bg-term-bar/80 py-2.5 pl-4 font-mono text-xs text-term-muted">
            <ShellIcon />
            <span className="truncate">{p.slug}/README.md</span>
            <WindowControls size="sm" className="-my-2.5 ml-auto pr-1.5" />
          </div>
          <div className="space-y-8 p-6 sm:p-8">
            {p.tags.length > 0 && (
              <div>
                <h2 className="mb-3 font-mono text-sm text-term-blue">## {planned ? 'planned stack' : 'stack'}</h2>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <TechChip key={t}>{t}</TechChip>
                  ))}
                </div>
              </div>
            )}

            {p.details && p.details.length > 0 && (
              <div>
                <h2 className="mb-3 font-mono text-sm text-term-blue">## overview</h2>
                <div className="space-y-4 leading-relaxed text-muted-foreground">
                  {p.details.map((d) => (
                    <p key={d}>{d}</p>
                  ))}
                </div>
              </div>
            )}

            {p.highlights && p.highlights.length > 0 && (
              <div>
                <h2 className="mb-3 font-mono text-sm text-term-blue">## {planned ? 'plan' : 'highlights'}</h2>
                <ul className="space-y-2.5">
                  {p.highlights.map((h, i) => (
                    <li key={h} className="flex gap-3 text-muted-foreground">
                      {planned ? (
                        <span className="mt-0.5 w-5 shrink-0 font-mono text-sm text-term-yellow">{i + 1}.</span>
                      ) : (
                        <Check className="mt-1 size-4 shrink-0 text-term-green" />
                      )}
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="mb-3 font-mono text-sm text-term-blue">## links</h2>
              <ul className="space-y-1.5 font-mono text-sm">
                {p.live && (
                  <li>
                    <span className="text-term-muted">live → </span>
                    <a href={p.live} target="_blank" rel="noreferrer" className="text-term-green hover:underline">
                      {p.live.replace(/^https?:\/\//, '')}
                    </a>
                  </li>
                )}
                {p.repo && (
                  <li>
                    <span className="text-term-muted">repo → </span>
                    <a href={p.repo} target="_blank" rel="noreferrer" className="text-term-green hover:underline">
                      {p.repo.replace(/^https?:\/\//, '')}
                    </a>
                  </li>
                )}
                {!p.live && !p.repo && (
                  <li className="text-term-muted">
                    {planned ? 'nothing public yet: this one is still on the roadmap' : 'no public links yet'}
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* prev / next */}
        {items.length > 1 && (
          <nav className="grid gap-4 sm:grid-cols-2">
            <SiblingLink kind={kind} item={prev} direction="previous" />
            <SiblingLink kind={kind} item={next} direction="next" />
          </nav>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}

export function WorkNotFound({ kind }: { kind: WorkKind }) {
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto flex min-h-[60dvh] max-w-4xl flex-col justify-center px-4 font-mono">
        <p className="text-term-red">cd: no such {kind === 'research' ? 'research item' : 'project'}</p>
        <p className="mt-2 text-muted-foreground">That page doesn't exist (or was moved).</p>
        <Link to="/home" hash={kind} className="mt-6 text-term-green hover:underline">
          ← back to all {kind}
        </Link>
      </main>
    </div>
  )
}
