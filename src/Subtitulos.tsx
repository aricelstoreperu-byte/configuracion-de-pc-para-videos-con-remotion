import {createTikTokStyleCaptions, type Caption} from '@remotion/captions';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {montserrat} from './fuentes';


export type Palabra = {text: string; start_ms: number; end_ms: number};

const MAX_LETRAS = 24;

// Convierte los tiempos de Speko al formato de Remotion y corta las líneas largas.
const aCaptions = (palabras: Palabra[]): Caption[] => {
  let letras = 0;
  return palabras.map((p, i) => {
    letras += p.text.length + 1;
    const siguiente = palabras[i + 1];
    const cortar =
      /[.!?,;:]$/.test(p.text) || (siguiente !== undefined && letras + siguiente.text.length > MAX_LETRAS);
    if (cortar) letras = 0;
    return {
      text: ` ${p.text}`,
      startMs: p.start_ms,
      endMs: p.end_ms,
      timestampMs: null,
      confidence: null,
      pageBreakAfter: cortar,
    };
  });
};

const Linea = ({page}: {page: ReturnType<typeof createTikTokStyleCaptions>['pages'][number]}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ahora = page.startMs + (frame / fps) * 1000;
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 90}}>
      <div
        style={{
          fontFamily: montserrat,
          fontWeight: 800,
          fontSize: 76,
          whiteSpace: 'pre',
          color: 'white',
          WebkitTextStroke: '14px rgba(0,0,0,0.85)',
          paintOrder: 'stroke',
        }}
      >
        {page.tokens.map((t, i) => (
          <span key={t.fromMs} style={{color: ahora >= t.fromMs && ahora < t.toMs ? '#ffd60a' : 'white'}}>
            {i === 0 ? t.text.trimStart() : t.text}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Subtitulos = ({palabras}: {palabras: Palabra[]}) => {
  const {fps} = useVideoConfig();
  const {pages} = createTikTokStyleCaptions({
    captions: aCaptions(palabras),
    combineTokensWithinMilliseconds: 3000,
  });
  return (
    <>
      {pages.map((page, i) => {
        const from = Math.round((page.startMs / 1000) * fps);
        const finMs = Math.min(pages[i + 1]?.startMs ?? Infinity, page.tokens[page.tokens.length - 1].toMs + 300);
        const dur = Math.round((finMs / 1000) * fps) - from;
        return dur > 0 ? (
          <Sequence key={page.startMs} from={from} durationInFrames={dur}>
            <Linea page={page} />
          </Sequence>
        ) : null;
      })}
    </>
  );
};
