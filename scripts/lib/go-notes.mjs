import {parseCompiledSource, prepareCompiledArchives} from './c-notes.mjs';
import {parseRelatedNotes} from './course-notes.mjs';

function parseNote(summary, id) {
  const references = [...summary.matchAll(/^\*\*Referencia\*\* (.+)$/gm)];
  if (references.length !== 1 || !/^https:\/\/go\.dev\/\S+$/.test(references[0][1].trim())) {
    throw new Error('Referencia oficial de Go inválida en ' + id);
  }
  return {...parseRelatedNotes(summary, id), reference: references[0][1].trim()};
}

const format = {tool: 'go', label: 'Go', profiles: new Set(['go-native']), parseNote};

export function parseGoSource(markdown) {
  const course = parseCompiledSource(markdown, format);
  for (const {children} of course.groups) {
    for (const {meta, body} of children) {
      const diagnostics = body.examples.filter(example => example.resultKind === 'diagnostico')
        .map(example => example.expected.fragment);
      if (diagnostics.length) meta.keywords = [...new Set([...meta.keywords, ...diagnostics])];
    }
  }
  return course;
}

export const prepareGoSource = markdown => prepareCompiledArchives(parseGoSource(markdown));
