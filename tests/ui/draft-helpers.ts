import {buildSync} from 'esbuild';

// El grafo real incluye validadores por proveedor y datos de versiones.
// Empaquetarlo evita mantener una copia parcial del registro en esta prueba.
export type DraftApi = typeof import('../../src/practice/indexeddb-drafts.ts') & typeof import('../../src/practice/drafts.ts') &
  typeof import('../../src/practice/sql-draft-migration.ts');
export const modules = buildSync({
  stdin:{
    contents:"export * from './src/practice/drafts.ts'; export * from './src/practice/indexeddb-drafts.ts'; export * from './src/practice/sql-draft-migration.ts';",
    resolveDir:process.cwd(),
  },
  platform:'browser',target:'es2022',bundle:true,format:'iife',globalName:'drafts',write:false,
}).outputFiles[0].text;
