'use client'

// Fixed background layers behind the page: gradient "worlds" that crossfade as sections scroll by, plus the floating-coins canvas.
export const WORLDS = ['sunset', 'stars', 'aurora', 'palace', 'water', 'mist']
export default function WorldLayers() {
  return (
    <>
      <div className="wb" aria-hidden="true">{WORLDS.map((w) => <i key={w} className={`w-${w}`} data-w={w} />)}</div>
      <canvas className="wc" aria-hidden="true" />
    </>
  )
}
