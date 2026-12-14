'use strict'

function validatePoints(points) {
  if (!Array.isArray(points) || points.length < 4) throw new Error('need at least four points')
  const seen = new Set()
  for (const p of points) {
    if (!Array.isArray(p) || p.length !== 3 || !p.every(Number.isFinite)) throw new Error('expected finite 3D points')
    const key = JSON.stringify(p)
    if (seen.has(key)) throw new Error('duplicate point')
    seen.add(key)
  }
}

module.exports = { validatePoints }
