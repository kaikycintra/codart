import { data, useLoaderData } from "react-router";
import { SiteHeader } from '../components/site-header'
import { SketchDetail } from '../components/sketch-detail'
import type { Sketch, SketchMeta } from '../../lib/sketches'

export async function clientLoader({ params }: { params: { id: string } }) {
  const sketchRes = await fetch(`/api/sketches/${params.id}`);
  
  if (!sketchRes.ok) {
    if (sketchRes.status === 404) {
      throw data("Not Found", { status: 404 });
    }
    throw new Error("Failed to fetch sketch");
  }
  
  const sketch: Sketch = await sketchRes.json();

  const allRes = await fetch(`/api/sketches`);
  let related: SketchMeta[] = [];
  
  if (allRes.ok) {
    const allSketches: SketchMeta[] = await allRes.json();
    
    const categoryMatches = allSketches.filter(
      (s) => s.id !== sketch.id && s.category === sketch.category
    );
    const filler = allSketches.filter((s) => s.id !== sketch.id);
    
    related = (categoryMatches.length ? categoryMatches : filler).slice(0, 3);
  }

  return { sketch, related };
}

export function meta({ data }: { data: { sketch: Sketch, related: SketchMeta[] } | undefined }) {
  if (!data) {
    return [{ title: 'Sketch not found — Sketchbook' }]
  }

  return [
    { title: `${data.sketch.title} by ${data.sketch.author} — Sketchbook` },
    { name: "description", content: data.sketch.description },
  ]
}

export default function SketchPage() {
  const { sketch, related } = useLoaderData<typeof clientLoader>();

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      <SketchDetail sketch={sketch} related={related} />
    </main>
  )
}