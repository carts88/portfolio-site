import type { ReactNode } from 'react'
import { ChevronDown, Copy, Minus, Plus, Square, SquareTerminal, X } from 'lucide-react'

import { cn } from '#/lib/utils'

/** The `>_` profile icon Windows Terminal shows on a tab. */
export function ShellIcon({ className }: { className?: string }) {
  return <SquareTerminal aria-hidden className={cn('size-3.5 shrink-0 text-term-green', className)} />
}

/**
 * Lets a window make its maximize button real. Render a <button> or <Link> with the given
 * className and icon; minimize and close stay decorative.
 */
export type RenderMaximize = (slot: { className: string; icon: ReactNode }) => ReactNode

/** Minimize / maximize / close, as on the right of a Windows title bar. */
export function WindowControls({
  className,
  size = 'md',
  maximized = false,
  renderMaximize,
}: {
  className?: string
  size?: 'sm' | 'md'
  /** show the "restore" icon instead of "maximize" */
  maximized?: boolean
  renderMaximize?: RenderMaximize
}) {
  const icon = size === 'sm' ? 'size-3' : 'size-3.5'
  const slot = cn('flex h-full items-center', size === 'sm' ? 'px-2' : 'px-3.5')
  const MaxIcon = maximized ? Copy : Square

  return (
    <span className={cn('flex shrink-0 items-center self-stretch text-term-muted', className)}>
      <span aria-hidden className={slot}>
        <Minus className={icon} />
      </span>
      {renderMaximize ? (
        renderMaximize({
          className: cn(
            slot,
            'relative z-10 cursor-pointer outline-none transition-colors hover:bg-term-fg/10 hover:text-term-fg focus-visible:bg-term-fg/10 focus-visible:text-term-fg',
          ),
          // Windows' restore glyph has the back square top-right: mirror lucide's Copy
          icon: <MaxIcon aria-hidden className={cn(icon, maximized ? '-scale-x-90 scale-y-90' : 'scale-90')} />,
        })
      ) : (
        <span aria-hidden className={slot}>
          <MaxIcon className={cn(icon, 'scale-90')} />
        </span>
      )}
      <span aria-hidden className={slot}>
        <X className={icon} />
      </span>
    </span>
  )
}

/** A Windows Terminal tab strip: one active tab, the new-tab buttons, and window controls. */
export function TabStrip({
  title,
  className,
  maximized,
  renderMaximize,
}: {
  title: string
  className?: string
  maximized?: boolean
  renderMaximize?: RenderMaximize
}) {
  return (
    <div className={cn('flex items-end gap-1 border-b border-term-border bg-term-bar pt-2 pl-2 font-mono text-xs', className)}>
      {/* active tab: same colour as the screen below, so it merges into it */}
      <div className="-mb-px flex min-w-0 items-center gap-2 rounded-t-md border border-b-0 border-term-border bg-term-bg py-2 pr-2.5 pl-3 text-term-fg">
        <ShellIcon />
        <span className="truncate">{title}</span>
        <X aria-hidden className="ml-3 size-3 shrink-0 text-term-muted" />
      </div>
      <span aria-hidden className="hidden items-center gap-0.5 self-center pb-1 pl-1 text-term-muted sm:flex">
        <Plus className="size-3.5" />
        <span className="mx-1.5 h-3.5 w-px bg-term-border" />
        <ChevronDown className="size-3.5" />
      </span>
      <WindowControls className="ml-auto -mt-2" maximized={maximized} renderMaximize={renderMaximize} />
    </div>
  )
}
