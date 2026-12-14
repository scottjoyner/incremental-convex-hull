'use strict'

function checkTopology(faces, n) {
  if (!Array.isArray(faces) || faces.length < 4) throw new Error('need at least four faces')
  const seen = new Set(), edges = new Map(), vertices = new Set()
  for (const f of faces) {
    if (!Array.isArray(f) || f.length !== 3 || new Set(f).size !== 3 || !f.every(i => Number.isInteger(i) && i >= 0 && i < n)) throw new Error('invalid face')
    const key = [...f].sort((a,b) => a-b).join(',')
    if (seen.has(key)) throw new Error('duplicate face')
    seen.add(key)
    for (let i = 0; i < 3; i++) {
      const a = f[i], b = f[(i+1)%3], e = [Math.min(a,b), Math.max(a,b)].join(',')
      vertices.add(a)
      const [count, direction] = edges.get(e) || [0,0]
      edges.set(e, [count+1, direction + (a < b ? 1 : -1)])
    }
  }
  for (const [count, direction] of edges.values()) if (count !== 2 || direction !== 0) throw new Error('nonmanifold or inconsistently oriented edge')
  if (vertices.size - edges.size + faces.length !== 2) throw new Error('Euler characteristic is not two')
  return {vertices: vertices.size, edges: edges.size, faces: faces.length}
}

module.exports = { checkTopology }
