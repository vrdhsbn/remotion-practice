import React from 'react'
import { Composition } from 'remotion'
import { Loading } from './Loading'
import { MovieTitle } from './MovieTitle'
import { MySequence } from './Sequence'
import { TravelIntro } from './TravelIntro'

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id='Loading'
        component={Loading}
        durationInFrames={150}
        fps={30}
        width={1280}
        height={400}
      />
      <Composition
        id='MySequence'
        component={MySequence}
        durationInFrames={120}
        fps={30}
        width={1280}
        height={400}
      />
      <Composition
        id='TravelIntro'
        component={TravelIntro}
        durationInFrames={300}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id='MovieTitle'
        component={MovieTitle}
        durationInFrames={360}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  )
}
