import {Config} from '@remotion/cli/config';

Config.setEntryPoint('src/index.ts');
Config.setVideoImageFormat('png'); // fotogramas sin pérdida antes de codificar
Config.setCodec('h264');
Config.setCrf(14); // menor = más calidad y más peso
Config.setX264Preset('slow');
Config.setPixelFormat('yuv420p');
Config.setColorSpace('bt709');
Config.setAudioBitrate('320k');
Config.setOverwriteOutput(true);
if (process.env.NAVEGADOR) Config.setBrowserExecutable(process.env.NAVEGADOR);
