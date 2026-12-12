import {parseCompiledSource} from './c-notes.mjs';
import {parseRelatedNotes} from './course-notes.mjs';

function parseNote(summary, id) {
  const references = [...summary.matchAll(/^\*\*Referencia\*\* (.+)$/gm)];
  if (references.length !== 1 || !/^https:\/\/go\.dev\/\S+$/.test(references[0][1].trim())) {
    throw new Error('Referencia oficial de Go inválida en ' + id);
  }
  return {...parseRelatedNotes(summary, id), reference: references[0][1].trim()};
}

const format = {tool: 'go', label: 'Go', profiles: new Set(['go-native']), parseNote};
export const parseGoSource = markdown => parseCompiledSource(markdown, format);
