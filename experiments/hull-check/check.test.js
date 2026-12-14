'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { validatePoints } = require('./input')
const { checkTopology } = require('./topology')
const { checkHull } = require('./geometry')
const { tetrahedron } = require('./fixtures')

test('valid closed tetrahedron with interior points', () => {
  const {points,faces} = tetrahedron(1000)
  assert.deepEqual(checkHull(points,faces), {vertices:4,edges:6,faces:4,orientation:'outward'})
})
test('deterministic fixture', () => assert.deepEqual(tetrahedron(32,7),tetrahedron(32,7)))
test('bad coordinates and duplicates', () => {
  const {points} = tetrahedron()
  assert.throws(() => validatePoints([...points,[0,0,0]]), /duplicate/)
  assert.throws(() => validatePoints([...points,[1,2,NaN]]), /finite/)
})
test('missing and reversed faces', () => {
  const {faces} = tetrahedron()
  assert.throws(() => checkTopology(faces.slice(1),4))
  assert.throws(() => checkTopology([faces[0].slice().reverse(),...faces.slice(1)],4), /oriented/)
})
test('omitted exterior point is detected', () => {
  const {points,faces} = tetrahedron()
  assert.throws(() => checkHull([...points,[1,1,1]],faces), /supporting/)
})
test('scale invariance and coplanarity', () => {
  const {points,faces} = tetrahedron()
  assert.equal(checkHull(points.map(p=>p.map(x=>x*1e-50)),faces).vertices,4)
  assert.throws(() => checkHull(points.map((p,i)=>i===3?[1,1,0]:p),faces), /coplanar|degenerate/)
})
