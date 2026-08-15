type Props = {
  name: string
  hue: number
  size?: number
}

/** Deterministic gradient avatar with the author's initials. */
export function Avatar({ name, hue, size = 24 }: Props) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full font-mono font-medium text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        background: `linear-gradient(135deg, hsl(${hue} 65% 45%), hsl(${(hue + 50) % 360} 70% 35%))`,
      }}
    >
      {initials}
    </span>
  )
}
