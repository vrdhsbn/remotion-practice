import React from 'react'
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'

export type SplitType = 'chars' | 'words'

export type SpringConfig = {
  damping?: number
  stiffness?: number
  mass?: number
}

export type SplitTextProps = {
  /** アニメーションするテキスト */
  text: string
  /** 分割単位: 'chars'（文字単位）または 'words'（単語単位） */
  splitType?: SplitType
  /** アニメーション開始フレーム */
  startFrame?: number
  /** トークンごとのスタガー間隔（フレーム数） */
  staggerFrames?: number
  /** アニメーション開始時の不透明度 */
  fromOpacity?: number
  /** アニメーション開始時の Y 方向オフセット（px） */
  fromY?: number
  /** spring の物理パラメータ */
  springConfig?: SpringConfig
  /** ラッパー span に適用する追加スタイル */
  style?: React.CSSProperties
  /** 各トークン span に適用する追加スタイル */
  tokenStyle?: React.CSSProperties
}

/**
 * React Bits の Split Text 相当コンポーネント。
 * Remotion の useCurrentFrame / spring を使って各トークンをスタガーでアニメーションする。
 */
export const SplitText: React.FC<SplitTextProps> = ({
  text,
  splitType = 'chars',
  startFrame = 0,
  staggerFrames = 3,
  fromOpacity = 0,
  fromY = 40,
  springConfig,
  style,
  tokenStyle,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const tokens: string[] =
    splitType === 'words'
      ? text.split(' ').flatMap((word, i, arr) =>
          i < arr.length - 1 ? [word, ' '] : [word],
        )
      : text.split('')

  const resolvedSpringConfig = {
    damping: springConfig?.damping ?? 14,
    stiffness: springConfig?.stiffness ?? 120,
    mass: springConfig?.mass ?? 1,
  }

  return (
    <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 0, ...style }}>
      {tokens.map((token, i) => {
        const tokenStart = startFrame + i * staggerFrames

        const progress = spring({
          frame: frame - tokenStart,
          fps,
          config: resolvedSpringConfig,
        })

        const opacity = interpolate(progress, [0, 1], [fromOpacity, 1])
        const translateY = interpolate(progress, [0, 1], [fromY, 0])

        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translateY(${translateY}px)`,
              whiteSpace: 'pre',
              ...tokenStyle,
            }}
          >
            {token}
          </span>
        )
      })}
    </span>
  )
}
