import {existsSync} from 'node:fs';
import {join} from 'node:path';

// Páginas que escriben los generadores de los cursos especializados (specs/<lenguaje>.md y SQL).
// Una sola plantilla por tipo: los generadores la usan y content:generate la reconoce al recibir la página (G7).
export const coursePage = ({component, tool, group, id}) =>
  `---\nhide_table_of_contents: true\n---\n\nimport {${component}CourseCard} from '@site/src/components/${component}Notes';\nimport {notes} from '@site/src/content/notes/${tool}/${group}';\n\n<${component}CourseCard note={notes.find(note => note.id === ${JSON.stringify(id)})} />\n`;

export const sqlPage = ({group, key}) =>
  `---\nhide_table_of_contents: true\n---\n\nimport {SqlConceptCard} from '@site/src/components/SqlNotes';\nimport {notes} from '@site/src/content/notes/sql/${group}';\n\n<SqlConceptCard concept={notes.find(note => note.key === ${JSON.stringify(key)})} />\n`;

// Componente de cada lenguaje compilado, tal como lo pasa su scripts/prepare-<lenguaje>-notes.mjs.
export const courseComponents = {rust: 'Rust', asm: 'Asm', 'asm-arm': 'AsmArm', c: 'C', cpp: 'Cpp', csharp: 'Csharp', go: 'Go', java: 'Java'};

// Una ficha especializada con content/<id>.md tiene capa didáctica: su página la escribe content:generate.
// En SQL, el archivo sigue la clave grupo/ficha, como select/definicion.
export const courseLayerFile = (root, id) => join(root, 'content', id + '.md');
export const sqlLayerFile = (root, key) => join(root, 'content/analisis-de-datos/sql', key + '.md');
export const hasLayer = file => existsSync(file);
