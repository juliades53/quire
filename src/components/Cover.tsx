import { useEffect, useState, type ReactNode } from 'react'

export type Motif = 'sun' | 'steps' | 'table'

export type CoverTheme = {
  motif: Motif
  bg: string
  onBg: string
  accent: string
  soft: string
  paper: string
  ink: string
}

export type CoverDirection = 'type' | 'motif' | 'cloth' | 'own'

export type CoverProps = {
  title: string
  subtitle?: string
  author: string
  theme: CoverTheme
  direction: CoverDirection
  image?: string
  width?: number | string
}

export const coverDirections: { id: Exclude<CoverDirection, 'own'>; name: string; note: string }[] = [
  { id: 'type', name: 'Bold type', note: 'The title is the picture' },
  { id: 'motif', name: 'Illustrated', note: 'A drawing from your topic' },
  { id: 'cloth', name: 'Classic cloth', note: 'Pattern and a printed label' },
]

const W = 600
const H = 900
const SERIF = "'Newsreader Variable', 'Newsreader', Georgia, serif"
const SANS = "'Schibsted Grotesk Variable', 'Schibsted Grotesk', system-ui, sans-serif"

const SHORT = new Set(['a', 'an', 'the', 'of', 'to', 'in', 'on', 'for', 'and', 'or', 'at', 'by', 'with', 'from', 'your', 'my', 'our', '&', '—', '-'])

function tokens(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean)
  const out: string[] = []
  let carry = ''
  for (const [i, w] of words.entries()) {
    const joined = carry ? `${carry} ${w}` : w
    if (i > 0 && SHORT.has(w.toLowerCase())) carry = joined
    else {
      out.push(joined)
      carry = ''
    }
  }
  if (carry) {
    if (out.length) out[out.length - 1] = `${out[out.length - 1]} ${carry}`
    else out.push(carry)
  }
  return out
}

function greedyCount(toks: string[], maxChars: number) {
  let count = 0
  let len = -1
  for (const t of toks) {
    if (len >= 0 && len + 1 + t.length > maxChars) {
      count++
      len = t.length
    } else len = len < 0 ? t.length : len + 1 + t.length
  }
  return count + (len >= 0 ? 1 : 0)
}

function balance(toks: string[], n: number) {
  let best: string[] = []
  let bestScore = Infinity
  const walk = (start: number, left: number, acc: string[]) => {
    if (left === 1) {
      const lines = [...acc, toks.slice(start).join(' ')]
      const lens = lines.map((l) => l.length)
      const max = Math.max(...lens)
      const score = max * 1000 + lens.reduce((sum, l) => sum + (max - l) ** 2, 0) + (lens[lens.length - 1] > lens[0] ? 1 : 0)
      if (score < bestScore) {
        bestScore = score
        best = lines
      }
      return
    }
    for (let end = start + 1; end <= toks.length - left + 1; end++) walk(end, left - 1, [...acc, toks.slice(start, end).join(' ')])
  }
  walk(0, n, [])
  return best
}

function wrap(text: string, maxChars: number, maxLines = 4) {
  const toks = tokens(text)
  if (!toks.length) return ['Untitled']
  const n = Math.min(greedyCount(toks, maxChars), maxLines, toks.length)
  return balance(toks, n)
}

let measureCtx: CanvasRenderingContext2D | null = null

function unitWidth(text: string) {
  if (typeof document === 'undefined') return text.length * 0.55
  if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d')
  if (!measureCtx) return text.length * 0.55
  measureCtx.font = `600 100px ${SERIF}`
  return (measureCtx.measureText(text).width / 100) * 0.985
}

function fitSize(lines: string[], box: number, max: number, _ratio = 0.5) {
  const widest = Math.max(...lines.map(unitWidth), 2)
  return Math.min(max, (box * 0.97) / widest)
}

function useFontsReady() {
  const [, setReady] = useState(false)
  useEffect(() => {
    let alive = true
    document.fonts?.ready.then(() => alive && setReady(true))
    return () => {
      alive = false
    }
  }, [])
}

function Sun({ t, cx, cy, r }: { t: CoverTheme; cx: number; cy: number; r: number }) {
  const rays = Array.from({ length: 11 }, (_, i) => {
    const a = Math.PI + (Math.PI * (i + 0.5)) / 11
    return (
      <line
        key={i}
        x1={cx + Math.cos(a) * (r + 22)}
        y1={cy + Math.sin(a) * (r + 22)}
        x2={cx + Math.cos(a) * (r + 22 + (i % 2 ? 40 : 70))}
        y2={cy + Math.sin(a) * (r + 22 + (i % 2 ? 40 : 70))}
        stroke={t.accent}
        strokeWidth={4}
        strokeLinecap="round"
      />
    )
  })
  return (
    <g>
      {rays}
      <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`} fill={t.accent} />
    </g>
  )
}

function Horizon({ t, y, color }: { t: CoverTheme; y: number; color: string }) {
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={0} y={y + i * 26 + i * i * 3} width={W} height={10 - i * 1.4} fill={color} opacity={1 - i * 0.16} />
      ))}
      <rect x={0} y={y - 2} width={W} height={3} fill={t.accent} opacity={0.6} />
    </g>
  )
}

function Steps({ t, x, base, unit, colors }: { t: CoverTheme; x: number; base: number; unit: number; colors: [string, string] }) {
  const heights = [1, 1.8, 2.8, 4]
  const w = unit * 0.9
  const gap = unit * 0.22
  const top = base - heights[3] * unit
  const lastX = x + 3 * (w + gap)
  return (
    <g>
      <line x1={x - 20} y1={base} x2={lastX + w + 30} y2={base} stroke={colors[0]} strokeWidth={3} />
      {heights.map((h, i) => (
        <rect key={i} x={x + i * (w + gap)} y={base - h * unit} width={w} height={h * unit} fill={i === 3 ? colors[1] : colors[0]} />
      ))}
      <line x1={x + w / 2} y1={base - unit * 1.15} x2={lastX + w / 2} y2={top - unit * 0.55} stroke={colors[0]} strokeWidth={3} strokeDasharray="2 12" strokeLinecap="round" />
      <circle cx={lastX + w / 2} cy={top - unit * 0.55} r={unit * 0.34} fill={t.paper} stroke={colors[0]} strokeWidth={4} />
    </g>
  )
}

function Gingham({ id, x, y, w, h, size, color, base }: { id: string; x: number; y: number; w: number; h: number; size: number; color: string; base: string }) {
  return (
    <g>
      <defs>
        <pattern id={id} width={size * 2} height={size * 2} patternUnits="userSpaceOnUse" x={x} y={y}>
          <rect width={size * 2} height={size * 2} fill={base} />
          <rect width={size} height={size * 2} fill={color} opacity={0.45} />
          <rect width={size * 2} height={size} fill={color} opacity={0.45} />
        </pattern>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
    </g>
  )
}

function Bowl({ t, cx, cy, r }: { t: CoverTheme; cx: number; cy: number; r: number }) {
  const steam = [-0.45, 0, 0.45].map((o, i) => {
    const sx = cx + o * r
    const sy = cy - r * 0.18
    return (
      <path
        key={i}
        d={`M ${sx} ${sy} c ${-r * 0.16} ${-r * 0.22} ${r * 0.16} ${-r * 0.36} 0 ${-r * 0.58} c ${-r * 0.16} ${-r * 0.22} ${r * 0.16} ${-r * 0.36} 0 ${-r * 0.58}`}
        fill="none"
        stroke={t.paper}
        strokeWidth={6}
        strokeLinecap="round"
        opacity={0.9}
      />
    )
  })
  return (
    <g>
      {steam}
      <ellipse cx={cx} cy={cy + r * 0.92} rx={r * 1.25} ry={r * 0.16} fill={t.ink} opacity={0.18} />
      <path d={`M ${cx - r} ${cy} A ${r} ${r * 0.9} 0 0 0 ${cx + r} ${cy} Z`} fill={t.paper} />
      <path d={`M ${cx - r * 0.82} ${cy + r * 0.28} Q ${cx} ${cy + r * 0.42} ${cx + r * 0.82} ${cy + r * 0.28}`} fill="none" stroke={t.accent} strokeWidth={6} />
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.16} fill={t.accent} />
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.16} fill="none" stroke={t.paper} strokeWidth={6} />
    </g>
  )
}

function Sprig({ x, y, s, color, flip = false }: { x: number; y: number; s: number; color: string; flip?: boolean }) {
  const leaves = [0, 1, 2, 3].map((i) => (
    <g key={i}>
      <ellipse cx={-14} cy={-i * 26 - 10} rx={14} ry={6} transform={`rotate(-35 -14 ${-i * 26 - 10})`} fill={color} />
      <ellipse cx={14} cy={-i * 26 - 22} rx={14} ry={6} transform={`rotate(35 14 ${-i * 26 - 22})`} fill={color} />
    </g>
  ))
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <line x1={0} y1={0} x2={0} y2={-110} stroke={color} strokeWidth={3} />
      {leaves}
    </g>
  )
}

function MotifArt({ t, uid, x, y, w, h, onDark }: { t: CoverTheme; uid: string; x: number; y: number; w: number; h: number; onDark: boolean }) {
  const line = onDark ? t.onBg : t.ink
  if (t.motif === 'sun') {
    const cy = y + h * 0.66
    return (
      <g>
        <Sun t={t} cx={x + w / 2} cy={cy} r={Math.min(w, h) * 0.26} />
        <Horizon t={t} y={cy + 4} color={line} />
      </g>
    )
  }
  if (t.motif === 'steps') {
    const unit = Math.min(w / 5.2, h / 6.4)
    const total = 4 * unit * 0.9 + 3 * unit * 0.22
    return <Steps t={t} x={x + (w - total) / 2} base={y + h * 0.88} unit={unit} colors={[line, t.accent]} />
  }
  const r = Math.min(w, h) * 0.27
  return (
    <g>
      <Gingham id={`${uid}-g`} x={x} y={y + h * 0.58} w={w} h={h * 0.42} size={34} color={t.bg} base={t.soft} />
      <Bowl t={t} cx={x + w / 2} cy={y + h * 0.6} r={r} />
      <Sprig x={x + w * 0.17} y={y + h * 0.5} s={1.1} color={t.accent} />
    </g>
  )
}

function TitleBlock({
  lines,
  x,
  y,
  size,
  color,
  anchor = 'start',
  weight = 600,
}: {
  lines: string[]
  x: number
  y: number
  size: number
  color: string
  anchor?: 'start' | 'middle'
  weight?: number
}) {
  return (
    <text x={x} y={y} fontFamily={SERIF} fontSize={size} fontWeight={weight} fill={color} textAnchor={anchor} letterSpacing={-size * 0.015}>
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : size * 1.02}>
          {l}
        </tspan>
      ))}
    </text>
  )
}

function TypeCover({ title, subtitle, author, theme: t, uid }: CoverProps & { uid: string }) {
  const lines = wrap(title, 11, 4)
  const size = fitSize(lines, 500, 118, 0.52)
  const titleY = 170 + size * 0.8
  const endY = titleY + (lines.length - 1) * size * 1.02
  const subLines = subtitle ? wrap(subtitle, 36, 2) : []
  return (
    <g>
      <rect width={W} height={H} fill={t.bg} />
      <text x={50} y={96} fontFamily={SANS} fontSize={20} fontWeight={600} letterSpacing={3} fill={t.accent}>
        {author.toUpperCase()}
      </text>
      <rect x={50} y={124} width={500} height={2} fill={t.onBg} opacity={0.25} />
      <TitleBlock lines={lines} x={46} y={titleY} size={size} color={t.onBg} />
      {subLines.map((l, i) => (
        <text key={i} x={50} y={endY + 70 + i * 34} fontFamily={SERIF} fontStyle="italic" fontSize={27} fill={t.onBg} opacity={0.82}>
          {l}
        </text>
      ))}
      <g transform={`translate(50 ${H - 50 - 104}) scale(0.8)`}>
        <MotifMark t={t} uid={uid} />
      </g>
    </g>
  )
}

function MotifMark({ t, uid }: { t: CoverTheme; uid: string }) {
  if (t.motif === 'sun') {
    return (
      <g>
        <path d="M 0 106 A 64 64 0 0 1 128 106 Z" fill={t.accent} />
        <rect x={0} y={114} width={128} height={5} fill={t.onBg} />
        <rect x={0} y={126} width={128} height={4} fill={t.onBg} opacity={0.6} />
      </g>
    )
  }
  if (t.motif === 'steps') {
    return (
      <g>
        {[30, 55, 85, 120].map((h, i) => (
          <rect key={i} x={i * 32} y={130 - h} width={26} height={h} fill={i === 3 ? t.accent : t.onBg} />
        ))}
      </g>
    )
  }
  return (
    <g>
      <defs>
        <clipPath id={`${uid}-mark`}>
          <circle cx={65} cy={65} r={65} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-mark)`}>
        <Gingham id={`${uid}-mg`} x={0} y={0} w={130} h={130} size={16} color={t.accent} base={t.paper} />
      </g>
      <circle cx={65} cy={65} r={52} fill="none" stroke={t.paper} strokeWidth={3} opacity={0.9} />
    </g>
  )
}

function MotifCover({ title, subtitle, author, theme: t, uid }: CoverProps & { uid: string }) {
  const lines = wrap(title, 15, 3)
  const size = fitSize(lines, 500, 80, 0.5)
  const artH = 520
  const titleY = artH + 70 + size * 0.7
  const endY = titleY + (lines.length - 1) * size * 1.02
  return (
    <g>
      <rect width={W} height={H} fill={t.paper} />
      <rect width={W} height={artH} fill={t.bg} />
      <MotifArt t={t} uid={uid} x={0} y={30} w={W} h={artH - 30} onDark />
      <TitleBlock lines={lines} x={50} y={titleY} size={size} color={t.ink} />
      {subtitle && (
        <text x={52} y={Math.min(endY + 54, 830)} fontFamily={SERIF} fontStyle="italic" fontSize={24} fill={t.ink} opacity={0.75}>
          {wrap(subtitle, 40, 1)[0]}
        </text>
      )}
      <text x={52} y={866} fontFamily={SANS} fontSize={17} fontWeight={600} letterSpacing={3} fill={t.bg}>
        {author.toUpperCase()}
      </text>
    </g>
  )
}

function ClothPattern({ t, uid }: { t: CoverTheme; uid: string }) {
  const id = `${uid}-cloth`
  let tile: ReactNode
  let size = 90
  if (t.motif === 'sun') {
    tile = (
      <g>
        <path d="M 20 52 A 25 25 0 0 1 70 52 Z" fill={t.accent} />
        <rect x={10} y={56} width={70} height={4} fill={t.onBg} opacity={0.5} />
      </g>
    )
  } else if (t.motif === 'steps') {
    size = 80
    tile = (
      <g opacity={0.9}>
        {[12, 22, 34].map((h, i) => (
          <rect key={i} x={16 + i * 17} y={56 - h} width={13} height={h} fill={i === 2 ? t.onBg : t.soft} />
        ))}
      </g>
    )
  } else {
    size = 56
    tile = (
      <g>
        <rect width={28} height={56} fill={t.onBg} opacity={0.28} />
        <rect width={56} height={28} fill={t.onBg} opacity={0.28} />
      </g>
    )
  }
  return (
    <>
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          {tile}
        </pattern>
      </defs>
      <rect width={W} height={H} fill={t.bg} />
      <rect width={W} height={H} fill={`url(#${id})`} />
    </>
  )
}

function ClothCover({ title, subtitle, author, theme: t, uid }: CoverProps & { uid: string }) {
  const lines = wrap(title, 12, 3)
  const size = fitSize(lines, 300, 58, 0.52)
  const labelX = 90
  const labelY = 250
  const labelW = 420
  const labelH = 400
  const blockH = (lines.length - 1) * size * 1.02
  const titleY = labelY + labelH / 2 - blockH / 2 + size * 0.2 - (subtitle ? 24 : 0)
  return (
    <g>
      <ClothPattern t={t} uid={uid} />
      <rect x={labelX} y={labelY} width={labelW} height={labelH} fill={t.paper} />
      <rect x={labelX + 14} y={labelY + 14} width={labelW - 28} height={labelH - 28} fill="none" stroke={t.ink} strokeWidth={2} />
      <rect x={labelX + 22} y={labelY + 22} width={labelW - 44} height={labelH - 44} fill="none" stroke={t.ink} strokeWidth={0.75} />
      <TitleBlock lines={lines} x={W / 2} y={titleY} size={size} color={t.ink} anchor="middle" />
      {subtitle && (
        <text x={W / 2} y={titleY + blockH + 56} fontFamily={SERIF} fontStyle="italic" fontSize={21} fill={t.ink} opacity={0.75} textAnchor="middle">
          {wrap(subtitle, 32, 1)[0]}
        </text>
      )}
      <rect x={W / 2 - 20} y={labelY + labelH - 74} width={40} height={2} fill={t.accent} />
      <text x={W / 2} y={labelY + labelH - 44} fontFamily={SANS} fontSize={15} fontWeight={600} letterSpacing={3} fill={t.ink} textAnchor="middle">
        {author.toUpperCase()}
      </text>
    </g>
  )
}

let counter = 0

export function Cover(props: CoverProps) {
  useFontsReady()
  const uid = `cv${(counter = (counter + 1) % 100000)}`
  const { direction, width = 240, title, author } = props
  return (
    <div className="cover" style={{ width }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Cover: ${title} by ${author}`} className="cover__svg">
        {direction === 'type' && <TypeCover {...props} uid={uid} />}
        {(direction === 'motif' || (direction === 'own' && !props.image)) && <MotifCover {...props} uid={uid} />}
        {direction === 'own' && props.image && <image href={props.image} x={0} y={0} width={W} height={H} preserveAspectRatio="xMidYMid slice" />}
        {direction === 'cloth' && <ClothCover {...props} uid={uid} />}
      </svg>
    </div>
  )
}

export function directionName(id: CoverDirection) {
  return id === 'own' ? 'your own cover' : (coverDirections.find((d) => d.id === id)?.name ?? '').toLowerCase()
}
