import { Loading } from '@/remotion/Loading'
import { MovieTitle } from '@/remotion/MovieTitle'
import { Player, type PlayerRef } from '@remotion/player'
import { useEffect, useRef, useState } from 'react'

const LOADING_DURATION = 180

export const MainVisual: React.FC = () => {
  const [loadingDone, setLoadingDone] = useState(false)
  const loadingRef = useRef<PlayerRef>(null)

  useEffect(() => {
    const player = loadingRef.current
    if (!player) return

    const handleEnded = () => setLoadingDone(true)
    player.addEventListener('ended', handleEnded)
    return () => player.removeEventListener('ended', handleEnded)
  }, [])

  return (
    <>
      {!loadingDone && (
        <Player
          ref={loadingRef}
          component={Loading}
          durationInFrames={LOADING_DURATION}
          compositionWidth={1280}
          compositionHeight={720}
          fps={30}
          style={{ width: '100vw', height: '100vh' }}
          autoPlay
        />
      )}
      {loadingDone && (
        <Player
          component={MovieTitle}
          durationInFrames={360}
          compositionWidth={1280}
          compositionHeight={720}
          fps={30}
          style={{ width: '100vw', height: '100vh' }}
          autoPlay
          loop
        />
      )}
    </>
  )
}
