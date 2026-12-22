import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Fuentes de Google (licencia abierta OFL) guardadas en public/fonts: el render no necesita internet.
const cargar = (family: string, archivo: string, weight: string) => {
  loadFont({family, url: staticFile(`fonts/${archivo}`), weight});
  return family;
};

export const montserrat = cargar('Montserrat', 'Montserrat-800.woff2', '800');
export const playfair = cargar('Playfair Display', 'PlayfairDisplay-700.woff2', '700');
export const inter = cargar('Inter', 'Inter-500.woff2', '500');
export const bebas = cargar('Bebas Neue', 'BebasNeue-400.woff2', '400');
