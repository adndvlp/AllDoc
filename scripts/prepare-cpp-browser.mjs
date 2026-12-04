import {prepareCAssets} from './lib/c-browser-assets.mjs';
import {stageCppProbe} from './lib/cpp-probe-stage.mjs';

const [app = 'http://127.0.0.1:4173', runtime = 'http://localhost:4174', ...rest] = process.argv.slice(2);
if (rest.length) throw new Error('Usa los orígenes de la página y del runtime, en ese orden');
const manifest = await prepareCAssets('c++20');
await stageCppProbe(app, runtime);
const bytes = manifest.assets.reduce((total, asset) => total + asset.compressedBytes, 0);
console.log('C++20 preparado: ' + (bytes / 1024 ** 2).toFixed(2) + ' MiB comprimidos.');
