import {parseCompiledSource} from './c-notes.mjs';
import {parseRelatedNotes} from './course-notes.mjs';

const referenceJava = 21;

function readExampleMetadata({fields, id, filename, commands, sourceFiles}) {
  const mainClass = /^`([A-Za-z_]\w*)`$/.exec(fields.get('Clase principal') ?? '')?.[1];
  const minJava = Number(fields.get('Java mínimo'));
  if (!mainClass || filename !== mainClass + '.java') throw new Error('Clase principal incompatible en ' + id);
  if (!Number.isInteger(minJava) || minJava < 8 || minJava > referenceJava) {
    throw new Error('Versión de Java incompatible en ' + id);
  }
  if (!/^\[\s*\]$/.test(fields.get('Dependencias') ?? '') || sourceFiles.length) {
    throw new Error('La receta debe ser un archivo Java autocontenido en ' + id);
  }
  const expectedCommands = `javac --release ${referenceJava} -encoding UTF-8 ${filename}\njava ${mainClass}`;
  if (commands !== expectedCommands || fields.has('Argumentos')) throw new Error('Comando de Java incompatible en ' + id);
  return {mainClass, minJava, referenceJava, dependencies: []};
}

function parseNote(summary, id) {
  const references = [...summary.matchAll(/^\*\*Referencia\*\* (\S+)$/gm)];
  if (references.length !== 1 || !/^https:\/\/docs\.oracle\.com\/(?:en\/java\/javase\/21\/|javase\/specs\/jls\/se21\/)\S+$/.test(references[0][1])) {
    throw new Error('Referencia oficial de Java inválida en ' + id);
  }
  return {...parseRelatedNotes(summary, id), reference: references[0][1]};
}

const format = {tool: 'java', label: 'Java', profiles: new Set(['java-local']),
  filenamePattern: /^`([A-Za-z_]\w*\.java)`$/, readExampleMetadata, parseNote};

export const parseJavaSource = markdown => parseCompiledSource(markdown, format);
