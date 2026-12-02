import type { ReactNode } from 'react'
import { profile, type Project } from '#/data/profile'

export type CommandContext = {
  history: string[]
  clear: () => void
  launchSite: (hash?: string) => void
}

type Command = {
  description: string
  usage?: string
  hidden?: boolean
  run: (args: string[], ctx: CommandContext) => ReactNode | void
}

const Link = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target={href.startsWith('mailto:') ? undefined : '_blank'}
    rel="noreferrer"
    className="text-term-blue underline-offset-4 hover:underline"
  >
    {children}
  </a>
)

const Key = ({ children }: { children: ReactNode }) => (
  <span className="text-term-green">{children}</span>
)

const allWork = (): Project[] => [...profile.projects, ...profile.research]

const WorkListing = ({ items }: { items: Project[] }) => (
  <div className="space-y-2">
    {items.map((p) => (
      <div key={p.slug}>
        <span className="text-term-yellow">▸ {p.name}</span>{' '}
        {p.status && <span className="text-term-blue">({p.status.replace('-', ' ')})</span>}{' '}
        <span className="text-term-muted">[{p.tags.join(', ')}]</span>
        <div className="pl-4">{p.description}</div>
        {(p.live || p.repo) && (
          <div className="pl-4 text-term-muted">
            open with: <Key>open {p.slug}</Key>
          </div>
        )}
      </div>
    ))}
  </div>
)

const SECTIONS = ['about', 'skills', 'contact', 'projects', 'research'] as const

export const commands: Record<string, Command> = {
  help: {
    description: 'list available commands',
    run: () => (
      <div className="grid grid-cols-[auto_1fr] gap-x-6">
        {Object.entries(commands)
          .filter(([, c]) => !c.hidden)
          .map(([name, c]) => (
            <div key={name} className="contents">
              <Key>{c.usage ?? name}</Key>
              <span className="text-term-muted">{c.description}</span>
            </div>
          ))}
        <span className="col-span-2 mt-2 text-term-muted">
          tip: <Key>Tab</Key> autocompletes, <Key>↑/↓</Key> walks history, <Key>Ctrl+L</Key> clears.
        </span>
      </div>
    ),
  },

  whoami: {
    description: 'who is this?',
    run: () => (
      <span>
        <span className="font-bold text-term-fg">{profile.name}</span>{' '}
        <span className="text-term-muted">—</span> {profile.role} based in {profile.location}
      </span>
    ),
  },

  about: {
    description: 'a little about me',
    run: () => (
      <div className="max-w-2xl space-y-2">
        {profile.about.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    ),
  },

  projects: {
    description: 'things I have built',
    run: () => <WorkListing items={profile.projects} />,
  },

  research: {
    description: 'hockey analytics research, built & planned',
    run: () => <WorkListing items={profile.research} />,
  },

  open: {
    description: 'open a project in a new tab',
    usage: 'open <project>',
    run: ([slug]) => {
      const p = allWork().find((x) => x.slug === slug)
      if (!slug) return <span className="text-term-red">usage: open &lt;project&gt; — see `projects`</span>
      if (!p) return <span className="text-term-red">open: no such project: {slug}</span>
      const url = p.live ?? p.repo
      if (!url)
        return (
          <span className="text-term-red">
            open: {slug} has no link yet{p.status === 'planned' ? ' (it is still planned)' : ''}
          </span>
        )
      window.open(url, '_blank', 'noopener')
      return <span>opening <Link href={url}>{url}</Link> …</span>
    },
  },

  skills: {
    description: 'my toolbox',
    run: () => (
      <div className="grid grid-cols-[auto_1fr] gap-x-4">
        {Object.entries(profile.skills).map(([group, items]) => (
          <div key={group} className="contents">
            <span className="text-term-blue">{group}</span>
            <span>{items.join(' · ')}</span>
          </div>
        ))}
      </div>
    ),
  },

  contact: {
    description: 'how to reach me',
    run: () => (
      <div className="grid grid-cols-[auto_1fr] gap-x-4">
        {profile.socials.map((s) => (
          <div key={s.label} className="contents">
            <span className="text-term-blue">{s.label.toLowerCase()}</span>
            <Link href={s.href}>{s.handle}</Link>
          </div>
        ))}
      </div>
    ),
  },

  resume: {
    description: 'download my resume',
    hidden: !profile.resumeUrl,
    run: () => {
      window.open(profile.resumeUrl, '_blank', 'noopener')
      return <span>opening resume …</span>
    },
  },

  ls: {
    description: 'list sections',
    run: () => (
      <span className="space-x-4">
        {SECTIONS.map((s) => (
          <span key={s} className="text-term-blue">
            {s}/
          </span>
        ))}
        <span className="text-term-green">start*</span>
      </span>
    ),
  },

  cd: {
    description: 'jump to a section of the site',
    usage: 'cd <section>',
    run: ([dir], ctx) => {
      const target = dir?.replace(/\/$/, '')
      if (!target || target === '~' || target === '..') return
      if ((SECTIONS as readonly string[]).includes(target)) {
        ctx.launchSite(target)
        return <span className="text-term-muted">entering {target}/ …</span>
      }
      return <span className="text-term-red">cd: no such file or directory: {dir}</span>
    },
  },

  start: {
    description: 'launch the full portfolio site',
    run: (_, ctx) => {
      ctx.launchSite()
      return <span className="text-term-green">launching GUI …</span>
    },
  },

  history: {
    description: 'show command history',
    run: (_, ctx) => (
      <div>
        {ctx.history.map((h, i) => (
          <div key={i}>
            <span className="inline-block w-8 text-right text-term-muted">{i + 1}</span> {h}
          </div>
        ))}
      </div>
    ),
  },

  echo: {
    description: 'print text',
    usage: 'echo <text>',
    run: (args) => <span>{args.join(' ')}</span>,
  },

  date: {
    description: 'current date & time',
    run: () => <span>{new Date().toString()}</span>,
  },

  clear: {
    description: 'clear the screen',
    run: (_, ctx) => ctx.clear(),
  },

  // easter eggs
  sudo: {
    description: '',
    hidden: true,
    run: () => <span className="text-term-red">nice try. this incident will be reported. 🚨</span>,
  },
  exit: { description: '', hidden: true, run: (_, ctx) => ctx.launchSite() },
  gui: { description: '', hidden: true, run: (_, ctx) => ctx.launchSite() },
  hello: { description: '', hidden: true, run: () => <span>hey there 👋 — try `help`</span> },
  rm: { description: '', hidden: true, run: () => <span className="text-term-red">rm: permission denied (good try though)</span> },
}

export function complete(input: string): string | null {
  const [cmd, ...rest] = input.trimStart().split(/\s+/)
  if (rest.length === 0) {
    const matches = Object.keys(commands).filter((c) => c.startsWith(cmd) && !commands[c].hidden)
    return matches.length === 1 ? matches[0] + ' ' : null
  }
  const partial = rest[rest.length - 1]
  const pool =
    cmd === 'open' ? allWork().map((p) => p.slug) : cmd === 'cd' ? [...SECTIONS] : []
  const matches = pool.filter((x) => x.startsWith(partial))
  return matches.length === 1 ? `${cmd} ${matches[0]}` : null
}
