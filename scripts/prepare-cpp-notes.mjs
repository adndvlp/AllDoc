import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {emitCourse} from './lib/course-notes.mjs';
import {prepareCppSource} from './lib/cpp-notes.mjs';

const check = process.argv.includes('--check');
const aliases = new Map();
const count = await emitCourse({tool: 'cpp', component: 'Cpp', check, async parse(markdown) {
  const course = await prepareCppSource(markdown);
  aliases.set('lenguajes/cpp', course.groups[0].children[0].meta.id);
  for (const {key, children} of course.groups) aliases.set('lenguajes/cpp/' + key, children[0].meta.id);
  return course;
}});

for (const [source, target] of aliases) {
  const path = new URL(`../static/apuntes/${source}/index.html`, import.meta.url);
  const destination = '/apuntes/' + target;
  const html = `<!doctype html>
<!-- Generado desde specs/cpp.md por scripts/prepare-cpp-notes.mjs. -->
<html lang="es-MX">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>C++ · AllDoc</title>
  <link rel="canonical" href="${destination}">
  <meta http-equiv="refresh" content="0; url=${destination}">
</head>
<body>
  <main>
    <h1>C++</h1>
    <a href="${destination}">Abrir el apunte</a>
  </main>
</body>
</html>
`;
  if (check) {
    if (await readFile(path, 'utf8') !== html) throw new Error('Ruta de C++ desactualizada: ' + source);
  } else {
    await mkdir(new URL('.', path), {recursive: true});
    await writeFile(path, html);
  }
}
console.log(`C++: ${count} fichas cotejadas con specs/cpp.md.`);
