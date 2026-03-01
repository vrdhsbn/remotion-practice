import { Sequence, useCurrentFrame } from 'remotion'

const Title = () => {
  const frame = useCurrentFrame()
  return <div style={{ color: 'white' }}>Titleのframe: {frame}</div>
}

const Subtitle = () => {
  const frame = useCurrentFrame()
  return <div style={{ color: 'red' }}>Subtitleのframe: {frame}</div>
}

export const MySequence: React.FC = () => {
  return (
    <div style={{ backgroundColor: 'black', height: '400px', width: '100%' }}>
      <Title />
      <div style={{ position: 'relative' }}>
        {/* フレーム10～40の間だけ表示される */}
        <Sequence from={10} durationInFrames={40}>
          <Subtitle />
        </Sequence>
      </div>
    </div>
  )
}
