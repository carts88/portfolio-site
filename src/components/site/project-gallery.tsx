import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'

import type { ProjectImage } from '#/data/profile'
import { cn } from '#/lib/utils'

/** A screenshot dressed up as a browser window. */
export function BrowserFrame({
  url,
  className,
  children,
}: {
  url?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('overflow-hidden rounded-xl border border-term-border bg-term-bg shadow-2xl', className)}>
      <div className="flex min-h-9 items-center gap-3 border-b border-term-border bg-term-bar px-3 py-2">
        {url && (
          <span className="max-w-[70%] truncate rounded-md bg-background/60 px-3 py-0.5 font-mono text-[11px] text-term-muted">
            {url}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

export function ProjectGallery({ images, url }: { images: ProjectImage[]; url?: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const [lead, ...rest] = images
  const host = url?.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <div className="space-y-4">
      <Shot image={lead} onOpen={() => setOpen(0)} host={host} priority />
      {rest.length > 0 && (
        <div
          className={cn(
            'grid gap-4',
            // 3 → one row of 3; 2 or 4+ → rows of 2 (avoids a lone orphan); 1 → full width
            rest.length === 3 ? 'sm:grid-cols-3' : rest.length >= 2 ? 'sm:grid-cols-2' : 'grid-cols-1',
          )}
        >
          {rest.map((img, i) => (
            <Shot key={img.src} image={img} onOpen={() => setOpen(i + 1)} compact={rest.length > 1} />
          ))}
        </div>
      )}
      {open !== null && <Lightbox images={images} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </div>
  )
}

function Shot({
  image,
  onOpen,
  host,
  compact = false,
  priority = false,
}: {
  image: ProjectImage
  onOpen: () => void
  host?: string
  compact?: boolean
  priority?: boolean
}) {
  return (
    <figure className="group">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View larger: ${image.caption ?? image.alt}`}
        className="block w-full cursor-zoom-in rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-term-green"
      >
        <BrowserFrame
          url={compact ? undefined : host}
          className="transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-term-green/50"
        >
          <div className={cn('relative overflow-hidden', compact && 'aspect-[16/10]')}>
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className={cn(
                'block w-full transition-transform duration-500 group-hover:scale-[1.015]',
                compact && 'h-full object-cover object-left-top',
              )}
            />
            <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 font-mono text-[11px] text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
              <Maximize2 className="size-3" /> expand
            </span>
          </div>
        </BrowserFrame>
      </button>
      {image.caption && (
        <figcaption className={cn('mt-2.5 text-muted-foreground', compact ? 'text-xs' : 'text-sm')}>
          {image.caption}
        </figcaption>
      )}
    </figure>
  )
}

function Lightbox({
  images,
  index,
  onChange,
  onClose,
}: {
  images: ProjectImage[]
  index: number
  onChange: (i: number) => void
  onClose: () => void
}) {
  const img = images[index]
  const many = images.length > 1
  const go = useCallback(
    (d: number) => onChange((index + d + images.length) % images.length),
    [index, images.length, onChange],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [go, onClose])

  const navBtn =
    'absolute top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-2.5 text-white backdrop-blur transition-colors hover:bg-black/80'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={img.caption ?? img.alt}
      onClick={onClose}
      className="animate-in fade-in fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/85 p-4 backdrop-blur-sm duration-200 sm:p-10"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        autoFocus
        className="absolute top-4 right-4 rounded-full border border-white/15 bg-black/60 p-2 text-white hover:bg-black/80"
      >
        <X className="size-5" />
      </button>

      <img
        src={img.src}
        alt={img.alt}
        onClick={(e) => e.stopPropagation()}
        className="animate-in zoom-in-95 max-h-[82dvh] max-w-full rounded-lg border border-white/10 object-contain shadow-2xl duration-200"
      />
      <p className="font-mono text-sm text-white/80" onClick={(e) => e.stopPropagation()}>
        {img.caption}
        {many && (
          <span className="ml-3 text-white/50">
            {index + 1}/{images.length}
          </span>
        )}
      </p>

      {many && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation()
              go(-1)
            }}
            className={cn(navBtn, 'left-3 sm:left-6')}
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation()
              go(1)
            }}
            className={cn(navBtn, 'right-3 sm:right-6')}
          >
            <ChevronRight className="size-5" />
          </button>
        </>
      )}
    </div>
  )
}
