import * as THREE from 'three'
const P2 = Math.PI / 2, clamp = (v: number) => Math.max(0, Math.min(1, v))
const mat = (c: number, e = 1.4) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: e, metalness: .6, roughness: .3, flatShading: true })
const ico = new THREE.IcosahedronGeometry(1, 0), cone = new THREE.ConeGeometry(1, 1, 6), box = new THREE.BoxGeometry(1, 1, 1)
const add = (p: any, geo: any, m: any, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; p.add(o); return o }
function dragon(g: any) {
  const a = mat(0x19d3ff, .9), b = mat(0xffd35a, 2)
  const s = Array.from({ length: 30 }, (_, i) => { const u = new THREE.Group(), r = .45 * (1 - i / 36); add(u, ico, a, 0, 0, 0, r, r, r * 1.5); add(u, cone, b, 0, r, 0, r * .3, r * 1.4, r * .3); g.add(u); return u })
  const h = s[0]
  for (const x of [-1, 1]) { add(h, cone, b, x * .3, .5, -.3, .1, 1.1, .1).rotation.set(-.8, 0, -x * .4); add(h, ico, b, x * .25, .15, .55, .1, .1, .1) }
  for (const y of [-.22, .12]) add(h, cone, a, 0, y, .85, .3, 1.1, .2).rotation.x = P2
  return (k: number, V: THREE.Vector3) => {
    const at = (t: number) => { const q = Math.min(t, .65), p = new THREE.Vector3(V.x + Math.cos(q * 16) * 2.6, q * 8 - 1.5, V.z + Math.sin(q * 16) * 2.6); return p.lerp(V, clamp((t - .65) / .15)) }
    s.forEach((u, i) => { const t = Math.max(0, k - i * .009); u.position.copy(at(t)); u.lookAt(at(t + .01)); u.visible = t < .8 })
  }
}
function phoenix(g: any) {
  const a = mat(0xff4a12, 1.6), b = mat(0xffd35a, 2), B = new THREE.Group(); g.add(B)
  add(B, ico, a, 0, 0, 0, .5, .5, 1.1); add(B, ico, b, 0, .4, 1.1, .3, .3, .35); add(B, cone, b, 0, .4, 1.55, .12, .5, .12).rotation.x = P2
  const W = [-1, 1].map(x => { const w = new THREE.Group(); B.add(w); for (let i = 0; i < 9; i++) add(w, cone, i % 2 ? a : b, x * (.5 + i * .35), 0, -.2 - i * .08, .18, 2.2 - i * .12, .04).rotation.set(-P2, 0, -x * i * .07); return w })
  for (let i = -3; i <= 3; i++) add(B, cone, a, i * .2, 0, -2, .12, 2.6, .04).rotation.set(-P2, 0, i * .12)
  return (k: number, V: THREE.Vector3) => {
    W.forEach((w, i) => w.rotation.z = (i ? 1 : -1) * Math.sin(k * 30) * .5)
    const up = clamp(k / .6), d = clamp((k - .6) / .2)
    B.scale.setScalar(.3 + up * 1.1); B.position.set(V.x, k > .8 ? .6 + (k - .8) * 35 : .6 + up * 5 * (1 - d), V.z - 4 * (1 - up)); B.rotation.x = d > 0 && d < 1 ? .9 : 0
  }
}
function fist(g: any) {
  const a = mat(0x8a6a4a, .25), b = mat(0xff7a1a, 2.5), F = new THREE.Group(); g.add(F)
  add(F, box, a, 0, 0, 0, 2, 1.4, 1.6); add(F, box, a, 1.2, -.3, .2, .5, 1, .6); add(F, box, b, 0, .75, 0, 1.9, .14, 1.5); add(F, box, a, 0, 1.9, 0, 1.3, 2.2, 1.1)
  for (let i = 0; i < 4; i++) { add(F, box, a, -.75 + i * .5, -.9, .35, .44, .7, .9); add(F, box, b, -.75 + i * .5, -.55, .82, .36, .09, .09) }
  return (k: number, V: THREE.Vector3) => { const d = clamp((k - .55) / .25); F.position.set(V.x, 9 - clamp(k / .4) * 3 - d * d * 4.6, V.z); F.rotation.y = (1 - clamp(k / .55)) * 6 }
}
function sword(g: any) {
  const a = mat(0xdce8ff, 1), b = mat(0xffc23a, 1.8), F = new THREE.Group(), C = new THREE.Group(); g.add(F, C)
  add(F, box, a, 0, 2.3, 0, .7, 3.2, .14); add(F, cone, a, 0, .35, 0, .35, .7, .07).rotation.z = Math.PI; add(F, box, b, 0, 2.3, 0, .12, 3, .2)
  add(F, box, b, 0, 4, 0, 2.4, .3, .4); add(F, box, b, 0, 4.7, 0, .25, 1.2, .25); add(F, ico, b, 0, 5.5, 0, .35, .35, .35)
  add(C, new THREE.TorusGeometry(1.7, .16, 8, 32), b).rotation.x = P2
  for (let i = 0; i < 8; i++) add(C, cone, b, Math.cos(i * P2 / 2) * 1.7, .55, Math.sin(i * P2 / 2) * 1.7, .22, 1, .22)
  return (k: number, V: THREE.Vector3) => { const d = clamp((k - .55) / .25); F.position.set(V.x, 5 - d * d * 5, V.z); F.scale.setScalar(.01 + clamp(k / .4) * 1.2); F.rotation.y = k * 8; C.position.set(V.x, 6.8, V.z); C.rotation.y = -k * 4; C.scale.setScalar(.01 + clamp(k * 3)) }
}
export async function epic(st: any, cx: any, V: THREE.Vector3, ty: string, a0: number, hit: (b?: boolean) => void) {
  const g = new THREE.Group(); st.scene.add(g)
  const run = ({ p: dragon, n: dragon, b: phoenix, q: phoenix, r: fist, k: sword } as any)[ty](g)
  run(0, V); cx.orbit(V, 12, 6, a0 - .7, a0 + .9, 3)
  await st.tw(2, (k: number) => run(k * .8, V))
  hit(true); cx.flash('#fff2c0', .75); st.shake = .6; cx.slow(.4, 600)
  const fire = mat(0xffb020, 2.5), ring = new THREE.TorusGeometry(1, .06, 8, 48)
  const R = [0, 1, 2].map(i => { const o = add(g, ring, fire, V.x, .15 + i * .5, V.z); o.rotation.x = P2; return o })
  const S = Array.from({ length: 48 }, (_, i) => ({ o: add(g, ico, fire), v: new THREE.Vector3(Math.cos(i * 2.4) * (1 + Math.random() * 4), 2 + Math.random() * 7, Math.sin(i * 2.4) * (1 + Math.random() * 4)) }))
  await st.tw(1.1, (k: number) => {
    run(.8 + k * .2, V)
    R.forEach((o, i) => o.scale.setScalar(.01 + clamp(k * 1.5 - i * .2) * 7 * (1 - k * k)))
    S.forEach(({ o, v }) => { o.position.copy(V).addScaledVector(v, k); o.position.y += .3 - 8 * k * k; o.scale.setScalar(.16 * (1 - k)); o.rotation.set(k * 9, k * 7, 0) })
  })
  st.scene.remove(g); g.traverse((o: any) => { o.geometry?.dispose(); o.material?.dispose() })
}
