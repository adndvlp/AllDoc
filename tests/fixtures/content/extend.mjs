import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {legacy} from '../../../src/content/legacy/index.ts';

// Se utiliza exclusivamente en las pruebas con un árbol editorial desechable.
export async function extendSample(directory) {
  const root=fileURLToPath(new URL('../../..',import.meta.url));
  if (resolve(directory)===join(root,'content')) throw Error('Indica el árbol de una copia de ensayo.');
  const sample=await readFile(join(root,'plantillas/ficha.md'),'utf8');
  const visual=await readFile(join(root,'plantillas/ficha-visual.md'),'utf8');
  for (const [key,[group]] of legacy.groups) {
    const folder=join(directory,key,group.id);
    await mkdir(folder,{recursive:true});
    // La ficha publicada k ocupa el orden 10·(k+1). Con un orden mayor que el de la última, la nueva va al final.
    const last=text=>text.replace(/^orden: 20$/m,'orden: '+(group.ids.length*10+5));
    const sql=sample.replace('### Resultado','```sql probar\nSELECT 15+15 AS total;\n```\n\n### Resultado');
    await writeFile(join(folder,'dos-precios.md'), last(key==='analisis-de-datos/sql'?sql:visual),{flag:'wx'});
  }
}
