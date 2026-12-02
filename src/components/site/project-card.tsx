import { useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react'

import type { Project, ProjectStatus } from '#/data/profile'
import { cn } from '#/lib/utils'
import { CoverVideo } from './media'
import { ShellIcon, WindowControls } from './window-chrome'

export function TechChip({ children }: { children: string }) {
  return (
    <span className="rounded-md border border-term-green/20 bg-term-green/5 px-2 py-0.5 font-mono text-[11px] text-term-green/90">
      {children}
    </span>
  )
}

export type WorkKind = 'projects' | 'research'

const STATUS_STYLE: Record<ProjectStatus, { label: string; className: string }> = {
  'in-progress': { label: 'in progress', className: 'border-term-blue/40 bg-term-blue/10 text-term-blue' },
  planned: { label: 'planned', className: 'border-term-yellow/40 bg-term-yellow/10 text-term-yellow' },
}

export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const { label, className: tone } = STATUS_STYLE[status]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider',
        tone,
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  )
}

/**
 * Shared view-transition name for a card and the page it opens, so the card can grow into the page.
 * Prefixed with the kind so a project and a research item with the same slug never collide.
 */
export const workTransitionName = (kind: WorkKind, slug: string) => `work-${kind}-${slug}`

/** Stretched link to an item's own page: the whole card is clickable. */
function ItemLink({ kind, slug, children }: { kind: WorkKind; slug: string; children: string }) {
  return (
    <Link
      to={kind === 'research' ? '/research/$slug' : '/projects/$slug'}
      params={{ slug }}
      viewTransition
      className="outline-none after:absolute after:inset-0 after:content-['']"
    >
      {children}
    </Link>
  )
}

/** Roadmap: one terminal window listing planned items as an unchecked to-do list. Each row opens the item's page. */
export function Roadmap({ items, kind }: { items: Project[]; kind: WorkKind }) {
  return (
    <div className="overflow-hidden rounded-xl border border-term-border bg-term-bg/80">
      <div className="flex items-center gap-2.5 border-b border-term-border bg-term-bar/80 py-2.5 pl-4 font-mono text-xs text-term-muted">
        <ShellIcon className="text-term-yellow" />
        <span className="truncate">~/{kind}/ROADMAP.md</span>
        <span className="ml-auto text-term-yellow/80">{items.length} planned</span>
        <WindowControls size="sm" className="-my-2.5 pr-1.5" />
      </div>
      <ul className="divide-y divide-term-border/70">
        {items.map((p) => (
          <li
            key={p.slug}
            className="group relative flex gap-4 px-5 py-5 transition-colors hover:bg-term-bar/50 focus-within:bg-term-bar/50 sm:px-6"
          >
            <span
              aria-hidden
              className="shrink-0 pt-0.5 font-mono text-sm text-term-muted transition-colors group-hover:text-term-yellow"
            >
              [ ]
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
                <ItemLink kind={kind} slug={p.slug}>
                  {p.name}
                </ItemLink>
                <ArrowRight className="size-4 -translate-x-1 text-term-yellow opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </h3>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              {p.tags.length > 0 && (
                <p className="mt-3 font-mono text-xs text-term-green/70">
                  {p.tags.map((t) => t.toLowerCase().replace(/\s+/g, '-')).join(' · ')}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProjectCard({
  project: p,
  featured = false,
  kind = 'projects',
}: {
  project: Project
  featured?: boolean
  kind?: WorkKind
}) {
  const cover = p.images?.[0]
  // no screenshots? fall back to the first demo video, which plays on hover
  const coverVideo = cover ? undefined : p.videos?.[0]
  const hasCover = Boolean(cover || coverVideo)
  const videoRef = useRef<HTMLVideoElement>(null)

  return (
    <article
      style={{ viewTransitionName: workTransitionName(kind, p.slug), viewTransitionClass: 'work-window' }}
      onMouseEnter={() => videoRef.current?.play().catch(() => {})}
      onMouseLeave={() => videoRef.current?.pause()}
      className={cn(
        'project-card group relative flex flex-col overflow-hidden rounded-xl border border-term-border bg-term-bg/80 transition-all duration-300',
        'hover:-translate-y-1 hover:border-term-green/50 hover:shadow-[0_24px_60px_-24px_color-mix(in_oklab,var(--term-green)_45%,transparent)]',
        'focus-within:border-term-green/50',
        featured && 'md:col-span-2',
      )}
    >
      {/* window bar */}
      <div className="flex items-center gap-3 border-b border-term-border bg-term-bar/80 py-2.5 pl-4 font-mono text-xs text-term-muted">
        <ShellIcon />
        <span className="truncate">
          ~/{kind}/{p.slug}
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-2">
          {p.status && <StatusBadge status={p.status} />}
          {featured && (
            <span className="rounded-full border border-term-yellow/40 bg-term-yellow/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-term-yellow">
              featured
            </span>
          )}
        </span>
        <WindowControls
          size="sm"
          className="-my-2.5 -ml-1 pr-1.5"
          renderMaximize={({ className, icon }) => (
            // the stretched title link already covers the card for keyboard and screen readers,
            // so this is a mouse target only
            <Link
              to={kind === 'research' ? '/research/$slug' : '/projects/$slug'}
              params={{ slug: p.slug }}
              viewTransition
              tabIndex={-1}
              aria-hidden
              title="Maximize"
              className={className}
            >
              {icon}
            </Link>
          )}
        />
      </div>

      <div
        className={cn(
          'flex flex-1 flex-col',
          featured && hasCover && 'lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]',
        )}
      >
        {hasCover && (
          <div
            className={cn(
              'relative aspect-[16/9] overflow-hidden border-b border-term-border bg-term-bar',
              featured && 'lg:order-last lg:aspect-auto lg:min-h-72 lg:border-b-0 lg:border-l',
            )}
          >
            {cover && (
              <img
                src={cover.src}
                alt=""
                width={cover.width}
                height={cover.height}
                loading="lazy"
                decoding="async"
                className={cn(
                  'absolute inset-0 size-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]',
                )}
              />
            )}
            {coverVideo && (
              <CoverVideo
                ref={videoRef}
                video={coverVideo}
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            )}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-term-bg/70 via-transparent to-transparent"
            />
          </div>
        )}

        {/* not `relative`: the stretched link below must cover the whole card, cover image included */}
        <div className={cn('flex flex-1 flex-col p-6', featured && 'sm:p-8')}>
          <h3
            className={cn(
              'flex items-center gap-2 font-semibold tracking-tight text-foreground',
              featured ? 'text-2xl sm:text-3xl' : 'text-xl',
            )}
          >
            {/* stretched link: the whole card opens the project page */}
            <ItemLink kind={kind} slug={p.slug}>
              {p.name}
            </ItemLink>
            <ArrowRight className="size-5 -translate-x-1 text-term-green opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
          </h3>

          <p
            className={cn(
              'mt-3 leading-relaxed text-muted-foreground',
              featured ? 'max-w-3xl text-base' : 'line-clamp-3 text-sm',
            )}
          >
            {p.description}
          </p>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <TechChip key={t}>{t}</TechChip>
              ))}
            </div>
            <div className="relative z-10 flex items-center gap-1">
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.name} source code`}
                  className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <Github className="size-4" />
                </a>
              )}
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.name} live site`}
                  className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
