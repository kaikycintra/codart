import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { SketchCard } from './sketch-card'
import { categories, sketchMetas } from '../../lib/sketches'

const sorts = ['Trending', 'Newest', 'Most liked'] as const
type Sort = (typeof sorts)[number]

export function Gallery() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState<Sort>('Trending')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = sketchMetas.filter((s) => {
      const matchesCat = category === 'All' || s.category === category
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.author.toLowerCase().includes(q) ||
        s.tags.some((t) => t.includes(q))
      return matchesCat && matchesQuery
    })

    list = [...list].sort((a, b) => {
      if (sort === 'Newest') return b.createdAt.localeCompare(a.createdAt)
      if (sort === 'Most liked') return b.likes - a.likes
      return b.views - a.views
    })
    return list
  }, [query, category, sort])

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      {/* controls */}
      <div className="sticky top-16 z-40 -mx-4 border-b border-border bg-background/80 px-4 py-4 backdrop-blur-md sm:mx-0 sm:rounded-none sm:px-0">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
                  category === c
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 lg:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sketches, authors, tags"
                className="w-full rounded-md border border-border bg-secondary py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-md border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
              aria-label="Sort sketches"
            >
              {sorts.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <SketchCard key={s.id} sketch={s} />
          ))}
        </div>
      ) : (
        <p className="mt-24 text-center font-mono text-sm text-muted-foreground">
          No sketches match your search.
        </p>
      )}
    </section>
  )
}
