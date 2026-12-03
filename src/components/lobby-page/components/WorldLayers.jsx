'use client'

// Fixed background behind the lobby: the same backdrop as the landing page (night base, pink/violet glows,
// slow drifting clouds), plus the floating-coins canvas.
export default function WorldLayers() {
  return (
    <>
      <div className="la" aria-hidden="true">
        <i className="la-a1" /><i className="la-a2" />
        <div className="la-cl"><b className="k1" /><b className="k2" /><b className="k3" /><b className="k4" /></div>
      </div>
      <canvas className="wc" aria-hidden="true" />
    </>
  )
}
