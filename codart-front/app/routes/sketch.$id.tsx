import { data, useLoaderData } from "react-router";
import { SiteHeader } from '../components/site-header'
import { SketchDetail } from '../components/sketch-detail'
import { getSketch, sketches, toMeta } from '../../lib/sketches'

// 1. Equivalant to `generateStaticParams` (Used for Static Site Generation)
// In React Router v7, this expects an array of full URL paths.
export function prerender() {
  return sketches.map((s) => `/sketch/${s.id}`)
}

// 2. Data fetching moves here. Equivalent to the top half of your Next.js component.
export async function loader({ params }: { params: { id: string } }) {
  // Params are synchronous in React Router, no need to await them
  const sketch = getSketch(params.id)
  
  // Equivalent to Next.js `notFound()`
  if (!sketch) {
    throw data("Not Found", { status: 404 })
  }

  const related = sketches
    .filter((s) => s.id !== sketch.id && s.category === sketch.category)
    .slice(0, 3)
  const filler = sketches.filter((s) => s.id !== sketch.id).slice(0, 3)
  const finalRelated = (related.length ? related : filler).slice(0, 3).map(toMeta)

  // Return the data so the component and meta functions can use it
  return { 
    sketch: toMeta(sketch), 
    related: finalRelated 
  }
}

// 3. Equivalent to `generateMetadata`
// It receives the exact output of your `loader` function in the `data` prop
export function meta({ data }: { data: { sketch: any, related: any } | undefined }) {
  // If the loader threw a 404, `data` will be undefined
  if (!data) {
    return [{ title: 'Sketch not found — Sketchbook' }]
  }

  return [
    { title: `${data.sketch.title} by ${data.sketch.author} — Sketchbook` },
    { name: "description", content: data.sketch.description },
  ]
}

// 4. The actual UI Component
// Notice it is NO LONGER async. It gets its data via the `useLoaderData` hook.
export default function SketchPage() {
  const { sketch, related } = useLoaderData<typeof loader>()

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <SketchDetail sketch={sketch} related={related} />
    </main>
  )
}