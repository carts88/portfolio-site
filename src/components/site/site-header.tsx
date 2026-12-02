import { Link } from '@tanstack/react-router'
import { SquareTerminal } from 'lucide-react'

import { profile } from '#/data/profile'
import { Button } from '#/components/ui/button'

export const SECTIONS = ['about', 'skills', 'contact', 'projects', 'research'] as const

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 font-mono text-sm">
        <Link to="/home" hash="top" className="font-bold text-term-green transition-opacity hover:opacity-80">
          ~/{profile.handle}
        </Link>
        <div className="flex items-center gap-1 sm:gap-5">
          {SECTIONS.map((n, i) => (
            <Link
              key={n}
              to="/home"
              hash={n}
              className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
            >
              <span className="text-term-green/70">0{i + 1}.</span>
              {n}
            </Link>
          ))}
          <Button asChild variant="outline" size="sm" className="ml-2 font-mono">
            <Link to="/" title="Back to terminal">
              <SquareTerminal /> terminal
            </Link>
          </Button>
        </div>
      </nav>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 py-10 text-center font-mono text-xs text-muted-foreground">
      built with React, TanStack Start &amp; shadcn/ui · © {new Date().getFullYear()} {profile.name}
    </footer>
  )
}
