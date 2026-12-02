# Portfolio

A personal portfolio with an interactive terminal intro, built with **React**, **TanStack Start**, **Tailwind v4** and **shadcn/ui** (TSX).

- `/` – terminal intro: boot sequence, auto-typed `whoami`, then a working shell (`help`, `about`, `projects`, `open <project>`, `skills`, `contact`, `cd <section>`, `start`, …) with Tab completion and ↑/↓ history.
- `/home` – the full portfolio site (hero, about, projects, skills, contact).

## Make it yours

All personal content lives in **`src/data/profile.ts`**. Both the terminal and the site read from it.
Terminal commands are in `src/components/terminal/commands.tsx`, so adding a command is one object entry.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Add more shadcn components

```bash
npx shadcn@latest add dialog
```
