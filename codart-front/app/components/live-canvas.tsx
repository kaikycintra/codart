import { useEffect, useRef, useState } from 'react'
import { P5Canvas } from '../components/p5-canvas'
import { getSketchFn } from '../../lib/sketches'

type Props = {
  sketchId: string
  hue: number
  /** Only run the animation while hovered (gallery cards). */
  runOnHover?: boolean
  className?: string
}

/**
 * Wraps P5Canvas with an IntersectionObserver so only visible sketches run,
 * and shows a lightweight tinted placeholder before the canvas mounts.
 * Resolves the (non-serializable) draw function by id on the client.
 */
export function LiveCanvas({ sketchId, hue, runOnHover = false, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '200px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const sketch = getSketchFn(sketchId)
  const active = visible && (!runOnHover || hovered) && !!sketch

  return (
    <div
      ref={ref}
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* placeholder gradient using the sketch hue */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: active ? 0 : 1,
          background: `radial-gradient(120% 120% at 30% 20%, hsl(${hue} 70% 22%), hsl(${(hue + 60) % 360} 60% 8%))`,
        }}
      />
      {active && sketch && (
        <P5Canvas
          sketch={sketch}
          className="absolute inset-0 h-full w-full [&_canvas]:!h-full [&_canvas]:!w-full [&_canvas]:object-cover"
        />
      )}
    </div>
  )
}
