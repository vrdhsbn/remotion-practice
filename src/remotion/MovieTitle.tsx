import React from 'react'
import { interpolate, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion'
import { SplitText } from './SplitText'

// リモートにある動画を使用する場合はsrcにURLを指定すればOK
// <OffthreadVideo src='https://remotion.media/BigBuckBunny.mp4' />

const TITLE_TEXT = 'タイトルタイトルタイトル'
const TITLE_START_FRAME = 10
const TITLE_STAGGER_FRAMES = 3
// 最後の文字開始フレーム + spring 整定時間
const DATE_FADE_START =
  TITLE_START_FRAME + (TITLE_TEXT.length - 1) * TITLE_STAGGER_FRAMES + 25
const DATE_FADE_END = DATE_FADE_START + 20

function getTodayLabel(): string {
  const now = new Date()
  const month = now.getMonth() + 1
  const day = now.getDate()
  return `今日は${month}月${day}日です`
}

export const MovieTitle: React.FC = () => {
  const frame = useCurrentFrame()

  const dateOpacity = interpolate(frame, [DATE_FADE_START, DATE_FADE_END], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: 'black',
      }}
    >
      <OffthreadVideo src={staticFile('movie/sample1.mp4')} />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        <p
          style={{
            color: 'white',
            fontSize: '64px',
            fontWeight: 'bold',
            margin: 0,
            overflow: 'hidden',
          }}
        >
          <SplitText
            text={TITLE_TEXT}
            staggerFrames={TITLE_STAGGER_FRAMES}
            startFrame={TITLE_START_FRAME}
          />
        </p>
        <p
          style={{
            color: 'white',
            fontSize: '32px',
            margin: 0,
            opacity: dateOpacity,
          }}
        >
          {getTodayLabel()}
        </p>
      </div>
    </div>
  )
}
