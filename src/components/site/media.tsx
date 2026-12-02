import { forwardRef, useEffect, useState } from 'react'
import { Download, Music2 } from 'lucide-react'

import type { ProjectVideo } from '#/data/profile'
import { cn } from '#/lib/utils'

/**
 * Whether this browser can decode the video's codec. `null` until mounted (SSR has no answer).
 * iPhone videos are HEVC (`hvc1`), which Safari plays but Firefox and some Chrome setups don't.
 */
export function useCanPlay(video?: ProjectVideo) {
  const [ok, setOk] = useState<boolean | null>(null)
  useEffect(() => {
    if (!video) return
    if (!video.codecs) return setOk(true)
    const probe = document.createElement('video')
    setOk(probe.canPlayType(`video/mp4; codecs="${video.codecs}"`) !== '')
  }, [video])
  return ok
}

/** Muted, looping video used as a card cover; the parent plays/pauses it on hover via the ref. */
export const CoverVideo = forwardRef<HTMLVideoElement, { video: ProjectVideo; className?: string }>(function CoverVideo(
  { video, className },
  ref,
) {
  const ok = useCanPlay(video)
  if (ok === false) {
    return (
      <div className={cn('flex items-center justify-center bg-term-bar text-term-green/60', className)}>
        <Music2 className="size-10" />
      </div>
    )
  }
  return (
    <video
      ref={ref}
      src={`${video.src}#t=0.5`}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      tabIndex={-1}
      className={className}
    />
  )
})

export function VideoPlayer({ video, label }: { video: ProjectVideo; label: string }) {
  const ok = useCanPlay(video)
  return (
    <figure className="mx-auto w-full max-w-xs">
      <div
        className="relative overflow-hidden rounded-[1.75rem] border-4 border-term-border bg-black shadow-2xl ring-1 ring-white/5"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
      >
        {ok === false ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <Music2 className="size-8 text-term-green" />
            <p className="text-sm text-muted-foreground">
              Your browser can't play this video format (HEVC). Try Safari, or download it.
            </p>
            <a
              href={video.src}
              download
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 font-mono text-xs hover:bg-accent"
            >
              <Download className="size-3.5" /> download
            </a>
          </div>
        ) : (
          <video
            src={`${video.src}#t=0.1`}
            controls
            playsInline
            preload="metadata"
            aria-label={label}
            className="absolute inset-0 size-full object-cover"
          />
        )}
      </div>
      {video.caption && (
        <figcaption className="mt-2.5 text-center text-sm text-muted-foreground">{video.caption}</figcaption>
      )}
    </figure>
  )
}
