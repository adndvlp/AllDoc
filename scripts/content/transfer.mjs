import {courseFiles} from '../lib/course-notes.mjs';
import {archive,differences} from './migrate.mjs';
import {courseModel} from './courses.mjs';
import {hash} from './files.mjs';

/** Las huellas salen del analizador anterior, nunca de los archivos a reemplazar. */
export async function transferFor(content,tool) {
  const course=[...content.defs.courses.values()].find(item=>item.tool===tool);
  if (!course) throw Error('Transferencia no declarada para '+tool);
  const original=await course.parse(await archive(tool));
  const actual=courseModel(course,content);
  const changes=differences(original,actual);
  if (changes.length) throw Error('Transferencia cancelada. '+changes[0]);
  const prior=courseFiles(course,original);
  return new Map([...prior].map(([path,data])=>[path,hash(data)]));
}
