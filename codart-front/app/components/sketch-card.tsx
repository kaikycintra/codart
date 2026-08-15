import { Link } from 'react-router'
import { Heart, GitFork, Play } from 'lucide-react'
import { LiveCanvas } from '../components/live-canvas'
import type { SketchMeta } from '../../lib/sketches'
import { Avatar } from '../components/avatar'

function compact(n: number) {
  return Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
}

export function SketchCard({ sketch }: { sketch: SketchMeta }) {
  return (
    <Link
      to={`/sketch/${sketch.id}`}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/60"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <LiveCanvas
          sketchId={sketch.id}
          hue={sketch.hue}
          runOnHover
          className="absolute inset-0"
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-0" />
        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-background/70 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground backdrop-blur-sm">
          <Play className="h-3 w-3 text-primary" />
          Live
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-pretty font-medium leading-tight text-card-foreground transition-colors group-hover:text-primary">
            {sketch.title}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <Avatar hue={sketch.hue} name={sketch.author} size={22} />
          <span className="truncate text-sm text-muted-foreground">{sketch.author}</span>
        </div>

        <div className="mt-auto flex items-center gap-4 border-t border-border pt-3 font-mono text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5" />
            {compact(sketch.likes)}
          </span>
          <span className="flex items-center gap-1.5">
            <GitFork className="h-3.5 w-3.5" />
            {compact(sketch.forks)}
          </span>
          <span className="ml-auto rounded-sm bg-secondary px-2 py-0.5 text-[11px] uppercase tracking-wide">
            {sketch.category}
          </span>
        </div>
      </div>
    </Link>
  )
}
