import { SiteHeader } from '../components/site-header'
import { Gallery } from '../components/gallery'
import { LiveCanvas } from '../components/live-canvas'
import { sketches } from '../../lib/sketches'

export default function HomePage() {
  const featured = sketches[0]

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      {/* hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 opacity-40">
          <LiveCanvas
            sketchId={featured.id}
            hue={featured.hue}
            className="absolute inset-0 h-full w-full"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
            Creative coding · powered by p5.js
          </p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            A home for algorithmic art that actually runs in your browser.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Browse a living gallery of generative sketches. Every thumbnail is a
            real program drawing itself in real time — open one to watch it full
            size, read the code notes, and fork it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#gallery"
              className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore the gallery
            </a>
            <div className="flex items-center gap-6 font-mono text-sm text-muted-foreground">
              <span>
                <span className="text-foreground">{sketches.length}</span> live sketches
              </span>
              <span>
                <span className="text-foreground">9</span> creators
              </span>
            </div>
          </div>
        </div>
      </section>

      <div id="gallery" className="pt-10">
        <Gallery />
      </div>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-8 font-mono text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <span>sketchbook — an OpenProcessing-style gallery demo</span>
          <span>Rendered with p5.js · {new Date().getFullYear()}</span>
        </div>
      </footer>
    </main>
  )
}
