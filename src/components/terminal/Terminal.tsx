import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate } from '@tanstack/react-router'
import { ArrowRight, LayoutGrid } from 'lucide-react'

import { profile } from '#/data/profile'
import { TabStrip } from '#/components/site/window-chrome'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils'
import { commands, complete, type CommandContext } from './commands'

type Line = { id: number; node: ReactNode }

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function Prompt() {
  return (
    <span className="shrink-0 select-none">
      <span className="text-term-green">{profile.handle}@portfolio</span>
      <span className="text-term-muted">:</span>
      <span className="text-term-blue">~</span>
      <span className="text-term-muted">$ </span>
    </span>
  )
}

const Ok = ({ children }: { children: ReactNode }) => (
  <span>
    <span className="text-term-muted">[</span>
    <span className="text-term-green">  OK  </span>
    <span className="text-term-muted">]</span> {children}
  </span>
)

const BOOT: { delay: number; node: ReactNode }[] = [
  { delay: 120, node: <span className="text-term-muted">portfolio-os v1.0.0 (tty1)</span> },
  { delay: 260, node: <Ok>Loaded modules: react, tanstack-start, shadcn/ui</Ok> },
  { delay: 160, node: <Ok>Mounted /home/{profile.handle}</Ok> },
  { delay: 160, node: <Ok>Started creativity.service</Ok> },
  { delay: 220, node: <Ok>Reached target: caffeine ☕</Ok> },
  { delay: 200, node: <span>&nbsp;</span> },
]

function Banner() {
  return (
    <div className="my-2 space-y-3">
      <div className="text-glow font-bold tracking-tight text-term-green text-3xl sm:text-5xl">
        {profile.name}
      </div>
      <div className="text-term-fg">{profile.role}</div>
      <div className="text-term-muted">
        Welcome! Type <span className="text-term-green">help</span> to see what I can do, or{' '}
        <span className="text-term-green">start</span> to open the full site.
      </div>
    </div>
  )
}

export function Terminal() {
  const navigate = useNavigate()
  const [lines, setLines] = useState<Line[]>([])
  const [input, setInput] = useState('')
  const [ready, setReady] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [maximized, setMaximized] = useState(false)
  const [history, setHistory] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState<number | null>(null)

  const idRef = useRef(0)
  const skipRef = useRef(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const push = useCallback((...nodes: ReactNode[]) => {
    setLines((prev) => [...prev, ...nodes.map((node) => ({ id: idRef.current++, node }))])
  }, [])

  const echoCommand = (cmd: string) => (
    <div className="flex">
      <Prompt />
      <span>{cmd}</span>
    </div>
  )

  const launchSite = useCallback(
    (hash?: string) => {
      setLeaving(true)
      setTimeout(() => navigate({ to: '/home', hash }), 450)
    },
    [navigate],
  )

  const run = useCallback(
    (raw: string, hist: string[]) => {
      const cmd = raw.trim()
      push(echoCommand(raw))
      if (!cmd) return
      const [name, ...args] = cmd.split(/\s+/)
      const command = commands[name.toLowerCase()]
      if (!command) {
        push(
          <span>
            <span className="text-term-red">command not found:</span> {name}. Try{' '}
            <span className="text-term-green">help</span>.
          </span>,
        )
        return
      }
      const ctx: CommandContext = { history: hist, clear: () => setLines([]), launchSite }
      const out = command.run(args, ctx)
      if (out) push(out)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [push, launchSite],
  )

  // ── boot sequence ─────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false
    const finish = () => {
      if (cancelled) return
      setInput('')
      setReady(true)
    }
    ;(async () => {
      for (const step of BOOT) {
        if (skipRef.current || cancelled) break
        await sleep(step.delay)
        if (!skipRef.current && !cancelled) push(step.node)
      }
      // auto-type `whoami`
      if (!skipRef.current && !cancelled) {
        for (const ch of 'whoami') {
          await sleep(90)
          if (skipRef.current || cancelled) break
          setInput((s) => s + ch)
        }
        await sleep(300)
      }
      if (cancelled) return
      if (skipRef.current) {
        setLines([])
        push(...BOOT.map((b) => b.node))
      }
      push(echoCommand('whoami'), <Banner />)
      finish()
    })()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // auto-scroll + focus
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [lines, input])
  useEffect(() => {
    if (ready) inputRef.current?.focus()
  }, [ready])

  // Enter / Esc during boot skips it
  useEffect(() => {
    if (ready) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ') skipRef.current = true
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ready])

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const nextHist = input.trim() ? [...history, input.trim()] : history
      setHistory(nextHist)
      setHistIdx(null)
      run(input, nextHist)
      setInput('')
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const c = complete(input)
      if (c) setInput(c)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!history.length) return
      const i = histIdx === null ? history.length - 1 : Math.max(0, histIdx - 1)
      setHistIdx(i)
      setInput(history[i])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIdx === null) return
      const i = histIdx + 1
      if (i >= history.length) {
        setHistIdx(null)
        setInput('')
      } else {
        setHistIdx(i)
        setInput(history[i])
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setLines([])
    } else if (e.key === 'c' && e.ctrlKey) {
      e.preventDefault()
      push(echoCommand(input + '^C'))
      setInput('')
    } else if (e.key === 'Escape' && maximized) {
      toggleMaximized()
    }
  }

  // maximize / restore: morph the window between its two layouts with a view transition
  const toggleMaximized = () => {
    const flip = () => flushSync(() => setMaximized((m) => !m))
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) flip()
    else document.startViewTransition(flip)
    inputRef.current?.focus()
  }

  return (
    <section
      className={cn(
        'crt-bg flex min-h-dvh flex-col items-center justify-center gap-4 px-4 py-6 transition-all duration-500',
        leaving && 'scale-[0.98] opacity-0',
      )}
    >
      <div
        style={{ viewTransitionName: 'terminal-window' }}
        className={cn(
          'flex flex-col overflow-hidden bg-term-bg',
          maximized
            ? 'fixed inset-0 z-50'
            : 'h-[min(600px,70dvh)] w-full max-w-4xl rounded-xl border border-term-border shadow-[0_30px_80px_rgba(0,0,0,.6)]',
        )}
      >
        <TabStrip
          title={`${profile.handle}@portfolio: ~`}
          maximized={maximized}
          renderMaximize={({ className, icon }) => (
            <button
              type="button"
              onClick={toggleMaximized}
              aria-label={maximized ? 'Restore terminal' : 'Maximize terminal'}
              aria-pressed={maximized}
              className={className}
            >
              {icon}
            </button>
          )}
        />

        {/* screen */}
        <div
          ref={scrollRef}
          onClick={() => {
            if (!ready) skipRef.current = true
            else if (!window.getSelection()?.toString()) inputRef.current?.focus()
          }}
          className="scanlines term-scroll relative flex-1 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed text-term-fg sm:p-5 sm:text-sm"
        >
          {lines.map((l) => (
            <div key={l.id} className="min-h-[1.6em] break-words whitespace-pre-wrap">
              {l.node}
            </div>
          ))}

          <div className="flex items-center">
            <Prompt />
            <div className="relative flex-1">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => ready && setInput(e.target.value)}
                onKeyDown={ready ? onKeyDown : undefined}
                readOnly={!ready}
                aria-label="Terminal input"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                className="w-full bg-transparent text-transparent caret-transparent outline-none"
              />
              {/* rendered text + block cursor */}
              <span className="pointer-events-none absolute inset-0 flex items-center whitespace-pre">
                {input}
                <span className="cursor-block" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3">
        <Button
          size="lg"
          onClick={() => launchSite()}
          className="group h-12 rounded-full bg-term-green px-7 font-sans text-base font-semibold text-term-bg shadow-[0_0_0_1px_color-mix(in_oklab,var(--term-green)_60%,transparent),0_10px_40px_-8px_color-mix(in_oklab,var(--term-green)_70%,transparent)] hover:-translate-y-0.5 hover:bg-term-green hover:shadow-[0_0_0_1px_var(--term-green),0_14px_50px_-6px_color-mix(in_oklab,var(--term-green)_85%,transparent)] focus-visible:ring-term-green/50 has-[>svg]:px-7 [&_svg:not([class*='size-'])]:size-5"
        >
          <LayoutGrid />
          View portfolio
          <ArrowRight className="transition-transform group-hover:translate-x-1" />
        </Button>
        <span className="font-mono text-xs text-term-muted">
          {ready ? (
            <>
              or type <kbd className="kbd">help</kbd> to explore the terminal
            </>
          ) : (
            <>
              press <kbd className="kbd">Enter</kbd> to skip the intro
            </>
          )}
        </span>
      </div>
    </section>
  )
}
