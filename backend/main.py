from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict
from pathlib import Path

class SketchMeta(BaseModel):
    id: str
    title: str
    author: str
    authorHandle: str
    hue: int
    description: str
    category: str
    tags: List[str]
    likes: int
    views: int
    forks: int
    createdAt: str

class Sketch(SketchMeta):
    filesystem: Dict[str, str]

MOCK_SKETCHES: List[Sketch] = [
    Sketch(
        id="flow-field",
        title="Chromatic Flow Field",
        author="Mira Okafor",
        authorHandle="miraok",
        hue=300,
        description="Three hundred particles drift through a Perlin-noise vector field...",
        category="Generative",
        tags=["perlin", "particles", "flow-field"],
        likes=1284,
        views=20411,
        forks=212,
        createdAt="2025-11-02",
        filesystem={
            "sketch.js": """
let particles = [];
function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 1);
  background(240, 40, 6);
  for (let i = 0; i < 320; i++) particles.push({ x: random(width), y: random(height) });
  strokeWeight(1.4);
}

function draw() {
  noStroke();
  fill(240, 40, 6, 0.05);
  rect(0, 0, width, height);
  let t = frameCount * 0.0025;
  for (let pt of particles) {
    let a = noise(pt.x * 0.0025, pt.y * 0.0025, t) * Math.PI * 4;
    let hue = (noise(pt.x * 0.002, pt.y * 0.002) * 320 + frameCount * 0.15) % 360;
    stroke(hue, 85, 100, 0.75);
    point(pt.x, pt.y);
    pt.x += Math.cos(a) * 1.6;
    pt.y += Math.sin(a) * 1.6;
    if (pt.x < 0 || pt.x > width || pt.y < 0 || pt.y > height) {
      pt.x = random(width);
      pt.y = random(height);
    }
  }
}
            """,
            "style.css": """
html, body { margin: 0; padding: 0; overflow: hidden; background: #000; }
canvas { display: block; }
            """
        }
    ),
    Sketch(
        id="circle-packing",
        title="Greedy Circle Packing",
        author="Lena Vasquez",
        authorHandle="lenav",
        hue=20,
        description="Circles spawn at random points and grow until they touch...",
        category="Algorithms",
        tags=["packing", "collision", "procedural"],
        likes=1547,
        views=28890,
        forks=401,
        createdAt="2025-09-14",
        filesystem={
            "sketch.js": """
let circles = [];
function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 1);
  background(20, 30, 8);
  noFill();
  strokeWeight(1.5);
}
function overlaps(c) {
  if (c.x - c.r < 0 || c.x + c.r > width || c.y - c.r < 0 || c.y + c.r > height) return true;
  for (let o of circles) {
    if (o === c) continue;
    let d = dist(c.x, c.y, o.x, o.y);
    if (d < c.r + o.r + 2) return true;
  }
  return false;
}
function draw() {
  for (let i = 0; i < 8; i++) {
    if (circles.length > 700) break;
    let c = { x: random(width), y: random(height), r: 1, hue: random(360), grow: true };
    if (!overlaps(c)) circles.push(c);
  }
  background(20, 30, 8);
  for (let c of circles) {
    if (c.grow) {
      c.r += 0.6;
      if (overlaps(c)) { c.r -= 0.6; c.grow = false; }
    }
    stroke(c.hue, 70, 100, 0.9);
    circle(c.x, c.y, c.r * 2);
  }
}
            """
        }
    )
]

app = FastAPI()

@app.get("/api/sketches", response_model=List[SketchMeta])
def get_all_sketches():
    """Returns only the metadata for all sketches (lighter payload for grids)"""
    # Exclude the filesystem dictionary for the index route
    return [SketchMeta(**sketch.model_dump(exclude={"filesystem"})) for sketch in MOCK_SKETCHES]


@app.get("/api/sketches/{sketch_id}", response_model=Sketch)
def get_sketch_by_id(sketch_id: str):
    """Returns the full sketch including the filesystem"""
    for sketch in MOCK_SKETCHES:
        if sketch.id == sketch_id:
            return sketch
    raise HTTPException(status_code=404, detail="Sketch not found")


PROJECT_ROOT = Path(__file__).parent.parent
DIST_DIR = PROJECT_ROOT / "codart-front" / "dist"

app.frontend(
    "/", 
    directory=str(DIST_DIR), 
    fallback="index.html", 
)