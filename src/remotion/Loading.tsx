import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion'

export const Loading = () => {
  const frame = useCurrentFrame()
  const { durationInFrames, width, height, fps } = useVideoConfig()

  const r = 54 // ball radius
  const paddingX = 90
  const groundY = height - 100

  const progress = Math.min(frame / (durationInFrames - 1), 1)

  const FADE_TO_WHITE_DURATION = 10
  const fadeToWhiteOpacity = interpolate(
    frame,
    [durationInFrames - FADE_TO_WHITE_DURATION, durationInFrames - 1],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  )

  const blinkPeriod = fps * 1.8
  const blinkOpacity =
    0.25 + 0.75 * Math.abs(Math.sin((Math.PI * frame) / blinkPeriod))

  const ballX = paddingX + (width - paddingX * 2) * progress

  const bouncePeriod = fps * 0.62
  const angle = (Math.PI * frame) / bouncePeriod
  const bounceT = Math.abs(Math.sin(angle))
  const maxBounceHeight = height * 0.52
  const ballY = groundY - maxBounceHeight * bounceT

  const speed = Math.abs(Math.cos(angle))

  let scaleX: number
  let scaleY: number
  let squashAmount = 0

  if (bounceT < 0.13) {
    // 着地: ぺちゃんこに潰れる
    squashAmount = 1 - bounceT / 0.13
    scaleX = 1 + 0.55 * squashAmount
    scaleY = 1 - 0.4 * squashAmount
  } else {
    // 飛翔中: 速いほど縦に伸びる
    scaleY = 1 + 0.3 * speed
    scaleX = 1 / scaleY
  }

  const shadowOpacity = 0.18 + 0.28 * (1 - bounceT)
  const shadowScaleX = (0.35 + 0.65 * (1 - bounceT)) * scaleX

  // 着地衝撃中はびっくり口（open mouth）
  const isImpact = squashAmount > 0.35

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        // 空と草原のようなやわらかい背景
        background:
          'linear-gradient(180deg, #c9eaff 0%, #e8f6ff 55%, #d4f0b8 100%)',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
      }}
    >
      {/* 雲っぽい装飾 */}
      <div style={{ position: 'absolute', top: 18, left: 80, opacity: 0.5 }}>
        {[
          { w: 90, h: 36, top: 0, left: 0 },
          { w: 60, h: 28, top: -14, left: 28 },
          { w: 50, h: 24, top: 2, left: 64 },
        ].map((c, i) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: static decorative elements
            key={i}
            style={{
              position: 'absolute',
              width: c.w,
              height: c.h,
              top: c.top,
              left: c.left,
              background: 'white',
              borderRadius: '50%',
            }}
          />
        ))}
      </div>
      <div style={{ position: 'absolute', top: 26, left: 420, opacity: 0.4 }}>
        {[
          { w: 70, h: 28, top: 0, left: 0 },
          { w: 45, h: 22, top: -10, left: 20 },
          { w: 40, h: 18, top: 4, left: 48 },
        ].map((c, i) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: static decorative elements
            key={i}
            style={{
              position: 'absolute',
              width: c.w,
              height: c.h,
              top: c.top,
              left: c.left,
              background: 'white',
              borderRadius: '50%',
            }}
          />
        ))}
      </div>

      {/* SVG: 影・カービィ本体・顔 */}
      <svg
        style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
        width={width}
        height={height}
      >
        <defs>
          {/* カービィのピンクグラデーション */}
          <radialGradient id='kirbyBody' cx='36%' cy='26%' r='74%'>
            <stop offset='0%' stopColor='#ffd6ea' />
            <stop offset='42%' stopColor='#ff79b8' />
            <stop offset='100%' stopColor='#e8347a' />
          </radialGradient>

          {/* 光沢 */}
          <radialGradient id='kirbyShine' cx='32%' cy='20%' r='42%'>
            <stop offset='0%' stopColor='white' stopOpacity='0.80' />
            <stop offset='100%' stopColor='white' stopOpacity='0' />
          </radialGradient>

          {/* ほんのりピンクの発光 */}
          <filter id='kirbyGlow' x='-60%' y='-60%' width='220%' height='220%'>
            <feGaussianBlur stdDeviation='13' result='blur' />
            <feMerge>
              <feMergeNode in='blur' />
              <feMergeNode in='SourceGraphic' />
            </feMerge>
          </filter>

          <filter id='shadowBlur' x='-80%' y='-120%' width='260%' height='400%'>
            <feGaussianBlur stdDeviation='10' />
          </filter>
        </defs>

        {/* 着地影 */}
        <ellipse
          cx={ballX}
          cy={groundY + 14}
          rx={r * shadowScaleX * 1.1}
          ry={9}
          fill={`rgba(180,80,120,${shadowOpacity * 0.35})`}
          filter='url(#shadowBlur)'
        />

        {/* カービィ本体 + 顔（まとめて translate → 内部で scale） */}
        <g transform={`translate(${ballX}, ${ballY})`}>
          {/* 体 */}
          <ellipse
            cx={0}
            cy={0}
            rx={r * scaleX}
            ry={r * scaleY}
            fill='url(#kirbyBody)'
            filter='url(#kirbyGlow)'
          />
          <ellipse
            cx={0}
            cy={0}
            rx={r * scaleX}
            ry={r * scaleY}
            fill='url(#kirbyShine)'
          />

          {/*
            顔パーツは体と同じ scale 変換を適用し、
            スクワッシュ時に顔もいっしょに変形する
          */}
          <g transform={`scale(${scaleX}, ${scaleY})`}>
            {/* 左目 */}
            <ellipse
              cx={-r * 0.26}
              cy={-r * 0.1}
              rx={r * 0.165}
              ry={r * 0.225}
              fill='#2b1040'
            />
            {/* 左目ハイライト */}
            <ellipse
              cx={-r * 0.2}
              cy={-r * 0.22}
              rx={r * 0.07}
              ry={r * 0.09}
              fill='white'
            />

            {/* 右目 */}
            <ellipse
              cx={r * 0.26}
              cy={-r * 0.1}
              rx={r * 0.165}
              ry={r * 0.225}
              fill='#2b1040'
            />
            {/* 右目ハイライト */}
            <ellipse
              cx={r * 0.32}
              cy={-r * 0.22}
              rx={r * 0.07}
              ry={r * 0.09}
              fill='white'
            />

            {/* 左ほっぺ */}
            <ellipse
              cx={-r * 0.5}
              cy={r * 0.1}
              rx={r * 0.195}
              ry={r * 0.13}
              fill='rgba(255,90,100,0.42)'
            />
            {/* 右ほっぺ */}
            <ellipse
              cx={r * 0.5}
              cy={r * 0.1}
              rx={r * 0.195}
              ry={r * 0.13}
              fill='rgba(255,90,100,0.42)'
            />

            {/* 口: 着地衝撃 → 「わっ」顔、通常 → にこにこ */}
            {isImpact ? (
              <ellipse
                cx={0}
                cy={r * 0.36}
                rx={r * 0.16}
                ry={r * 0.13}
                fill='#b03070'
              />
            ) : (
              <path
                d={`M ${-r * 0.15} ${r * 0.28} Q 0 ${r * 0.44} ${r * 0.15} ${r * 0.28}`}
                fill='none'
                stroke='#c8407a'
                strokeWidth={r * 0.075}
                strokeLinecap='round'
              />
            )}
          </g>
        </g>
      </svg>

      {/* Now Loading テキスト */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          left: '50%',
          transform: 'translateX(-50%)',
          color: '#c0306a',
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: '0.12em',
          textShadow: '0 2px 16px rgba(255,120,180,0.45)',
          opacity: blinkOpacity,
          whiteSpace: 'nowrap',
        }}
      >
        Now Loading...
      </div>

      {/* 末尾で白くフェードアウト → MovieTitle への自然なトランジション */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'white',
          opacity: fadeToWhiteOpacity,
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
