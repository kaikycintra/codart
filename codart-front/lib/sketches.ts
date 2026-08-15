import type p5 from 'p5'

export type SketchFn = (p: p5, w: number, h: number) => void

/** Serializable sketch info — safe to pass from Server to Client Components. */
export type SketchMeta = {
  id: string
  title: string
  author: string
  authorHandle: string
  hue: number
  description: string
  category: string
  tags: string[]
  likes: number
  views: number
  forks: number
  createdAt: string
}

/** Full sketch record including the (non-serializable) draw function. */
export type Sketch = SketchMeta & {
  create: SketchFn
}

/* ---------------------------------- sketches --------------------------------- */

const flowField: SketchFn = (p, w, h) => {
  const particles: { x: number; y: number }[] = []
  p.setup = () => {
    p.createCanvas(w, h)
    p.colorMode(p.HSB, 360, 100, 100, 1)
    p.background(240, 40, 6)
    for (let i = 0; i < 320; i++) particles.push({ x: p.random(w), y: p.random(h) })
    p.strokeWeight(1.4)
  }
  p.draw = () => {
    p.noStroke()
    p.fill(240, 40, 6, 0.05)
    p.rect(0, 0, w, h)
    const t = p.frameCount * 0.0025
    for (const pt of particles) {
      const a = p.noise(pt.x * 0.0025, pt.y * 0.0025, t) * Math.PI * 4
      const hue = (p.noise(pt.x * 0.002, pt.y * 0.002) * 320 + p.frameCount * 0.15) % 360
      p.stroke(hue, 85, 100, 0.75)
      p.point(pt.x, pt.y)
      pt.x += Math.cos(a) * 1.6
      pt.y += Math.sin(a) * 1.6
      if (pt.x < 0 || pt.x > w || pt.y < 0 || pt.y > h) {
        pt.x = p.random(w)
        pt.y = p.random(h)
      }
    }
  }
}

const phyllotaxis: SketchFn = (p, w, h) => {
  let n = 0
  const c = 8
  p.setup = () => {
    p.createCanvas(w, h)
    p.colorMode(p.HSB, 360, 100, 100, 1)
    p.background(280, 45, 8)
    p.noStroke()
  }
  p.draw = () => {
    const scale = Math.min(w, h) / 420
    for (let i = 0; i < 6; i++) {
      const a = n * 137.5
      const r = c * Math.sqrt(n) * scale
      const x = w / 2 + r * Math.cos(p.radians(a))
      const y = h / 2 + r * Math.sin(p.radians(a))
      const hue = (n * 1.2 + p.frameCount * 0.4) % 360
      p.fill(hue, 80, 100, 0.9)
      p.circle(x, y, 6 * scale)
      n++
    }
    if (n > 1400) {
      n = 0
      p.background(280, 45, 8)
    }
  }
}

const circlePacking: SketchFn = (p, w, h) => {
  type C = { x: number; y: number; r: number; hue: number; grow: boolean }
  let circles: C[] = []
  const overlaps = (c: C) => {
    if (c.x - c.r < 0 || c.x + c.r > w || c.y - c.r < 0 || c.y + c.r > h) return true
    for (const o of circles) {
      if (o === c) continue
      const d = p.dist(c.x, c.y, o.x, o.y)
      if (d < c.r + o.r + 2) return true
    }
    return false
  }
  p.setup = () => {
    p.createCanvas(w, h)
    p.colorMode(p.HSB, 360, 100, 100, 1)
    p.background(20, 30, 8)
    p.noFill()
    p.strokeWeight(1.5)
  }
  p.draw = () => {
    for (let i = 0; i < 8; i++) {
      if (circles.length > 700) break
      const c: C = { x: p.random(w), y: p.random(h), r: 1, hue: p.random(360), grow: true }
      if (!overlaps(c)) circles.push(c)
    }
    p.background(20, 30, 8)
    for (const c of circles) {
      if (c.grow) {
        c.r += 0.6
        if (overlaps(c)) {
          c.r -= 0.6
          c.grow = false
        }
      }
      p.stroke(c.hue, 70, 100, 0.9)
      p.circle(c.x, c.y, c.r * 2)
    }
    if (circles.length > 700) circles = circles.filter((c) => c.r > 3)
  }
}

const truchet: SketchFn = (p, w, h) => {
  p.setup = () => {
    p.createCanvas(w, h)
    p.colorMode(p.HSB, 360, 100, 100, 1)
    p.noFill()
  }
  p.draw = () => {
    p.background(200, 50, 7)
    const step = Math.max(24, Math.min(w, h) / 8)
    p.strokeWeight(step * 0.14)
    const t = p.frameCount * 0.01
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        const flip = p.noise(x * 0.05, y * 0.05, t) > 0.5
        const hue = (p.noise(x * 0.01, y * 0.01) * 200 + 160 + p.frameCount * 0.3) % 360
        p.stroke(hue, 75, 100)
        if (flip) {
          p.arc(x, y, step, step, 0, p.HALF_PI)
          p.arc(x + step, y + step, step, step, p.PI, p.PI + p.HALF_PI)
        } else {
          p.arc(x + step, y, step, step, p.HALF_PI, p.PI)
          p.arc(x, y + step, step, step, -p.HALF_PI, 0)
        }
      }
    }
  }
}

const constellation: SketchFn = (p, w, h) => {
  type Node = { x: number; y: number; vx: number; vy: number }
  const nodes: Node[] = []
  p.setup = () => {
    p.createCanvas(w, h)
    const count = Math.floor((w * h) / 14000)
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: p.random(w),
        y: p.random(h),
        vx: p.random(-0.4, 0.4),
        vy: p.random(-0.4, 0.4),
      })
    }
  }
  p.draw = () => {
    p.background(18, 20, 24)
    for (const n of nodes) {
      n.x += n.vx
      n.y += n.vy
      if (n.x < 0 || n.x > w) n.vx *= -1
      if (n.y < 0 || n.y > h) n.vy *= -1
    }
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = p.dist(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y)
        if (d < 110) {
          p.stroke(245, 110, 90, p.map(d, 0, 110, 180, 0))
          p.line(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y)
        }
      }
    }
    p.noStroke()
    p.fill(255, 120, 90)
    for (const n of nodes) p.circle(n.x, n.y, 3)
  }
}

const waves: SketchFn = (p, w, h) => {
  p.setup = () => {
    p.createCanvas(w, h)
    p.colorMode(p.HSB, 360, 100, 100, 1)
    p.noFill()
  }
  p.draw = () => {
    p.background(210, 60, 8)
    const layers = 26
    for (let l = 0; l < layers; l++) {
      const hue = (l * 8 + p.frameCount * 0.5) % 360
      p.stroke(hue, 70, 100, 0.85)
      p.strokeWeight(1.2)
      p.beginShape()
      for (let x = -10; x <= w + 10; x += 10) {
        const y =
          h / 2 +
          Math.sin(x * 0.012 + l * 0.35 + p.frameCount * 0.02) * (40 + l * 3) +
          p.noise(x * 0.005, l * 0.2, p.frameCount * 0.01) * 60 -
          30
        p.vertex(x, y)
      }
      p.endShape()
    }
  }
}

const spirograph: SketchFn = (p, w, h) => {
  const pts: { x: number; y: number }[] = []
  let a = 0
  const R = () => Math.min(w, h) * 0.32
  p.setup = () => {
    p.createCanvas(w, h)
    p.colorMode(p.HSB, 360, 100, 100, 1)
    p.background(320, 30, 8)
  }
  p.draw = () => {
    p.noStroke()
    p.fill(320, 30, 8, 0.04)
    p.rect(0, 0, w, h)
    const r = R()
    for (let i = 0; i < 6; i++) {
      a += 0.03
      const k = 5
      const x = w / 2 + r * Math.cos(a) + r * 0.5 * Math.cos(k * a)
      const y = h / 2 + r * Math.sin(a) + r * 0.5 * Math.sin(k * a)
      pts.push({ x, y })
      if (pts.length > 260) pts.shift()
    }
    p.noFill()
    p.strokeWeight(1.6)
    for (let i = 1; i < pts.length; i++) {
      const hue = (i * 1.4 + p.frameCount) % 360
      p.stroke(hue, 85, 100, i / pts.length)
      p.line(pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y)
    }
  }
}

const recursiveTree: SketchFn = (p, w, h) => {
  p.setup = () => {
    p.createCanvas(w, h)
    p.colorMode(p.HSB, 360, 100, 100, 1)
  }
  const branch = (len: number, depth: number) => {
    const sway = Math.sin(p.frameCount * 0.015 + depth) * 0.12
    const hue = (120 + depth * 18 + p.frameCount * 0.3) % 360
    p.stroke(hue, 60, 100, 0.9)
    p.strokeWeight(Math.max(0.5, depth * 0.6))
    p.line(0, 0, 0, -len)
    p.translate(0, -len)
    if (len > 8 && depth < 10) {
      p.push()
      p.rotate(0.5 + sway)
      branch(len * 0.72, depth + 1)
      p.pop()
      p.push()
      p.rotate(-0.5 + sway)
      branch(len * 0.72, depth + 1)
      p.pop()
    }
  }
  p.draw = () => {
    p.background(140, 45, 7)
    p.push()
    p.translate(w / 2, h)
    branch(Math.min(w, h) * 0.22, 1)
    p.pop()
  }
}

const moire: SketchFn = (p, w, h) => {
  p.setup = () => {
    p.createCanvas(w, h)
    p.colorMode(p.HSB, 360, 100, 100, 1)
    p.noFill()
    p.strokeWeight(1.2)
  }
  p.draw = () => {
    p.background(260, 40, 6)
    const t = p.frameCount * 0.01
    const c1x = w / 2 + Math.cos(t) * w * 0.12
    const c1y = h / 2 + Math.sin(t * 1.3) * h * 0.12
    const c2x = w / 2 - Math.cos(t * 0.8) * w * 0.12
    const c2y = h / 2 - Math.sin(t) * h * 0.12
    const max = Math.max(w, h) * 1.1
    for (let r = 6; r < max; r += 12) {
      p.stroke((r * 0.3 + p.frameCount) % 360, 70, 100, 0.5)
      p.circle(c1x, c1y, r)
      p.stroke((r * 0.3 + 180 + p.frameCount) % 360, 70, 100, 0.5)
      p.circle(c2x, c2y, r)
    }
  }
}

/* ---------------------------------- registry --------------------------------- */

export const sketches: Sketch[] = [
  {
    id: 'flow-field',
    title: 'Chromatic Flow Field',
    author: 'Mira Okafor',
    authorHandle: 'miraok',
    hue: 300,
    description:
      'Three hundred particles drift through a Perlin-noise vector field, each leaving a hue-shifted trail. The field slowly rotates over time, so no two frames ever repeat. Built entirely with p5.js noise() and additive-feeling low-alpha fills.',
    category: 'Generative',
    tags: ['perlin', 'particles', 'flow-field'],
    likes: 1284,
    views: 20411,
    forks: 212,
    createdAt: '2025-11-02',
    create: flowField,
  },
  {
    id: 'phyllotaxis',
    title: 'Phyllotaxis Bloom',
    author: 'Dev Ramanujan',
    authorHandle: 'dev_r',
    hue: 45,
    description:
      'A sunflower seed head grown from the golden angle (137.5°). Each frame plants six new seeds, cycling hue by index so the spiral reads as a rotating rainbow before resetting to bloom again.',
    category: 'Math',
    tags: ['golden-angle', 'spiral', 'nature'],
    likes: 962,
    views: 15230,
    forks: 178,
    createdAt: '2025-10-21',
    create: phyllotaxis,
  },
  {
    id: 'circle-packing',
    title: 'Greedy Circle Packing',
    author: 'Lena Vasquez',
    authorHandle: 'lenav',
    hue: 20,
    description:
      'Circles spawn at random points and grow until they touch a neighbor or the edge, then freeze. A classic constraint-based packing algorithm that fills negative space with organic density.',
    category: 'Algorithms',
    tags: ['packing', 'collision', 'procedural'],
    likes: 1547,
    views: 28890,
    forks: 401,
    createdAt: '2025-09-14',
    create: circlePacking,
  },
  {
    id: 'truchet',
    title: 'Noise Truchet Tiles',
    author: 'Kai Nakamura',
    authorHandle: 'kai_n',
    hue: 190,
    description:
      'A grid of quarter-arc Truchet tiles whose orientation is driven by animated 3D Perlin noise. Where the noise crosses 0.5 the tile flips, producing endlessly rearranging maze-like ribbons.',
    category: 'Generative',
    tags: ['truchet', 'tiling', 'noise'],
    likes: 833,
    views: 12004,
    forks: 145,
    createdAt: '2025-12-01',
    create: truchet,
  },
  {
    id: 'constellation',
    title: 'Drifting Constellation',
    author: 'Amara Bello',
    authorHandle: 'amara',
    hue: 8,
    description:
      'Free-floating nodes bounce inside the frame; whenever two pass within range a line is drawn between them, its opacity falling off with distance. The node count scales with the canvas area.',
    category: 'Interactive',
    tags: ['network', 'graph', 'physics'],
    likes: 2103,
    views: 41220,
    forks: 588,
    createdAt: '2025-08-30',
    create: constellation,
  },
  {
    id: 'waves',
    title: 'Layered Sine Sea',
    author: 'Tomas Ek',
    authorHandle: 'tomasek',
    hue: 210,
    description:
      'Twenty-six overlapping polylines combine a base sine wave with layered Perlin noise, each tinted a step further around the color wheel. The result is a shifting topographic sea of light.',
    category: 'Generative',
    tags: ['waves', 'sine', 'gradient'],
    likes: 1176,
    views: 18760,
    forks: 233,
    createdAt: '2025-11-19',
    create: waves,
  },
  {
    id: 'spirograph',
    title: 'Hypotrochoid Trails',
    author: 'Priya Sharma',
    authorHandle: 'priyas',
    hue: 320,
    description:
      'A parametric hypotrochoid traces looping petals while a fading trail keeps the most recent 260 segments alive. Color runs along the length of the trail so the curve reads as a glowing filament.',
    category: 'Math',
    tags: ['parametric', 'curve', 'trail'],
    likes: 741,
    views: 10530,
    forks: 119,
    createdAt: '2025-10-05',
    create: spirograph,
  },
  {
    id: 'recursive-tree',
    title: 'Recursive Wind Tree',
    author: 'Owen Fitzgerald',
    authorHandle: 'owenf',
    hue: 130,
    description:
      'A binary fractal tree rebuilt every frame, each branch swaying with a depth-offset sine so the whole canopy breathes in the wind. Ten levels of recursion, colored from trunk to leaf.',
    category: 'Algorithms',
    tags: ['fractal', 'recursion', 'l-system'],
    likes: 1398,
    views: 24110,
    forks: 356,
    createdAt: '2025-09-27',
    create: recursiveTree,
  },
  {
    id: 'moire',
    title: 'Moiré Interference',
    author: 'Sofia Marchetti',
    authorHandle: 'sofiam',
    hue: 265,
    description:
      'Two families of concentric rings drift on offset paths. Where their circles overlap, interference patterns bloom into moiré textures that ripple across the frame as the centers move.',
    category: 'Generative',
    tags: ['moire', 'interference', 'optical'],
    likes: 689,
    views: 9420,
    forks: 97,
    createdAt: '2025-12-08',
    create: moire,
  },
]

export const categories = ['All', 'Generative', 'Algorithms', 'Math', 'Interactive']

export function getSketch(id: string) {
  return sketches.find((s) => s.id === id)
}

/** Serializable metadata (no draw function) — safe across the RSC boundary. */
export function toMeta(s: Sketch): SketchMeta {
  const { create, ...meta } = s
  return meta
}

export const sketchMetas: SketchMeta[] = sketches.map(toMeta)

/** Client-side lookup of a sketch's draw function by id. */
export function getSketchFn(id: string): SketchFn | undefined {
  return sketches.find((s) => s.id === id)?.create
}
