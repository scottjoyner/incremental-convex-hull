'use strict'
const { validatePoints } = require('./input')
const { checkTopology } = require('./topology')
const sub = (a,b) => a.map((x,i) => x-b[i])
const dot = (a,b) => a.reduce((s,x,i) => s+x*b[i],0)
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]

function checkHull(points, faces, tolerance=1e-10) {
  validatePoints(points)
  if (!Number.isFinite(tolerance) || tolerance <= 0 || tolerance >= 1) throw new Error('invalid tolerance')
  const topology = checkTopology(faces, points.length)
  const scale = points.reduce((s,p) => Math.max(s,...p.map(Math.abs)),0)
  if (!scale) throw new Error('zero coordinate scale')
  const p = points.map(v => v.map(x => x/scale))
  let orientation = 0
  for (const [a,b,c] of faces) {
    const normal = cross(sub(p[b],p[a]),sub(p[c],p[a]))
    const norm = Math.hypot(...normal)
    if (norm <= tolerance) throw new Error('degenerate face')
    let positive = false, negative = false
    for (const v of p) {
      const d = dot(normal,sub(v,p[a]))/norm
      positive ||= d > tolerance
      negative ||= d < -tolerance
    }
    if (positive && negative) throw new Error('face is not a supporting plane')
    if (!positive && !negative) throw new Error('coplanar point cloud')
    const sign = positive ? 1 : -1
    if (orientation && sign !== orientation) throw new Error('inconsistent hull orientation')
    orientation = sign
  }
  return {...topology, orientation: orientation === 1 ? 'inward' : 'outward'}
}

module.exports = { checkHull }
