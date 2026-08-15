'use client'

import { useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowLeft,
  Heart,
  GitFork,
  Eye,
  Share2,
  RotateCcw,
  Maximize2,
} from 'lucide-react'
import { P5Canvas } from '../components/p5-canvas'
import { Avatar } from '../components/avatar'
import { SketchCard } from '../components/sketch-card'
import { getSketchFn, type SketchMeta } from '../../lib/sketches'

function compact(n: number) {
  return Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
}

export function SketchDetail({
  sketch,
  related,
}: {
  sketch: SketchMeta
  related: SketchMeta[]
}) {
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(sketch.likes)
  const [runKey, setRunKey] = useState(0)
  const draw = getSketchFn(sketch.id)

  const toggleLike = () => {
    setLiked((v) => !v)
    setLikes((n) => (liked ? n - 1 : n + 1))
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to gallery
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        {/* canvas + controls */}
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-black">
            {draw && (
              <P5Canvas
                key={runKey}
                sketch={draw}
                className="absolute inset-0 h-full w-full [&_canvas]:!h-full [&_canvas]:!w-full [&_canvas]:object-cover"
              />
            )}
            <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-background/70 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Running
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              onClick={() => setRunKey((k) => k + 1)}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary px-3 py-2 text-sm text-foreground transition-colors hover:border-primary"
            >
              <RotateCcw className="h-4 w-4" />
              Restart
            </button>
            <button className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary px-3 py-2 text-sm text-foreground transition-colors hover:border-primary">
              <Maximize2 className="h-4 w-4" />
              Fullscreen
            </button>
            <button className="ml-auto inline-flex items-center gap-2 rounded-md border border-border bg-secondary px-3 py-2 text-sm text-foreground transition-colors hover:border-primary">
              <GitFork className="h-4 w-4" />
              Fork this sketch
            </button>
          </div>

          {/* description */}
          <div className="mt-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              About this sketch
            </h2>
            <p className="mt-3 text-pretty leading-relaxed text-foreground/90">
              {sketch.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {sketch.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {sketch.category}
          </p>
          <h1 className="mt-2 text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground">
            {sketch.title}
          </h1>

          <div className="mt-5 flex items-center gap-3 rounded-lg border border-border bg-card p-3">
            <Avatar name={sketch.author} hue={sketch.hue} size={40} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-card-foreground">
                {sketch.author}
              </p>
              <p className="truncate font-mono text-xs text-muted-foreground">
                @{sketch.authorHandle}
              </p>
            </div>
            <button className="ml-auto rounded-md border border-border px-3 py-1.5 text-xs text-foreground transition-colors hover:border-primary">
              Follow
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <button
              onClick={toggleLike}
              aria-pressed={liked}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                liked
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-secondary text-foreground hover:border-primary'
              }`}
            >
              <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
              {compact(likes)}
            </button>
            <button
              className="rounded-md border border-border bg-secondary p-2.5 text-foreground transition-colors hover:border-primary"
              aria-label="Share"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>

          <dl className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border">
            <Stat icon={<Eye className="h-3.5 w-3.5" />} label="Views" value={compact(sketch.views)} />
            <Stat icon={<Heart className="h-3.5 w-3.5" />} label="Likes" value={compact(likes)} />
            <Stat icon={<GitFork className="h-3.5 w-3.5" />} label="Forks" value={compact(sketch.forks)} />
          </dl>

          <p className="mt-4 font-mono text-xs text-muted-foreground">
            Published {new Date(sketch.createdAt).toLocaleDateString('en', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </aside>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-border pt-10">
          <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            More like this
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <SketchCard key={s.id} sketch={s} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex flex-col items-center gap-1 bg-card p-3">
      <span className="flex items-center gap-1 text-muted-foreground">{icon}</span>
      <span className="font-mono text-sm font-medium text-card-foreground">{value}</span>
      <span className="font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
    </div>
  )
}
