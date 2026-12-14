'use strict'

function tetrahedron(interiorCount=0, seed=42) {
  if (!Number.isInteger(interiorCount) || interiorCount < 0 || interiorCount > 100000) throw new Error('invalid count')
  if (!Number.isInteger(seed)) throw new Error('invalid seed')
  let state = seed >>> 0
  const random = () => {
    state = (Math.imul(state,1664525)+1013904223) >>> 0
    return (state+1)/4294967297
  }
  const points = [[0,0,0],[1,0,0],[0,1,0],[0,0,1]]
  for (let i=0; i<interiorCount; i++) {
    const w = [random(),random(),random(),random()]
    const sum = w.reduce((a,b) => a+b,0)
    points.push(w.slice(1).map(x => x/sum))
  }
  return {points, faces: [[0,2,1],[0,1,3],[0,3,2],[1,2,3]]}
}

module.exports = { tetrahedron }
