import {Audio, Video} from '@remotion/media';
import {linearTiming, springTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import voz from '../public/audio/voz-prueba.json';
import {playfair} from './fuentes';
import {Subtitulos} from './Subtitulos';


const Clip = ({archivo, titulo}: {archivo: string; titulo: string}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [8, 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Video src={staticFile(`clips/${archivo}`)} muted objectFit="cover" style={{width: '100%', height: '100%'}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div style={{fontFamily: playfair, fontWeight: 700, fontSize: 150, color: 'white', opacity}}>{titulo}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Logo = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = spring({frame: frame - 8, fps, config: {damping: 14}});
  return (
    <AbsoluteFill
      style={{
        background: 'repeating-linear-gradient(45deg,#e63946 0 70px,#d62f3c 70px 140px)',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Img src={staticFile('logos/logo-sin-fondo.png')} style={{height: 720, marginBottom: 150, transform: `scale(${scale})`}} />
    </AbsoluteFill>
  );
};

export const Prueba = () => (
  <AbsoluteFill style={{backgroundColor: 'black'}}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={80}>
        <Clip archivo="prueba-1.mp4" titulo="Tu estudio" />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 15})} />
      <TransitionSeries.Sequence durationInFrames={65}>
        <Clip archivo="prueba-2.mp4" titulo="Transiciones" />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({direction: 'from-right'})}
        timing={springTiming({durationInFrames: 15, config: {damping: 200}})}
      />
      <TransitionSeries.Sequence durationInFrames={125}>
        <Logo />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Subtitulos palabras={voz} />
    <Audio src={staticFile('audio/voz-prueba.wav')} />
  </AbsoluteFill>
);
