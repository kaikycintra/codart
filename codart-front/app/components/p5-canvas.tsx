import p5 from 'p5'
import { useEffect, useRef, useState } from 'react'
import type { SketchFn } from '../../lib/sketches'

type Props = {
  sketch: SketchFn
  /** When false, the sketch is unmounted (used to pause off-screen canvases). */
  active?: boolean
  className?: string
}

/**
 * Mounts a p5.js instance-mode sketch into a sized container.
 * p5 is imported dynamically because it touches `window`.
 */
export function P5Canvas({ sketch, active = true, className }: Props) {
  const holderRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!active) return
    const holder = holderRef.current
    if (!holder) return

    let instance: { remove: () => void } | null = null
    let cancelled = false

    import('p5').then((mod) => {
      if (cancelled || !holderRef.current) return
      const P5 = mod.default
      const w = holderRef.current.clientWidth || 400
      const h = holderRef.current.clientHeight || 300
      instance = new P5((p: p5) => sketch(p, w, h), holderRef.current)
      setReady(true)
    })

    return () => {
      cancelled = true
      instance?.remove()
      setReady(false)
    }
  }, [sketch, active])

  return (
    <div
      ref={holderRef}
      aria-hidden="true"
      className={className}
      data-ready={ready}
      style={{ lineHeight: 0 }}
    />
  )
}
