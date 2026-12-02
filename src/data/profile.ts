/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME — everything personal on the site comes from here.
 *  Both the terminal intro and the main site read this file.
 * ─────────────────────────────────────────────────────────────
 */

export type Project = {
  slug: string // used by the `open <slug>` terminal command
  name: string
  description: string
  tags: string[]
  repo?: string
  live?: string
}

export type Social = { label: string; href: string; handle: string }

export const profile = {
  name: 'Your Name',
  handle: 'yourhandle', // shown as the terminal user: yourhandle@portfolio
  role: 'Full-stack developer',
  location: 'Earth',
  tagline:
    'I build fast, well-crafted web apps with React and TypeScript — and I like my tools to feel like a terminal.',
  about: [
    "Hi! I'm a developer who enjoys turning ideas into polished, performant products. Most of my work lives in the React + TypeScript ecosystem, with TanStack Start on the server and shadcn/ui on the front.",
    "Outside of shipping features I care about DX, accessibility, and the small details that make an interface feel good to use.",
  ],
  skills: {
    languages: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
    frontend: ['React', 'TanStack Router', 'Tailwind CSS', 'shadcn/ui'],
    backend: ['TanStack Start', 'Node.js', 'PostgreSQL', 'REST / RPC'],
    tools: ['Git', 'Vite', 'Docker', 'Linux'],
  } as Record<string, string[]>,
  projects: [
    {
      slug: 'project-one',
      name: 'Project One',
      description: 'A short, punchy description of what this project does and why it is interesting.',
      tags: ['React', 'TanStack Start', 'Postgres'],
      repo: 'https://github.com/',
      live: 'https://example.com',
    },
    {
      slug: 'project-two',
      name: 'Project Two',
      description: 'Another project — maybe a CLI, a library, or a side project you are proud of.',
      tags: ['TypeScript', 'Node.js'],
      repo: 'https://github.com/',
    },
    {
      slug: 'project-three',
      name: 'Project Three',
      description: 'Something with a fun UI. Swap these placeholders for your real work.',
      tags: ['shadcn/ui', 'Tailwind'],
      live: 'https://example.com',
    },
  ] satisfies Project[],
  socials: [
    { label: 'GitHub', href: 'https://github.com/', handle: '@yourhandle' },
    { label: 'LinkedIn', href: 'https://linkedin.com/', handle: 'in/yourhandle' },
    { label: 'Email', href: 'mailto:you@example.com', handle: 'you@example.com' },
  ] satisfies Social[],
  resumeUrl: '', // e.g. '/resume.pdf' (put the file in /public)
}
