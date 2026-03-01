import React from 'react'
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'

// ---- Pine tree SVG ----
const PineTree: React.FC<{ x: number; baseY: number; h: number }> = ({
  x,
  baseY,
  h,
}) => {
  const w = h * 0.55
  return (
    <g>
      <rect
        x={x - 5}
        y={baseY - h * 0.18}
        width={10}
        height={h * 0.22}
        fill='#4a2c10'
      />
      <polygon
        points={`${x},${baseY - h} ${x - w * 0.44},${baseY - h * 0.58} ${x + w * 0.44},${baseY - h * 0.58}`}
        fill='#1a5c28'
      />
      <polygon
        points={`${x},${baseY - h * 0.68} ${x - w * 0.62},${baseY - h * 0.33} ${x + w * 0.62},${baseY - h * 0.33}`}
        fill='#1e6830'
      />
      <polygon
        points={`${x},${baseY - h * 0.42} ${x - w * 0.82},${baseY - h * 0.08} ${x + w * 0.82},${baseY - h * 0.08}`}
        fill='#175c24'
      />
    </g>
  )
}

// ---- Mountain landscape background ----
const SceneBackground: React.FC<{ opacity: number }> = ({ opacity }) => (
  <svg
    width='100%'
    height='100%'
    viewBox='0 0 1280 720'
    style={{ position: 'absolute', inset: 0 }}
  >
    <defs>
      <linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0%' stopColor='#0e1d4e' />
        <stop offset='32%' stopColor='#2d6eb5' />
        <stop offset='62%' stopColor='#e07830' />
        <stop offset='100%' stopColor='#ffd680' />
      </linearGradient>
      <radialGradient id='sunGlow' cx='50%' cy='50%' r='50%'>
        <stop offset='0%' stopColor='#ffe066' stopOpacity='0.95' />
        <stop offset='38%' stopColor='#ffb030' stopOpacity='0.55' />
        <stop offset='100%' stopColor='#ff8000' stopOpacity='0' />
      </radialGradient>
      <linearGradient id='river' x1='0' y1='0' x2='0' y2='1'>
        <stop offset='0%' stopColor='#7dd8f0' />
        <stop offset='100%' stopColor='#3ea8c8' />
      </linearGradient>
      <filter id='mtnBlur'>
        <feGaussianBlur stdDeviation='2' />
      </filter>
    </defs>

    <g opacity={opacity}>
      {/* Sky */}
      <rect width='1280' height='720' fill='url(#sky)' />

      {/* Stars */}
      {[
        [48, 38],
        [118, 74],
        [198, 28],
        [305, 58],
        [448, 22],
        [568, 52],
        [695, 33],
        [818, 68],
        [945, 38],
        [1048, 62],
        [1148, 28],
        [1218, 54],
        [88, 115],
        [228, 98],
        [375, 128],
        [518, 92],
        [658, 122],
        [798, 102],
        [938, 132],
        [1078, 92],
        [1198, 118],
      ].map(([x, y], i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static decorative elements
        <circle key={i} cx={x} cy={y} r={1.6} fill='white' opacity={0.65} />
      ))}

      {/* Sun glow */}
      <circle cx={1000} cy={468} r={180} fill='url(#sunGlow)' />
      {/* Sun disk */}
      <circle cx={1000} cy={468} r={46} fill='#ffe468' opacity={0.92} />
      <circle cx={1000} cy={468} r={38} fill='#fff8a0' opacity={0.6} />

      {/* Far mountains – purple silhouette */}
      <path
        d='M -10 495 L 70 330 L 160 395 L 278 215 L 398 310 L 518 182 L 648 275 L 768 202 L 898 295 L 1018 218 L 1138 315 L 1260 258 L 1290 495 Z'
        fill='#6650b8'
        opacity={0.6}
        filter='url(#mtnBlur)'
      />
      {/* Mid mountains – steel blue */}
      <path
        d='M -10 525 L 95 385 L 232 455 L 372 325 L 525 415 L 678 352 L 838 428 L 988 358 L 1138 448 L 1290 378 L 1290 525 Z'
        fill='#3878b8'
        opacity={0.78}
      />
      {/* Near mountains – teal-green */}
      <path
        d='M -10 568 L 115 435 L 275 515 L 455 392 L 618 472 L 798 418 L 968 498 L 1148 428 L 1290 492 L 1290 568 Z'
        fill='#2a7858'
        opacity={0.92}
      />

      {/* Foreground rolling hills */}
      <path
        d='M -10 625 Q 175 562 398 592 Q 618 558 838 592 Q 1058 558 1290 588 L 1290 720 L -10 720 Z'
        fill='#1e6638'
      />
      <rect x='-10' y='645' width='1310' height='85' fill='#175830' />

      {/* River winding from mid-ground to foreground */}
      <path
        d='M 580 500 Q 545 538 565 575 Q 582 605 548 638 Q 515 665 490 720'
        fill='none'
        stroke='url(#river)'
        strokeWidth={32}
        strokeLinecap='round'
        opacity={0.82}
      />
      {/* River highlight */}
      <path
        d='M 580 500 Q 545 538 565 575 Q 582 605 548 638 Q 515 665 490 720'
        fill='none'
        stroke='rgba(200,245,255,0.45)'
        strokeWidth={12}
        strokeLinecap='round'
      />

      {/* Trees – left side */}
      {([-50, 22, 102, 182, 252] as number[]).map((x, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static decorative elements
        <PineTree key={i} x={x} baseY={660} h={85 + (i % 2) * 22} />
      ))}
      {/* Trees – right side */}
      {([930, 1005, 1080, 1158, 1240, 1310] as number[]).map((x, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static decorative elements
        <PineTree key={i} x={x} baseY={660} h={78 + (i % 3) * 16} />
      ))}

      {/* Horizon haze */}
      <rect
        x='0'
        y='445'
        width='1280'
        height='85'
        fill='rgba(255,195,95,0.14)'
      />
      {/* Ground mist */}
      <rect
        x='0'
        y='622'
        width='1280'
        height='42'
        fill='rgba(255,255,255,0.10)'
      />
    </g>
  </svg>
)

// ---- Traveler character (SVG, origin = feet at 0,0) ----
const TravelerCharacter: React.FC<{
  springVal: number
  idleBounce: number
}> = ({ springVal, idleBounce }) => {
  const offsetY = interpolate(springVal, [0, 1], [260, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const opacity = interpolate(springVal, [0, 0.25], [0, 1], {
    extrapolateRight: 'clamp',
  })

  return (
    <g
      transform={`translate(870, 622) translate(0, ${offsetY + idleBounce})`}
      opacity={opacity}
    >
      {/* Ground shadow */}
      <ellipse cx={0} cy={8} rx={52} ry={11} fill='rgba(0,0,0,0.22)' />

      {/* Scarf trailing behind */}
      <path
        d='M -8 -162 Q -32 -172 -58 -158 Q -80 -145 -105 -152'
        fill='none'
        stroke='#e03838'
        strokeWidth={13}
        strokeLinecap='round'
      />
      <path
        d='M -8 -162 Q -28 -180 -52 -170 Q -74 -160 -100 -168'
        fill='none'
        stroke='#c02020'
        strokeWidth={7}
        strokeLinecap='round'
        opacity={0.6}
      />

      {/* Backpack */}
      <rect x={20} y={-142} width={40} height={58} rx={9} fill='#d44528' />
      <rect x={24} y={-132} width={32} height={24} rx={5} fill='#b83518' />
      <line
        x1={22}
        y1={-142}
        x2={10}
        y2={-98}
        stroke='#b83518'
        strokeWidth={5}
      />

      {/* Body – jacket */}
      <rect x={-34} y={-138} width={66} height={78} rx={13} fill='#2860b0' />
      <line x1={0} y1={-136} x2={0} y2={-66} stroke='#1a4e98' strokeWidth={3} />
      <rect x={-26} y={-115} width={19} height={17} rx={4} fill='#1a4e98' />

      {/* Left arm – slightly out */}
      <path
        d='M -34 -128 Q -60 -118 -62 -92 Q -64 -72 -54 -60'
        fill='none'
        stroke='#2860b0'
        strokeWidth={19}
        strokeLinecap='round'
      />
      <circle cx={-52} cy={-54} r={12} fill='#fdc898' />

      {/* Right arm – raised, waving */}
      <path
        d='M 34 -128 Q 64 -122 70 -94 Q 75 -68 64 -50'
        fill='none'
        stroke='#2860b0'
        strokeWidth={19}
        strokeLinecap='round'
      />
      {/* Waving hand */}
      <circle cx={66} cy={-44} r={12} fill='#fdc898' />
      <circle cx={78} cy={-55} r={8} fill='#fdc898' />
      <circle cx={82} cy={-42} r={8} fill='#fdc898' />
      <circle cx={78} cy={-30} r={8} fill='#fdc898' />

      {/* Neck */}
      <rect x={-11} y={-168} width={22} height={32} rx={7} fill='#fdc898' />

      {/* Head */}
      <circle cx={0} cy={-192} r={46} fill='#fdc898' />

      {/* Hat brim */}
      <ellipse cx={2} cy={-228} rx={62} ry={12} fill='#7a5230' />
      {/* Hat crown */}
      <rect x={-28} y={-275} width={58} height={48} rx={8} fill='#5a3818' />
      {/* Hat band */}
      <rect x={-28} y={-240} width={58} height={11} rx={3} fill='#d89830' />
      {/* Hat highlight */}
      <rect
        x={-24}
        y={-274}
        width={20}
        height={42}
        rx={5}
        fill='rgba(255,255,255,0.12)'
      />

      {/* Eyes */}
      <circle cx={-15} cy={-196} r={7.5} fill='#2c1a0e' />
      <circle cx={15} cy={-196} r={7.5} fill='#2c1a0e' />
      {/* Eye shine */}
      <circle cx={-12} cy={-200} r={3} fill='white' />
      <circle cx={18} cy={-200} r={3} fill='white' />
      {/* Eyebrows – happy */}
      <path
        d='M -22 -208 Q -15 -213 -8 -208'
        stroke='#2c1a0e'
        strokeWidth={2.5}
        fill='none'
        strokeLinecap='round'
      />
      <path
        d='M 8 -208 Q 15 -213 22 -208'
        stroke='#2c1a0e'
        strokeWidth={2.5}
        fill='none'
        strokeLinecap='round'
      />
      {/* Smile */}
      <path
        d='M -14 -180 Q 0 -168 14 -180'
        stroke='#c06040'
        strokeWidth={3.2}
        fill='none'
        strokeLinecap='round'
      />
      {/* Cheeks */}
      <ellipse
        cx={-28}
        cy={-184}
        rx={11}
        ry={7.5}
        fill='rgba(255,140,130,0.45)'
      />
      <ellipse
        cx={28}
        cy={-184}
        rx={11}
        ry={7.5}
        fill='rgba(255,140,130,0.45)'
      />

      {/* Pants */}
      <rect x={-28} y={-65} width={24} height={58} rx={9} fill='#3a3858' />
      <rect x={4} y={-65} width={24} height={58} rx={9} fill='#3a3858' />

      {/* Boots */}
      <rect x={-32} y={-12} width={29} height={20} rx={7} fill='#1e1008' />
      <rect x={2} y={-12} width={29} height={20} rx={7} fill='#1e1008' />
    </g>
  )
}

// ---- 4-point star sparkle ----
const Sparkle: React.FC<{
  x: number
  y: number
  size: number
  startFrame: number
  color?: string
}> = ({ x, y, size, startFrame, color = '#FFE566' }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const sp = spring({
    fps,
    frame: frame - startFrame,
    from: 0,
    to: 1,
    config: { damping: 7, stiffness: 220 },
  })
  const pulse = 1 + 0.18 * Math.sin((frame - startFrame) * 0.22)
  const sc = sp * pulse * (size / 20)
  const op = interpolate(sp, [0, 0.25, 1], [0, 1, 0.85], {
    extrapolateRight: 'clamp',
  })

  return (
    <g transform={`translate(${x}, ${y}) scale(${sc})`} opacity={op}>
      <polygon
        points='0,-20 4,-4 20,0 4,4 0,20 -4,4 -20,0 -4,-4'
        fill={color}
      />
      <polygon
        points='0,-11 2.5,-2.5 11,0 2.5,2.5 0,11 -2.5,2.5 -11,0 -2.5,-2.5'
        fill='white'
        opacity={0.75}
      />
    </g>
  )
}

// ---- Decorative horizontal rule that draws itself ----
const AnimatedLine: React.FC<{
  x: number
  y: number
  maxWidth: number
  springVal: number
}> = ({ x, y, maxWidth, springVal }) => {
  const w = interpolate(springVal, [0.4, 1], [0, maxWidth], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: 3,
        background: 'linear-gradient(90deg, #ffe566, rgba(255,229,102,0))',
        borderRadius: 2,
      }}
    />
  )
}

// ---- Main composition ----
export const TravelIntro: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps, width, height } = useVideoConfig()

  // --- Timing schedule (30fps) ---
  // 0-25   : background fade in
  // 50-80  : label badge pops in
  // 70-110 : main title slides in from left
  // 105-140: subtitle rises in
  // 130-170: character bounces up
  // 160+   : sparkles appear one by one
  // 210+   : gentle camera push

  const bgOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateRight: 'clamp',
  })

  const labelSpring = spring({
    fps,
    frame: frame - 50,
    from: 0,
    to: 1,
    config: { damping: 11, stiffness: 180 },
  })

  const titleSpring = spring({
    fps,
    frame: frame - 70,
    from: 0,
    to: 1,
    config: { damping: 12, stiffness: 155 },
  })
  const titleX = interpolate(titleSpring, [0, 1], [-280, 0])
  const titleOpacity = interpolate(titleSpring, [0, 0.28], [0, 1], {
    extrapolateRight: 'clamp',
  })

  const subtitleSpring = spring({
    fps,
    frame: frame - 108,
    from: 0,
    to: 1,
    config: { damping: 14, stiffness: 160 },
  })
  const subtitleY = interpolate(subtitleSpring, [0, 1], [36, 0])
  const subtitleOpacity = interpolate(subtitleSpring, [0, 0.35], [0, 1], {
    extrapolateRight: 'clamp',
  })

  const charSpring = spring({
    fps,
    frame: frame - 135,
    from: 0,
    to: 1,
    config: { damping: 9, stiffness: 125 },
  })

  // Idle bob after character is in place
  const idleBounce = frame > 168 ? Math.sin((frame - 168) * 0.14) * 5.5 : 0

  // Subtle camera push in
  const zoom = interpolate(frame, [210, 300], [1, 1.045], {
    extrapolateRight: 'clamp',
  })

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        background: '#0e1d4e',
      }}
    >
      {/* Background scene with zoom */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: '50% 60%',
        }}
      >
        <SceneBackground opacity={bgOpacity} />
      </div>

      {/* Character layer (SVG, positioned over background) */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'visible',
          pointerEvents: 'none',
        }}
        width={width}
        height={height}
      >
        <TravelerCharacter springVal={charSpring} idleBounce={idleBounce} />

        {/* Sparkles around the character */}
        {frame > 162 && <Sparkle x={755} y={355} size={26} startFrame={162} />}
        {frame > 172 && (
          <Sparkle x={688} y={290} size={18} startFrame={172} color='#ffffff' />
        )}
        {frame > 180 && <Sparkle x={835} y={318} size={15} startFrame={180} />}
        {frame > 175 && (
          <Sparkle x={970} y={372} size={22} startFrame={175} color='#ffe566' />
        )}
        {frame > 188 && (
          <Sparkle x={720} y={408} size={14} startFrame={188} color='#ffffff' />
        )}
        {frame > 195 && <Sparkle x={920} y={290} size={19} startFrame={195} />}
      </svg>

      {/* Label badge */}
      <div
        style={{
          position: 'absolute',
          top: 178,
          left: 112,
          opacity: labelSpring,
          transform: `scale(${interpolate(labelSpring, [0, 1], [0.6, 1])})`,
          transformOrigin: 'left center',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: '#e89030',
            color: 'white',
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: '0.22em',
            padding: '7px 20px',
            borderRadius: 5,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            textTransform: 'uppercase',
            boxShadow: '0 4px 18px rgba(0,0,0,0.35)',
          }}
        >
          ✈ Travel Movie 2026
        </div>
      </div>

      {/* Main title */}
      <div
        style={{
          position: 'absolute',
          top: 228,
          left: 112,
          opacity: titleOpacity,
          transform: `translateX(${titleX}px)`,
          fontFamily: "'Georgia', 'Hiragino Mincho ProN', 'Yu Mincho', serif",
        }}
      >
        <div
          style={{
            fontSize: 88,
            fontWeight: 900,
            color: 'white',
            lineHeight: 1.08,
            textShadow:
              '0 4px 28px rgba(0,0,0,0.55), 0 0 60px rgba(255,190,70,0.28)',
            letterSpacing: '-1px',
          }}
        >
          ひとり旅、
        </div>
        <div
          style={{
            fontSize: 88,
            fontWeight: 900,
            color: '#FFE566',
            lineHeight: 1.08,
            textShadow:
              '0 4px 28px rgba(0,0,0,0.55), 0 0 80px rgba(255,210,60,0.5)',
            letterSpacing: '-1px',
          }}
        >
          はじまる。
        </div>
      </div>

      {/* Animated divider line */}
      <AnimatedLine x={112} y={447} maxWidth={420} springVal={titleSpring} />

      {/* Subtitle */}
      <div
        style={{
          position: 'absolute',
          top: 460,
          left: 112,
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          fontFamily: "'Helvetica Neue', Arial, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 26,
            color: 'rgba(255,255,255,0.92)',
            fontWeight: 400,
            letterSpacing: '0.08em',
            textShadow: '0 2px 14px rgba(0,0,0,0.65)',
          }}
        >
          北アルプス・富山・白川郷　3泊4日の旅
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 20,
            color: 'rgba(255,229,102,0.82)',
            fontWeight: 400,
            letterSpacing: '0.12em',
            textShadow: '0 2px 10px rgba(0,0,0,0.5)',
          }}
        >
          Mar. 2026
        </div>
      </div>
    </div>
  )
}
