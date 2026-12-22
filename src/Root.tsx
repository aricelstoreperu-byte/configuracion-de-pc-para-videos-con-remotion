import {Composition} from 'remotion';
import {Prueba} from './Prueba';

export const Root = () => (
  <Composition id="Prueba" component={Prueba} width={1920} height={1080} fps={30} durationInFrames={240} />
);
