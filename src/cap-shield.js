import * as T from 'three'

const PI = Math.PI, TAU = PI * 2
const V = T.Vector3
const clamp = T.MathUtils.clamp
const up = new V(0, 1, 0)

// Per-suit shield & crest palettes: [outerRing, midRing, innerRing, coreDisc, star, rimMetal, glowHex]
export const SHIELD_PALETTES = [
  [0xc81422, 0xe8eff7, 0xc81422, 0x0f3b8c, 0xf2f7ff, 0xbfc8d4, 0x54d5ff], // 0 First Avenger
  [0x15365e, 0xc9d6e4, 0x1e4a7d, 0x0e2340, 0xf0f6ff, 0x9aaec2, 0x45c2ff], // 1 Stealth Strike
  [0xb81120, 0xedf2f8, 0xb81120, 0x0e3375, 0xfff8e6, 0xd4dde8, 0x8be9ff], // 2 Endgame Worthy
  [0x191d26, 0x9b1824, 0x2a313e, 0x12161d, 0xcbd5e1, 0x7b8696, 0x44bfff], // 3 Nomad Tactical
  [0x121318, 0xf0f3f8, 0xc11722, 0x121318, 0xf5f7fa, 0xb5bcc7, 0xff5e72], // 4 U.S. Agent
  [0x184f3b, 0xe0a938, 0x123e2f, 0x0d2b22, 0xf7e4a8, 0xb68d3a, 0x41ffd2], // 5 Hydra Stomper
  [0x243b33, 0x80e489, 0x142620, 0x0a1714, 0xd9ffe0, 0x61877b, 0x67ff8d], // 6 Recon Viper
  [0xc93b14, 0xf5e7d5, 0x8a280e, 0x211510, 0xfff2cf, 0xbb8a67, 0xff9951], // 7 Red Guardian
  [0x5c3e32, 0xd9863c, 0x3b261f, 0x1c1411, 0xf5c893, 0xb3784a, 0xff590c], // 8 Iron Forge
  [0x6658c7, 0xd9f4ff, 0x4d41a8, 0x1d1638, 0xf7ffff, 0xa89ce0, 0x6dfcf6], // 9 Quantum Dawn
  [0x8f1126, 0xe8edf2, 0x1a1c22, 0x4f0a17, 0xfafcff, 0x8d99a8, 0xff3b52], // 10 Winter Strike
  [0x482296, 0xf0d6ff, 0x8a2bb3, 0x170c33, 0xffffff, 0xb09de0, 0xff4dea], // 11 Astral Pulse
  [0x809480, 0xe8b546, 0x394a42, 0x1c2623, 0xfff3c4, 0xb59148, 0xffcf4b], // 12 Liberty Ironclad
  [0x1d5ca3, 0xeaf6ff, 0x62a4db, 0x0f2f5c, 0xffffff, 0x99d0ff, 0x459bff], // 13 Arctic Watch
  [0x8a9c0e, 0xf4ff9c, 0x4a570f, 0x1c210e, 0xf9ffd1, 0xa6b359, 0xcaff28], // 14 Bio-Volt
  [0x1254b8, 0xf2f8ff, 0xc71a2b, 0x0b2a66, 0xffffff, 0x8ab8eb, 0x42cbff], // 15 Commander Rogers
  [0x14151b, 0xc49451, 0x262630, 0x0c0c10, 0xf5dc9d, 0x876a3b, 0xffc261], // 16 Shadow Sentinel
  [0xbd2618, 0xffd666, 0x7a1610, 0x2b0a08, 0xfff2c7, 0xc28a3e, 0xff6835], // 17 Solar Patriot
  [0x095c6b, 0xff8243, 0x083e4a, 0x06242b, 0xdcfaff, 0x5aaeb8, 0x37edff], // 18 Manta Diver
  [0x9e1b18, 0xf7edd2, 0x1c3a6e, 0x631110, 0xfff7e0, 0xc9a063, 0x72ffd3], // 19 Golden Age 1943
  [0x1d34bf, 0xf5f9ff, 0xc7183c, 0x0d154a, 0xffffff, 0x9fb2eb, 0xff63aa], // 20 Patriot Mk-IV
  [0x3a6144, 0xd9b259, 0x263f2c, 0x132117, 0xfff3cc, 0x9c864e, 0xffb232], // 21 Field Marshal
  [0x5f2cb8, 0xf0eaff, 0x916ce8, 0x23144a, 0xffffff, 0xbaa8eb, 0x5777ff], // 22 Wakanda Prism
  [0x0a5d87, 0xf2dfc2, 0xa85225, 0x092b40, 0xfff6e5, 0x5099ad, 0xffebb2], // 23 Coastal Guard
  [0x1e182e, 0xe81242, 0x33284a, 0x100b1a, 0xffd6df, 0x963250, 0xff1754], // 24 Crimson Eclipse
  [0xd9cbb8, 0x0e448a, 0xe69740, 0x203554, 0xffffff, 0xc4954f, 0x68edff], // 25 Seraph Wing
  [0x404d5c, 0xd96e26, 0x222933, 0x141a21, 0xffebd1, 0x8d99a6, 0xff9d55]  // 26 Vanguard Heavy
]

// Helper to append indexed vertices with position, normal, color
function meshBuilder() {
  const pos = [], norm = [], col = [], idx = []
  const tmpC = new T.Color(), a = new V(), b = new V(), c = new V(), ab = new V(), ac = new V(), n = new V()
  function tri(p0, p1, p2, hex, flat = true, customN = null) {
    tmpC.setHex(hex)
    const i = pos.length / 3
    a.set(p0[0], p0[1], p0[2]); b.set(p1[0], p1[1], p1[2]); c.set(p2[0], p2[1], p2[2])
    if (customN) {
      n.copy(customN).normalize()
    } else {
      ab.subVectors(b, a); ac.subVectors(c, a)
      n.crossVectors(ab, ac)
      if (n.lengthSq() < 1e-12) n.set(0, 1, 0)
      else n.normalize()
    }
    for (const p of [p0, p1, p2]) {
      pos.push(p[0], p[1], p[2])
      norm.push(n.x, n.y, n.z)
      col.push(tmpC.r, tmpC.g, tmpC.b)
    }
    idx.push(i, i + 1, i + 2)
  }
  function quad(p0, p1, p2, p3, hex) {
    tri(p0, p1, p2, hex)
    tri(p0, p2, p3, hex)
  }
  function build(name) {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geo.setAttribute('normal', new T.Float32BufferAttribute(norm, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(col, 3))
    geo.setIndex(idx)
    geo.computeBoundingSphere()
    geo.name = name
    return geo
  }
  return { tri, quad, build, pos, col, norm }
}

// Build a domed Captain America Vibranium Shield centered at origin, front painted dome faces +Y
export function buildShieldGeometry(radius = 0.41, palette = SHIELD_PALETTES[0]) {
  const [outerHex, midHex, innerHex, coreHex, starHex, rimHex] = palette
  const m = meshBuilder()
  const segs = 36
  const domeH = radius * 0.21
  const thick = radius * 0.048
  const rings = [0, 0.14, 0.28, 0.365, 0.56, 0.77, 0.965, 1.0]
  const colorForRing = f => f <= 0.365 ? coreHex : f <= 0.56 ? innerHex : f <= 0.77 ? midHex : f <= 0.965 ? outerHex : rimHex
  const domeY = f => domeH * (1 - f * f * 0.94)
  // Front dome faces +Y
  for (let r = 0; r < rings.length - 1; r++) {
    const f0 = rings[r], f1 = rings[r + 1]
    const bandHex = colorForRing(f1)
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * TAU, a1 = ((i + 1) / segs) * TAU
      const p0 = [Math.cos(a0) * radius * f0, domeY(f0), Math.sin(a0) * radius * f0]
      const p1 = [Math.cos(a1) * radius * f0, domeY(f0), Math.sin(a1) * radius * f0]
      const p2 = [Math.cos(a1) * radius * f1, domeY(f1), Math.sin(a1) * radius * f1]
      const p3 = [Math.cos(a0) * radius * f1, domeY(f1), Math.sin(a0) * radius * f1]
      // Compute smooth dome outward normal
      const midA = (a0 + a1) * 0.5, midF = (f0 + f1) * 0.5
      const ny = 1, nr = 1.88 * midF * (domeH / radius)
      const n = new V(Math.cos(midA) * nr, ny, Math.sin(midA) * nr).normalize()
      if (r === 0) {
        m.tri(p0, p2, p3, bandHex, false, n)
      } else {
        m.tri(p0, p1, p2, bandHex, false, n)
        m.tri(p0, p2, p3, bandHex, false, n)
      }
    }
  }
  // Outer bevel rim & concave dark steel rear
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * TAU, a1 = ((i + 1) / segs) * TAU
    const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1)
    const yF = domeY(1.0), yB = yF - thick
    m.quad(
      [c0 * radius, yF, s0 * radius],
      [c1 * radius, yF, s1 * radius],
      [c1 * radius * 0.99, yB, s1 * radius * 0.99],
      [c0 * radius * 0.99, yB, s0 * radius * 0.99],
      rimHex
    )
    // Back face concentric inner steel
    for (let r = rings.length - 1; r > 0; r--) {
      const f1 = rings[r], f0 = rings[r - 1]
      const backHex = r >= rings.length - 1 ? 0x6f7a87 : 0x1e252e
      const p0 = [c0 * radius * f0, domeY(f0) - thick, s0 * radius * f0]
      const p1 = [c1 * radius * f0, domeY(f0) - thick, s1 * radius * f0]
      const p2 = [c1 * radius * f1, domeY(f1) - thick, s1 * radius * f1]
      const p3 = [c0 * radius * f1, domeY(f1) - thick, s0 * radius * f1]
      if (r === 1) m.tri(p0, p3, p2, backHex)
      else { m.tri(p0, p3, p2, backHex); m.tri(p0, p2, p1, backHex) }
    }
  }
  // Raised 3D 5-point Star embossed on center cobalt disc (+Y)
  const sOut = radius * 0.345, sIn = sOut * 0.40
  const starCenterY = domeH + radius * 0.032
  for (let i = 0; i < 10; i++) {
    const a0 = -PI * 0.5 + (i / 10) * TAU
    const a1 = -PI * 0.5 + ((i + 1) / 10) * TAU
    const r0 = i % 2 === 0 ? sOut : sIn
    const r1 = (i + 1) % 2 === 0 ? sOut : sIn
    const p0 = [Math.cos(a0) * r0, domeY(r0 / radius) + 0.006, Math.sin(a0) * r0]
    const p1 = [Math.cos(a1) * r1, domeY(r1 / radius) + 0.006, Math.sin(a1) * r1]
    const apex = [0, starCenterY, 0]
    // Star wedge facing +Y (counter-clockwise looking from +Y -> apex, p1, p0)
    m.tri(apex, p1, p0, starHex)
    // Edge skirt down into cobalt dome
    const b0 = [p0[0], domeY(r0 / radius) - 0.004, p0[2]]
    const b1 = [p1[0], domeY(r1 / radius) - 0.004, p1[2]]
    m.quad(p0, p1, b1, b0, rimHex)
  }
  // Twin rear leather forearm straps & buckles (-Y inside dome)
  const strapColor = 0x5c361c
  for (const sz of [-radius * 0.25, radius * 0.21]) {
    const yBase = domeH * 0.65 - thick - 0.004
    const yDip = yBase - radius * 0.14
    const hw = radius * 0.068, span = radius * 0.33
    const pts = [[-span, yBase], [-span * 0.58, yDip], [span * 0.58, yDip], [span, yBase]]
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]
      m.quad([x0, y0, sz - hw], [x1, y1, sz - hw], [x1, y1, sz + hw], [x0, y0, sz + hw], strapColor)
      m.quad([x0, y0 - 0.014, sz + hw], [x1, y1 - 0.014, sz + hw], [x1, y1 - 0.014, sz - hw], [x0, y0 - 0.014, sz - hw], strapColor)
    }
    // Silver mounting rivets/brackets
    for (const sx of [-span, span]) {
      const bh = 0.018
      m.quad([sx - 0.024, yBase, sz - hw * 1.15], [sx + 0.024, yBase, sz - hw * 1.15], [sx + 0.024, yBase - bh, sz + hw * 1.15], [sx - 0.024, yBase - bh, sz + hw * 1.15], rimHex)
    }
  }
  return m.build('Vibranium Shield')
}

// Standalone 3D 5-point beveled star facing -Z (for chest emblem)
function buildChestStar(radius = 0.092, depth = 0.022, hex = 0xf2f7ff, trimHex = 0x8ea6c2) {
  const m = meshBuilder()
  const inner = radius * 0.40
  for (let i = 0; i < 10; i++) {
    const a0 = PI * 0.5 + (i / 10) * TAU
    const a1 = PI * 0.5 + ((i + 1) / 10) * TAU
    const r0 = i % 2 === 0 ? radius : inner
    const r1 = (i + 1) % 2 === 0 ? radius : inner
    const p0 = [Math.cos(a0) * r0, Math.sin(a0) * r0, -depth * 0.25]
    const p1 = [Math.cos(a1) * r1, Math.sin(a1) * r1, -depth * 0.25]
    const apex = [0, 0, -depth]
    const b0 = [p0[0], p0[1], depth * 0.35]
    const b1 = [p1[0], p1[1], depth * 0.35]
    m.tri(apex, p0, p1, hex)
    m.quad(p0, b0, b1, p1, trimHex)
  }
  return m.build('Chest Star')
}

// Swept winged helmet crests on left/right sides of head
function buildHelmetWings(hex = 0xf0f6ff) {
  const m = meshBuilder()
  for (const s of [-1, 1]) {
    const x = s * 0.114
    const root = [x, 0.145, -0.028]
    const feathers = [
      [[x + s * 0.018, 0.228, 0.068], [x + s * 0.008, 0.200, 0.048]],
      [[x + s * 0.021, 0.194, 0.078], [x + s * 0.008, 0.168, 0.052]],
      [[x + s * 0.016, 0.160, 0.062], [x + s * 0.006, 0.140, 0.036]]
    ]
    for (const [tip, low] of feathers) {
      const f0 = [root[0], root[1], root[2]]
      const f1 = [tip[0], tip[1], tip[2]]
      const f2 = [low[0], low[1], low[2]]
      const in0 = [f0[0] - s * 0.009, f0[1], f0[2]]
      const in1 = [f1[0] - s * 0.009, f1[1], f1[2]]
      const in2 = [f2[0] - s * 0.009, f2[1], f2[2]]
      if (s > 0) { m.tri(f0, f2, f1, hex); m.tri(in0, in1, in2, 0xbec9d6) }
      else { m.tri(f0, f1, f2, hex); m.tri(in0, in2, in1, 0xbec9d6) }
      m.quad(f0, f1, in1, in0, 0xd8e2ed)
      m.quad(f1, f2, in2, in1, 0xc3cfde)
    }
  }
  // Raised forehead 'A' crest at brow facing -Z
  const z = -0.118, yB = 0.188, yT = 0.244, hw = 0.032, bar = 0.009
  const addBar = (x0, y0, x1, y1, zOff = 0) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1
    const nx = -dy / l * bar * 0.5, ny = dx / l * bar * 0.5
    const zF = z - 0.012 + zOff, zB = z + 0.012
    const p0 = [x0 + nx, y0 + ny, zF], p1 = [x1 + nx, y1 + ny, zF], p2 = [x1 - nx, y1 - ny, zF], p3 = [x0 - nx, y0 - ny, zF]
    const q0 = [p0[0], p0[1], zB], q1 = [p1[0], p1[1], zB], q2 = [p2[0], p2[1], zB], q3 = [p3[0], p3[1], zB]
    m.quad(p0, p3, p2, p1, hex)
    m.quad(p0, p1, q1, q0, 0xc8d4e0)
    m.quad(p2, p3, q3, q2, 0xc8d4e0)
  }
  addBar(-hw, yB, -0.003, yT, 0.006)
  addBar(hw, yB, 0.003, yT, 0.006)
  addBar(-hw * 0.58, yB + 0.019, hw * 0.58, yB + 0.019, 0.002)
  return m.build('Helmet Wings and Crest')
}

// Brown leather chest harness, utility belt, pouches & silver buckle
function buildTacticalGear() {
  const m = meshBuilder()
  const leather = 0x5c361c, leatherDark = 0x3b2110, steel = 0xc5ced8
  // Utility belt boxes around waist (local to hip)
  function box(cx, cy, cz, w, h, d, hex) {
    const x0 = cx - w * 0.5, x1 = cx + w * 0.5, y0 = cy - h * 0.5, y1 = cy + h * 0.5, z0 = cz - d * 0.5, z1 = cz + d * 0.5
    m.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], hex)
    m.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], hex)
    m.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], hex)
    m.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], hex)
    m.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], hex)
    m.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], hex)
  }
  const beltY = 0.035, nSeg = 16, rx = 0.195, rz = 0.168
  for (let i = 0; i < nSeg; i++) {
    const a0 = (i / nSeg) * TAU, a1 = ((i + 1) / nSeg) * TAU
    const mid = (a0 + a1) * 0.5
    const x = Math.sin(mid) * rx, z = Math.cos(mid) * rz
    const w = 0.088
    box(x, beltY, z, Math.abs(Math.cos(mid)) * w + 0.025, 0.048, Math.abs(Math.sin(mid)) * w + 0.025, leatherDark)
  }
  // 8 pouches around sides/back/front-flanks
  for (const ang of [-2.45, -1.9, -1.35, -0.78, 0.78, 1.35, 1.9, 2.45]) {
    const px = Math.sin(ang) * (rx + 0.022), pz = Math.cos(ang) * (rz + 0.022)
    box(px, beltY + 0.002, pz, 0.056, 0.072, 0.048, leather)
    box(px, beltY + 0.024, pz, 0.060, 0.018, 0.052, leatherDark)
  }
  // Silver center buckle (-Z front)
  box(0, beltY, -(rz + 0.018), 0.078, 0.056, 0.024, steel)
  return m.build('Tactical Belt')
}

function buildChestHarness() {
  const m = meshBuilder()
  const leather = 0x5c361c, brass = 0xc9a04e
  function strap(p0, p1, w, t, hex) {
    const d = new V(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2])
    const l = d.length() || 1
    d.divideScalar(l)
    const side = new V().crossVectors(d, new V(0, 0, 1))
    if (side.lengthSq() < 0.01) side.set(1, 0, 0)
    side.normalize().multiplyScalar(w * 0.5)
    const out = new V().crossVectors(side, d).normalize().multiplyScalar(t * 0.5)
    const v = (p, s, o) => [p[0] + side.x * s + out.x * o, p[1] + side.y * s + out.y * o, p[2] + side.z * s + out.z * o]
    m.quad(v(p0, -1, 1), v(p0, 1, 1), v(p1, 1, 1), v(p1, -1, 1), hex)
    m.quad(v(p1, -1, -1), v(p1, 1, -1), v(p0, 1, -1), v(p0, -1, -1), hex)
    m.quad(v(p0, 1, 1), v(p0, 1, -1), v(p1, 1, -1), v(p1, 1, 1), hex)
    m.quad(v(p0, -1, -1), v(p0, -1, 1), v(p1, -1, 1), v(p1, -1, -1), hex)
  }
  // Twin vertical front shoulder straps + back X-cross harness on spine
  for (const s of [-1, 1]) {
    strap([s * 0.145, 0.525, -0.145], [s * 0.140, 0.24, -0.215], 0.036, 0.016, leather)
    strap([s * 0.140, 0.24, -0.215], [s * 0.145, 0.04, -0.170], 0.036, 0.016, leather)
    strap([s * 0.145, 0.525, -0.145], [s * 0.145, 0.545, 0.145], 0.036, 0.016, leather)
    // Clip buckles framing chest
    strap([s * 0.142, 0.30, -0.218], [s * 0.142, 0.26, -0.220], 0.044, 0.022, brass)
    // Back straps (angled to frame the shield clip)
    strap([s * 0.145, 0.53, 0.155], [0, 0.24, 0.232], 0.034, 0.015, leather)
  }
  return m.build('Chest Harness')
}

// Enchanted Mjolnir Hammer (shown in Cap's right hand during Worthy Lightning Call)
function buildMjolnir() {
  const m = meshBuilder()
  const uru = 0x9aa6b5, edge = 0xdbe6f2, grip = 0x5c361c, cap = 0xb8c4d1
  function box(cx, cy, cz, w, h, d, hex) {
    const x0 = cx - w * 0.5, x1 = cx + w * 0.5, y0 = cy - h * 0.5, y1 = cy + h * 0.5, z0 = cz - d * 0.5, z1 = cz + d * 0.5
    m.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], hex)
    m.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], hex)
    m.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], hex)
    m.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], hex)
    m.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], hex)
    m.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], hex)
  }
  // Leather-wrapped handle extending forward along -Z
  box(0, 0, -0.05, 0.036, 0.036, 0.36, grip)
  box(0, 0, 0.145, 0.048, 0.048, 0.042, cap)
  // Uru hammerhead with bevel bands
  box(0, 0, -0.31, 0.135, 0.255, 0.135, uru)
  box(0, 0, -0.31, 0.145, 0.215, 0.145, edge)
  box(0, 0, -0.31, 0.140, 0.240, 0.125, uru)
  return m.build('Mjolnir')
}

// Dedicated Web Audio Vibranium / Mjolnir FX synthesizer (syncs with game Audio mute + Effects volume)
function createCapSynth() {
  let ctx = null
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext
      if (AC) try { ctx = new AC({ latencyHint: 'interactive' }) } catch {}
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {})
    return ctx
  }
  function vol(sound) {
    if (!sound || sound.muted) return 0
    const mix = sound.getMix?.()
    return (mix?.master ?? 1) * (mix?.effects ?? 1)
  }
  function tone(c, f0, f1, dur, type, amp, delay = 0) {
    const t = c.currentTime + delay
    const o = c.createOscillator(), g = c.createGain()
    o.type = type
    o.frequency.setValueAtTime(f0, t)
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(amp, t + 0.006)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g); g.connect(c.destination)
    o.start(t); o.stop(t + dur + 0.02)
  }
  function noiseBurst(c, dur, f0, f1, q, amp) {
    const len = Math.floor(c.sampleRate * dur)
    const buf = c.createBuffer(1, len, c.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.35)
    const src = c.createBufferSource(), flt = c.createBiquadFilter(), g = c.createGain()
    src.buffer = buf; flt.type = 'bandpass'; flt.Q.value = q
    flt.frequency.setValueAtTime(f0, c.currentTime)
    flt.frequency.exponentialRampToValueAtTime(Math.max(40, f1), c.currentTime + dur)
    g.gain.value = amp
    src.connect(flt); flt.connect(g); g.connect(c.destination)
    src.start()
  }
  return {
    init: ensure,
    throw(sound) {
      const v = vol(sound); if (v <= 0.001) return
      const c = ensure(); if (!c) return
      noiseBurst(c, 0.22, 420, 1850, 1.4, 0.22 * v)
      tone(c, 460, 190, 0.16, 'triangle', 0.11 * v)
    },
    clang(sound, bounce = 0) {
      const v = vol(sound); if (v <= 0.001) return
      const c = ensure(); if (!c) return
      const p = 1 + Math.min(5, bounce) * 0.085
      // Iconic resonant vibranium metallic bell + low kinetic punch
      tone(c, 118 * p, 48, 0.12, 'triangle', 0.24 * v)
      tone(c, 920 * p, 895 * p, 0.34, 'sine', 0.15 * v)
      tone(c, 1460 * p, 1420 * p, 0.29, 'triangle', 0.095 * v)
      tone(c, 2390 * p, 2240 * p, 0.22, 'sine', 0.06 * v)
      noiseBurst(c, 0.06, 2600 * p, 900, 1.2, 0.12 * v)
    },
    catch(sound) {
      const v = vol(sound); if (v <= 0.001) return
      const c = ensure(); if (!c) return
      tone(c, 165, 58, 0.09, 'sine', 0.18 * v)
      tone(c, 740, 720, 0.14, 'sine', 0.08 * v)
    },
    deflect(sound) {
      const v = vol(sound); if (v <= 0.001) return
      const c = ensure(); if (!c) return
      tone(c, 1580, 1180, 0.25, 'sine', 0.16 * v)
      tone(c, 2720, 2100, 0.18, 'triangle', 0.08 * v)
    },
    thunder(sound) {
      const v = vol(sound); if (v <= 0.001) return
      const c = ensure(); if (!c) return
      noiseBurst(c, 0.95, 1900, 110, 0.45, 0.38 * v)
      tone(c, 95, 28, 0.55, 'sawtooth', 0.16 * v)
      tone(c, 2100, 420, 0.11, 'sawtooth', 0.08 * v)
    },
    barrage(sound) {
      const v = vol(sound); if (v <= 0.001) return
      const c = ensure(); if (!c) return
      for (let i = 0; i < 3; i++) {
        tone(c, 760 + i * 210, 1120 + i * 180, 0.11, 'triangle', 0.09 * v, i * 0.065)
      }
      noiseBurst(c, 0.25, 900, 2400, 1.3, 0.16 * v)
    }
  }
}

// Attach Captain America visual identity directly to the hero rig
export function attachCapDetails(hero) {
  const shieldMat = new T.MeshStandardMaterial({
    vertexColors: true,
    metalness: 0.84,
    roughness: 0.19,
    side: T.DoubleSide
  })
  shieldMat.name = 'CapVibraniumShield'

  const crestMat = new T.MeshStandardMaterial({
    vertexColors: true,
    metalness: 0.52,
    roughness: 0.28,
    side: T.DoubleSide
  })
  crestMat.name = 'CapCrest'

  const gearMat = new T.MeshStandardMaterial({
    vertexColors: true,
    metalness: 0.12,
    roughness: 0.72,
    side: T.DoubleSide
  })
  gearMat.name = 'CapTacticalGear'

  const uruMat = new T.MeshStandardMaterial({
    vertexColors: true,
    metalness: 0.86,
    roughness: 0.22,
    side: T.DoubleSide
  })
  uruMat.name = 'CapMjolnir'

  // 1. Equipped Vibranium Shield on left forearm (limbs[0].elbow, s = -1)
  let currentSuit = 0
  const armShieldGeo = buildShieldGeometry(0.41, SHIELD_PALETTES[0])
  const armShield = new T.Mesh(armShieldGeo, shieldMat)
  armShield.name = 'Equipped Vibranium Shield'
  armShield.castShadow = true
  // Default forearm carry pose: dome (+Y) points outward (-X)
  armShield.position.set(-0.118, -0.148, -0.015)
  armShield.rotation.set(0, 0, PI * 0.5)
  hero.limbs[0].elbow.add(armShield)

  // 2. Raised 3D Chest Star on spine (-Z front sternum, covering reactor slot)
  const chestStar = new T.Mesh(buildChestStar(0.098, 0.025, 0xf2f7ff, 0x9aaec4), crestMat)
  chestStar.name = 'Chest Star Emblem'
  chestStar.position.set(0, 0.369, -0.214)
  chestStar.rotation.x = 0.08
  hero.spine.add(chestStar)

  // 3. Helmet Wings & Forehead 'A' Crest on head
  const wings = new T.Mesh(buildHelmetWings(0xf0f6ff), crestMat)
  wings.name = 'Helmet Wings'
  hero.head.add(wings)

  // 4. Tactical Utility Belt & Pouches on hip + Brown Chest Harness on spine
  const belt = new T.Mesh(buildTacticalGear(), gearMat)
  belt.name = 'Utility Belt'
  hero.hip.add(belt)

  const harness = new T.Mesh(buildChestHarness(), gearMat)
  harness.name = 'Chest Harness'
  hero.spine.add(harness)

  // 5. Mjolnir in Right Hand (limbs[1].palm, s = +1) — hidden during showcase/normal play, visible on Worthy Call!
  const mjolnir = new T.Mesh(buildMjolnir(), uruMat)
  mjolnir.name = 'Enchanted Mjolnir'
  mjolnir.visible = false
  mjolnir.castShadow = true
  mjolnir.position.set(0.01, -0.02, -0.02)
  mjolnir.rotation.set(-0.2, 0, 0)
  hero.limbs[1].palm.add(mjolnir)

  // 6. Guard Energy Deflection Arc (transparent additive Fresnel disc in front of shield during RMB/K block)
  const guardArc = new T.Mesh(
    new T.CylinderGeometry(0.66, 0.66, 0.04, 32, 1, false),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      toneMapped: false,
      side: T.DoubleSide,
      uniforms: { time: { value: 0 }, power: { value: 0 }, tint: { value: new T.Color(0x54d5ff) } },
      vertexShader: `varying vec2 vUv; varying vec3 vPos;
        void main(){ vUv=uv; vPos=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec2 vUv; varying vec3 vPos;
        uniform float time, power; uniform vec3 tint;
        void main(){
          float r = length(vPos.xz) / 0.66;
          float rim = smoothstep(0.62, 0.96, r) * (1.0 - smoothstep(0.96, 1.0, r));
          float ring1 = exp(-120.0 * pow(r - 0.54, 2.0));
          float ring2 = exp(-90.0 * pow(r - 0.78, 2.0));
          float pulse = 0.7 + 0.3 * sin(time * 18.0 + r * 14.0);
          vec3 col = mix(tint, vec3(1.0), rim * 0.55 + ring1 * 0.35);
          float alpha = power * (rim * 0.95 + (ring1 + ring2) * 0.42 + 0.14 * (1.0 - r)) * pulse;
          gl_FragColor = vec4(col, alpha);
        }`
    })
  )
  guardArc.name = 'Vibranium Deflect Arc'
  guardArc.visible = false
  guardArc.position.set(0, 0.11, 0)
  armShield.add(guardArc)

  // Apply suit palette to shield & crest
  function setSuit(i) {
    currentSuit = SHIELD_PALETTES[i] ? i : 0
    const pal = SHIELD_PALETTES[currentSuit]
    const nextGeo = buildShieldGeometry(0.41, pal)
    armShield.geometry.dispose()
    armShield.geometry = nextGeo
    guardArc.material.uniforms.tint.value.setHex(pal[6])
  }

  // Smooth shield carry vs block orientation
  let blockBlend = 0
  function pose(dt, blocking, shieldOut, worthyActive, time) {
    armShield.visible = !shieldOut
    mjolnir.visible = !!worthyActive
    const target = blocking && !shieldOut ? 1 : 0
    blockBlend += (target - blockBlend) * (1 - Math.exp(-Math.min(0.1, dt || 0.016) * 20))
    // Carry on left outer forearm -> rotate flat across front chest when guarding
    armShield.position.set(
      T.MathUtils.lerp(-0.118, 0.14, blockBlend),
      T.MathUtils.lerp(-0.148, -0.18, blockBlend),
      T.MathUtils.lerp(-0.015, -0.22, blockBlend)
    )
    armShield.rotation.set(
      T.MathUtils.lerp(0, -PI * 0.5, blockBlend),
      T.MathUtils.lerp(0, -0.15, blockBlend),
      T.MathUtils.lerp(PI * 0.5, 0, blockBlend)
    )
    guardArc.visible = !shieldOut && blockBlend > 0.08
    if (guardArc.visible) {
      guardArc.material.uniforms.time.value = time
      guardArc.material.uniforms.power.value = blockBlend
    }
  }

  return { armShield, mjolnir, guardArc, shieldMat, setSuit, pose, get palette() { return SHIELD_PALETTES[currentSuit] } }
}

// ============================================================================
// CAPTAIN AMERICA ACTIVE POWERS ENGINE:
//  - LMB: Multi-Ricochet 3D Vibranium Shield Throw & Recall
//  - 2:   Triple Phantom Ricochet Disc Barrage
//  - 1:   Worthy Call (Mjolnir Sky-Lightning Strike + Chain Arcs)
// ============================================================================
export function createCapPowers({
  scene, hero, details, pos, vel, camera, heading, eye,
  trace, aimTrace, breakAt, debris, fx, sound, actions, invasion, notify, kick
}) {
  const synth = createCapSynth()
  const group = new T.Group()
  group.name = 'CapPowers'
  scene.add(group)

  const addMat = (hex, opacity = 1) => new T.MeshBasicMaterial({
    color: hex, transparent: true, opacity, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, side: T.DoubleSide
  })

  // Flying main Vibranium Shield
  const flyShield = new T.Mesh(buildShieldGeometry(0.46, SHIELD_PALETTES[0]), details.shieldMat)
  flyShield.name = 'Flying Vibranium Shield'
  flyShield.visible = false
  flyShield.castShadow = true
  group.add(flyShield)

  // Glowing curved ribbon trail behind the main shield
  const TRAIL_PTS = 18
  function makeTrail(color = 0x54d5ff) {
    const geo = new T.BufferGeometry()
    const verts = new Float32Array(TRAIL_PTS * 2 * 3)
    const idx = []
    for (let i = 0; i < TRAIL_PTS - 1; i++) {
      const k = i * 2
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2)
    }
    geo.setIndex(idx)
    geo.setAttribute('position', new T.BufferAttribute(verts, 3).setUsage(T.DynamicDrawUsage))
    const mat = addMat(color, 0.72)
    const mesh = new T.Mesh(geo, mat)
    mesh.frustumCulled = false
    mesh.visible = false
    group.add(mesh)
    return { mesh, verts, pts: Array.from({ length: TRAIL_PTS }, () => new V()), count: 0 }
  }
  const mainTrail = makeTrail(0x54d5ff)
  const redTrail = makeTrail(0xff384d)

  // Triple Phantom Ricochet Discs (Power 2)
  const discs = Array.from({ length: 3 }, (_, i) => {
    const mesh = new T.Mesh(buildShieldGeometry(0.32, SHIELD_PALETTES[0]), details.shieldMat)
    const aura = new T.Mesh(new T.TorusGeometry(0.36, 0.045, 6, 28), addMat(i === 1 ? 0xff4255 : 0x59dcff, 0.85))
    aura.rotation.x = PI * 0.5
    mesh.add(aura)
    mesh.visible = false
    group.add(mesh)
    return {
      mesh, aura, trail: makeTrail(i === 1 ? 0xff4255 : 0x59dcff),
      active: false, pos: new V(), vel: new V(), bounces: 0, age: 0, hitIds: new Set(), hitPoints: [], lastHitPos: new V()
    }
  })

  // Mjolnir Sky-Lightning Bolts (Power 1)
  const BOLT_COUNT = 6
  const bolts = Array.from({ length: BOLT_COUNT }, (_, i) => {
    const geo = new T.BufferGeometry()
    const segs = 14
    const verts = new Float32Array((segs + 1) * 2 * 3)
    const idx = []
    for (let j = 0; j < segs; j++) {
      const k = j * 2
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2)
    }
    geo.setIndex(idx)
    geo.setAttribute('position', new T.BufferAttribute(verts, 3).setUsage(T.DynamicDrawUsage))
    const mat = addMat(i === 0 ? 0xeafbff : 0x62dcff, 0.95)
    const mesh = new T.Mesh(geo, mat)
    mesh.frustumCulled = false
    mesh.visible = false
    group.add(mesh)
    return { mesh, verts, segs, life: 0, maxLife: 0.42 }
  })
  const boltLight = new T.PointLight(0x88e8ff, 0, 52)
  group.add(boltLight)

  // State
  const shield = {
    state: 'equipped', // 'equipped' | 'flying' | 'returning'
    pos: new V(),
    vel: new V(),
    spin: 0,
    bounces: 0,
    maxBounces: 5,
    age: 0,
    hitIds: new Set(),
    hitPoints: [],
    lastWorld: new V()
  }
  let currentSuitIdx = 0
  let worthyTimer = 0
  let barrageCD = 0
  let boltCD = 0
  let throwCD = 0

  function setSuit(i) {
    currentSuitIdx = SHIELD_PALETTES[i] ? i : 0
    const pal = SHIELD_PALETTES[currentSuitIdx]
    const g = buildShieldGeometry(0.46, pal)
    flyShield.geometry.dispose(); flyShield.geometry = g
    mainTrail.mesh.material.color.setHex(pal[6])
    for (const d of discs) {
      const dg = buildShieldGeometry(0.32, pal)
      d.mesh.geometry.dispose(); d.mesh.geometry = dg
    }
  }

  function findNextTarget(origin, hitSet, hitPoints, maxRange = 46) {
    let best = null, bestD = maxRange
    // Check living street-patrol enemies via incidents.stats()
    const stats = actions.incidents?.active ? actions.incidents.stats?.() : null
    if (stats?.enemies?.length) {
      for (const e of stats.enemies) {
        if (!e || e.hp <= 0 || !e.pos) continue
        const ep = new V(e.pos[0], e.pos[1] + 1.0, e.pos[2])
        const already = hitPoints.some(hp => hp.distanceToSquared(ep) < 7.5)
        if (already) continue
        const d = origin.distanceTo(ep)
        if (d > 1.2 && d < bestD) {
          bestD = d
          best = { point: ep, id: 'e-' + Math.round(e.pos[0]) + '-' + Math.round(e.pos[2]) }
        }
      }
    }
    // Also check Invasion relays & rift core
    if (!best && invasion?.active && invasion.target) {
      const t = invasion.target(origin, heading, maxRange, 0.2)
      if (t && !hitPoints.some(hp => hp.distanceToSquared(t) < 16)) {
        return { point: t.clone(), external: true, id: 'inv-' + Math.round(t.x + t.z) }
      }
    }
    return best
  }

  function buildBoltGeometry(bolt, start, end, width, jitter = 1.6) {
    const right = new V(1, 0, 0).applyQuaternion(camera.quaternion)
    const dir = new V().subVectors(end, start)
    const len = dir.length()
    const perp = new V().crossVectors(dir, right)
    if (perp.lengthSq() < 0.001) perp.set(0, 0, 1)
    perp.normalize()
    for (let j = 0; j <= bolt.segs; j++) {
      const f = j / bolt.segs
      const p = new V().lerpVectors(start, end, f)
      if (j > 0 && j < bolt.segs) {
        const jAmt = jitter * (1 - Math.abs(f - 0.5) * 1.4)
        p.addScaledVector(right, (Math.random() - 0.5) * jAmt * 2.2)
        p.addScaledVector(perp, (Math.random() - 0.5) * jAmt * 1.6)
      }
      const w = width * (0.65 + 0.5 * Math.sin(f * PI))
      p.clone().addScaledVector(right, w).toArray(bolt.verts, j * 6)
      p.clone().addScaledVector(right, -w).toArray(bolt.verts, j * 6 + 3)
    }
    bolt.mesh.geometry.attributes.position.needsUpdate = true
    bolt.mesh.visible = true
  }

  function spawnTrailRibbon(trail, headPos, width, show) {
    if (!show) { trail.count = 0; trail.mesh.visible = false; return }
    trail.pts.unshift(trail.pts.pop().copy(headPos))
    trail.count = Math.min(TRAIL_PTS, trail.count + 1)
    if (trail.count < 2) { trail.mesh.visible = false; return }
    const right = new V(1, 0, 0).applyQuaternion(camera.quaternion)
    for (let j = 0; j < TRAIL_PTS; j++) {
      const p = trail.pts[Math.min(j, trail.count - 1)]
      const w = width * (1 - j / TRAIL_PTS)
      p.clone().addScaledVector(right, w).toArray(trail.verts, j * 6)
      p.clone().addScaledVector(right, -w).toArray(trail.verts, j * 6 + 3)
    }
    trail.mesh.geometry.attributes.position.needsUpdate = true
    trail.mesh.visible = true
  }

  // ---- POWER LMB: Vibranium Shield Throw / Recall ----
  function throwShield(kit) {
    synth.init()
    if (shield.state === 'flying' && shield.age > 0.18) {
      shield.state = 'returning'
      notify('Shield recall', 0.55)
      return true
    }
    if (shield.state !== 'equipped' || throwCD > 0) return false
    const dmgScale = kit?.damage ?? 1
    const handPos = hero.limbs[0].palm.getWorldPosition(new V())
    const axis = camera.getWorldDirection(new V())
    const sight = actions.sight(camera.position, axis, invasion?.active ? 1500 : 320)
    const goal = sight?.point ?? camera.position.clone().addScaledVector(axis, 260)
    const dir = goal.clone().sub(handPos).normalize()

    shield.state = 'flying'
    shield.pos.copy(handPos)
    shield.vel.copy(dir).multiplyScalar(76)
    shield.spin = 0
    shield.bounces = 0
    shield.age = 0
    shield.hitIds.clear()
    shield.hitPoints.length = 0
    shield.lastWorld.copy(handPos)
    shield.dmgMult = dmgScale
    flyShield.visible = true
    synth.throw(sound)
    fx.flash(handPos, details.palette[6], 0.95, 0.08)
    kick?.(0.025, 0.04)
    return true
  }

  // ---- POWER 1: Worthy Call (Mjolnir Sky-Lightning Strike + Chain Arcs) ----
  function triggerWorthyStrike(kit) {
    if (boltCD > 0) return false
    synth.init()
    boltCD = 4.2
    worthyTimer = 1.65
    const dmg = 118 * (kit?.damage ?? 1)
    const axis = camera.getWorldDirection(new V())
    const hit = aimTrace(camera.position, axis, 390, 0.14, true)
    const impact = hit?.point ?? camera.position.clone().addScaledVector(axis, 85)
    const skyOrigin = impact.clone().add(new V((Math.random() - 0.5) * 14, 175, (Math.random() - 0.5) * 14))
    const handR = hero.limbs[1].palm.getWorldPosition(new V())

    // Main sky bolt + hammer summon arc + 4 split ground forks
    buildBoltGeometry(bolts[0], skyOrigin, impact, 0.85, 4.8)
    bolts[0].life = bolts[0].maxLife = 0.52
    buildBoltGeometry(bolts[1], skyOrigin.clone().add(new V(8, -12, -6)), handR, 0.28, 2.4)
    bolts[1].life = bolts[1].maxLife = 0.45
    for (let i = 2; i < BOLT_COUNT; i++) {
      const fork = impact.clone().add(new V((Math.random() - 0.5) * 26, Math.random() * 5, (Math.random() - 0.5) * 26))
      buildBoltGeometry(bolts[i], impact.clone().addScaledVector(up, 2 + Math.random() * 6), fork, 0.24, 1.9)
      bolts[i].life = bolts[i].maxLife = 0.34
    }
    boltLight.position.copy(impact).addScaledVector(up, 6)
    boltLight.intensity = 65

    // Explosive damage & chain lightning
    if (breakAt(impact, 16 * (kit?.damage ?? 1), new V(0, -1, 0), false, '', hit)) {
      debris.hit(impact, hit?.normal ?? up, 1.8, true)
    }
    if (actions.incidents?.active) actions.incidents.area(impact, 22, dmg, new V(0, -1, 0), 'chest')
    fx.wave(impact, 18)
    fx.hit(impact, hit?.normal ?? up, 2.2)
    fx.flash(impact, 0xb8f3ff, 5.2, 0.24)
    fx.flash(handR, 0x99ebff, 2.0, 0.16)
    synth.thunder(sound)
    kick?.(0.28, 0.85)
    notify('Worthy Lightning Strike', 1.15)
    return true
  }

  // ---- POWER 2: Ricochet Barrage (3× Phantom Vibranium Discs) ----
  function triggerBarrage(kit) {
    if (barrageCD > 0) return false
    synth.init()
    barrageCD = 4.6
    const handPos = hero.limbs[0].palm.getWorldPosition(new V())
    const axis = camera.getWorldDirection(new V())
    const right = new V(1, 0, 0).applyQuaternion(camera.quaternion)
    const sight = actions.sight(camera.position, axis, 300)
    const baseGoal = sight?.point ?? camera.position.clone().addScaledVector(axis, 200)
    const baseDir = baseGoal.clone().sub(handPos).normalize()

    discs.forEach((d, idx) => {
      const spread = (idx - 1) * 0.17
      const dir = baseDir.clone().addScaledVector(right, spread).normalize()
      d.active = true
      d.pos.copy(handPos).addScaledVector(right, (idx - 1) * 0.45)
      d.vel.copy(dir).multiplyScalar(68)
      d.bounces = 0
      d.age = 0
      d.hitIds.clear()
      d.hitPoints.length = 0
      d.lastHitPos.copy(d.pos)
      d.dmgMult = kit?.damage ?? 1
      d.mesh.visible = true
      d.trail.count = 0
    })
    synth.barrage(sound)
    fx.flash(handPos, 0xff4757, 1.4, 0.1)
    notify('Ricochet Barrage   /   3 discs', 0.95)
    return true
  }

  function ricochetFrom(posNow, velVec, normal, hitIds, hitPoints, speed, maxRange = 46) {
    const next = findNextTarget(posNow, hitIds, hitPoints, maxRange)
    if (next) {
      velVec.copy(next.point).sub(posNow).normalize().multiplyScalar(speed)
      return true
    }
    if (normal) {
      const dir = velVec.clone().normalize()
      dir.reflect(normal).normalize()
      // Slight upward bias on low wall bounces so it stays dynamic
      dir.y = clamp(dir.y + 0.08, -0.5, 0.65)
      velVec.copy(dir.normalize().multiplyScalar(speed))
      return true
    }
    return false
  }

  function update(dt, time, kit, blocking) {
    throwCD = Math.max(0, throwCD - dt)
    barrageCD = Math.max(0, barrageCD - dt)
    boltCD = Math.max(0, boltCD - dt)
    worthyTimer = Math.max(0, worthyTimer - dt)
    boltLight.intensity *= Math.exp(-dt * 12)

    // Update lightning bolts
    for (const b of bolts) {
      if (b.life <= 0) { b.mesh.visible = false; continue }
      b.life -= dt
      b.mesh.material.opacity = clamp(b.life / b.maxLife, 0, 1) * 0.95
    }

    // Update main flying Vibranium Shield
    if (shield.state !== 'equipped') {
      shield.age += dt
      shield.spin += dt * 36
      const speed = 76
      if (shield.state === 'flying') {
        const step = shield.vel.clone().multiplyScalar(dt)
        const dist = step.length()
        const dir = step.clone().normalize()
        const h = aimTrace(shield.pos, dir, dist + 0.65, 0.42, true)
        if (h) {
          const hitKey = h.enemy ?? (h.building ? `b${h.id}_${Math.round(h.point.x / 6)}` : `p_${Math.round(h.point.x / 4)}_${Math.round(h.point.z / 4)}`)
          shield.pos.copy(h.point).addScaledVector(h.normal ?? dir.clone().negate(), 0.55)
          if (!shield.hitIds.has(hitKey)) {
            shield.hitIds.add(hitKey)
            shield.hitPoints.push(h.point.clone())
            shield.bounces++
            const bonus = 1 + (shield.bounces - 1) * 0.16
            const dmg = 52 * shield.dmgMult * bonus
            synth.clang(sound, shield.bounces)
            fx.flash(h.point, details.palette[6], 1.7 + shield.bounces * 0.2, 0.11)
            fx.wave(h.point, 4.2)
            kick?.(0.055, 0.09)
            if (h.enemy) {
              actions.incidents.damage(h.enemy, dmg, dir, 'pulse', h.point)
            } else {
              if (breakAt(h.point, 6.2 * shield.dmgMult * bonus, dir, false, '', h)) {
                debris.hit(h.point, h.normal ?? up, 1.15)
              }
            }
            if (shield.bounces > 1) notify(`Ricochet ×${shield.bounces}`, 0.72)
            if (shield.bounces >= shield.maxBounces || !ricochetFrom(shield.pos, shield.vel, h.normal, shield.hitIds, shield.hitPoints, speed)) {
              shield.state = 'returning'
            }
          } else {
            shield.state = 'returning'
          }
        } else {
          shield.pos.add(step)
        }
        if (shield.age > 1.25 || shield.pos.distanceTo(eye()) > 165) {
          shield.state = 'returning'
        }
      } else if (shield.state === 'returning') {
        const catchPos = hero.limbs[0].palm.getWorldPosition(new V())
        const toHand = catchPos.clone().sub(shield.pos)
        const d = toHand.length()
        if (d < 2.1 || shield.age > 3.2) {
          shield.state = 'equipped'
          flyShield.visible = false
          throwCD = 0.08
          synth.catch(sound)
          fx.flash(catchPos, details.palette[6], 0.75, 0.07)
          spawnTrailRibbon(mainTrail, shield.pos, 0.25, false)
          spawnTrailRibbon(redTrail, shield.pos, 0.16, false)
        } else {
          shield.vel.lerp(toHand.normalize().multiplyScalar(84), 1 - Math.exp(-dt * 18))
          const step = shield.vel.clone().multiplyScalar(dt)
          // Can also hit enemies on the return arc!
          const h = aimTrace(shield.pos, step.clone().normalize(), step.length() + 0.5, 0.35, false)
          if (h?.enemy && !shield.hitIds.has(h.enemy)) {
            shield.hitIds.add(h.enemy)
            shield.hitPoints.push(h.point.clone())
            synth.clang(sound, shield.bounces + 1)
            actions.incidents.damage(h.enemy, 42 * shield.dmgMult, step.clone().normalize(), 'pulse', h.point)
            fx.flash(h.point, 0x8be9ff, 1.4, 0.09)
          }
          shield.pos.add(step)
        }
      }

      if (shield.state !== 'equipped') {
        flyShield.position.copy(shield.pos)
        flyShield.rotation.set(0.18 * Math.sin(shield.age * 7), shield.spin, 0.14)
        spawnTrailRibbon(mainTrail, shield.pos, 0.28, true)
        spawnTrailRibbon(redTrail, shield.pos.clone().addScaledVector(up, 0.04), 0.15, true)
      }
    } else {
      flyShield.visible = false
      spawnTrailRibbon(mainTrail, shield.pos, 0.25, false)
      spawnTrailRibbon(redTrail, shield.pos, 0.15, false)
    }

    // Update Triple Phantom Ricochet Discs (Power 2)
    for (const d of discs) {
      if (!d.active) { spawnTrailRibbon(d.trail, d.pos, 0.15, false); continue }
      d.age += dt
      d.mesh.rotation.y += dt * 42
      const step = d.vel.clone().multiplyScalar(dt)
      const h = aimTrace(d.pos, step.clone().normalize(), step.length() + 0.5, 0.3, true)
      if (h) {
        d.bounces++
        d.hitPoints.push(h.point.clone())
        const dmg = 38 * d.dmgMult
        synth.clang(sound, d.bounces)
        fx.flash(h.point, d.aura.material.color.getHex(), 1.35, 0.09)
        if (h.enemy) actions.incidents.damage(h.enemy, dmg, step.clone().normalize(), 'salvo', h.point)
        else if (breakAt(h.point, 4.4 * d.dmgMult, step.clone().normalize(), false, '', h)) debris.hit(h.point, h.normal ?? up, 0.9)
        if (d.bounces >= 4 || !ricochetFrom(h.point, d.vel, h.normal, d.hitIds, d.hitPoints, 68, 42)) {
          d.active = d.mesh.visible = false
          spawnTrailRibbon(d.trail, d.pos, 0.15, false)
          continue
        }
        d.pos.copy(h.point).addScaledVector(h.normal ?? up, 0.45)
      } else {
        d.pos.add(step)
      }
      if (d.age > 2.4) { d.active = d.mesh.visible = false; spawnTrailRibbon(d.trail, d.pos, 0.15, false); continue }
      d.mesh.position.copy(d.pos)
      spawnTrailRibbon(d.trail, d.pos, 0.19, true)
    }

    // Update attached hero details pose
    details.pose(dt, blocking, shield.state !== 'equipped', worthyTimer > 0, time)

    // Update HUD cooldown chips for LMB / 1 / 2
    const pEl = document.getElementById('pulse')
    if (pEl) {
      pEl.classList.toggle('hot', shield.state !== 'equipped')
      const lbl = shield.state === 'flying' ? 'RC' : shield.state === 'returning' ? '↩' : 'LMB'
      if (pEl.lastElementChild.textContent !== lbl) pEl.lastElementChild.textContent = lbl
    }
    const cEl = document.getElementById('coreSkill')
    if (cEl) {
      cEl.classList.toggle('hot', worthyTimer > 0.9)
      const lbl = boltCD > 0 ? boltCD.toFixed(1) : '1'
      if (cEl.lastElementChild.textContent !== lbl) cEl.lastElementChild.textContent = lbl
    }
    const sEl = document.getElementById('swarmSkill')
    if (sEl) {
      const anyActive = discs.some(d => d.active)
      sEl.classList.toggle('hot', anyActive)
      const lbl = barrageCD > 0 ? barrageCD.toFixed(1) : '2'
      if (sEl.lastElementChild.textContent !== lbl) sEl.lastElementChild.textContent = lbl
    }
  }

  function reset() {
    shield.state = 'equipped'
    flyShield.visible = false
    worthyTimer = boltCD = barrageCD = throwCD = 0
    for (const d of discs) { d.active = d.mesh.visible = false; spawnTrailRibbon(d.trail, d.pos, 0.1, false) }
    for (const b of bolts) { b.life = 0; b.mesh.visible = false }
    spawnTrailRibbon(mainTrail, shield.pos, 0.1, false)
    spawnTrailRibbon(redTrail, shield.pos, 0.1, false)
    boltLight.intensity = 0
  }

  return {
    setSuit, throwShield, triggerWorthyStrike, triggerBarrage, update, reset, synth,
    get shieldOut() { return shield.state !== 'equipped' },
    get worthyActive() { return worthyTimer > 0 },
    get stats() { return { state: shield.state, bounces: shield.bounces, boltCD, barrageCD } }
  }
}
