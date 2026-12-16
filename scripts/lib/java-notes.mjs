import {parseCompiledSource, prepareCompiledArchives} from './c-notes.mjs';
import {parseRelatedNotes} from './course-notes.mjs';

const referenceJava = 21;
const modes = new Set(['class', 'assert', 'classpath', 'jar', 'module', 'maven']);
const junit = 'org.junit.jupiter:junit-jupiter:5.12.2';
const qualifiedName = /^`([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)`$/;

export function javaCommandPlan(example, release = example.referenceJava) {
  const {filename, mainClass, mode = 'class', moduleName, sourceFiles = [], resultKind, args = []} = example;
  if (mode === 'maven') return [['mvn', '-B', 'test'], ['java', '-cp', 'target/classes', mainClass, ...args]];
  const flags = ['javac', '--release', String(release), '-encoding', 'UTF-8'];
  if (resultKind === 'diagnostico') flags.push('-XDrawDiagnostics');
  const project = ['classpath', 'jar', 'module'].includes(mode);
  if (project) flags.push('-d', 'out');
  if (mode === 'module') flags.push('--module-source-path', 'src');
  const compile = [...flags, filename, ...sourceFiles.map(({path}) => path)];
  if (resultKind === 'diagnostico') return [compile];
  if (mode === 'module') return [compile, ['java', '--module-path', 'out', '-m', moduleName + '/' + mainClass, ...args]];
  if (mode === 'jar') return [compile,
    ['jar', '--create', '--file', 'ejemplo.jar', '--main-class', mainClass, '-C', 'out', '.'],
    ['java', '-jar', 'ejemplo.jar', ...args]];
  if (mode === 'classpath') return [compile, ['java', '-cp', 'out', mainClass, ...args]];
  return [compile, ['java', ...(mode === 'assert' ? ['-ea'] : []), mainClass, ...args]];
}

function readExampleMetadata({fields, id, filename, commands, sourceFiles, resultKind, expected}) {
  const mainClass = qualifiedName.exec(fields.get('Clase principal') ?? '')?.[1];
  const minJava = Number(fields.get('Java mínimo'));
  const mode = fields.get('Modo') ?? 'class';
  const moduleName = qualifiedName.exec(fields.get('Módulo') ?? '')?.[1];
  if (!modes.has(mode)) throw new Error('Modo de Java incompatible en ' + id);
  const projectDir = mode === 'module' ? 'src/' + moduleName + '/' : mode === 'maven' ? 'src/main/java/'
    : ['classpath', 'jar'].includes(mode) ? 'src/' : '';
  if (!mainClass || filename !== projectDir + mainClass.replaceAll('.', '/') + '.java'
    || (!projectDir && mainClass.includes('.'))) throw new Error('Clase principal incompatible en ' + id);
  if (!Number.isInteger(minJava) || minJava < 8 || minJava > referenceJava) {
    throw new Error('Versión de Java incompatible en ' + id);
  }
  const dependencies = JSON.parse(fields.get('Dependencias') ?? 'null');
  const testCount = Number(fields.get('Pruebas esperadas'));
  if (mode === 'maven') {
    const pom = sourceFiles.find(file => file.path === 'pom.xml');
    if (minJava !== 21 || resultKind !== 'salida' || !Number.isInteger(testCount) || testCount <= 0 ||
      !Array.isArray(dependencies) || dependencies.length !== 1 || dependencies[0] !== junit ||
      !pom || !sourceFiles.some(file => /^src\/test\/java\/.+Test\.java$/.test(file.path))) {
      throw new Error('Proyecto JUnit inválido en ' + id);
    }
  } else if (!Array.isArray(dependencies) || dependencies.length || Boolean(sourceFiles.length) !== Boolean(projectDir)
    || sourceFiles.some(file => file.language !== 'java')) {
    throw new Error('Fuentes o dependencias de Java incompatibles en ' + id);
  }
  if (mode === 'module' && (!moduleName || minJava < 9 ||
    !sourceFiles.some(file => file.path === 'src/' + moduleName + '/module-info.java'))) {
    throw new Error('Descriptor de módulo inválido en ' + id);
  }
  const args = JSON.parse(fields.get('Argumentos') ?? '[]');
  if (!Array.isArray(args) || !args.every(arg => typeof arg === 'string' && /^[A-Za-z0-9_.-]+$/.test(arg))) {
    throw new Error('Argumentos de Java incompatibles en ' + id);
  }
  if (resultKind === 'diagnostico' &&
    (!Number.isInteger(expected?.line) || !/^compiler\.err\./.test(expected?.fragment ?? ''))) {
    throw new Error('Diagnóstico de compilación de Java inválido en ' + id);
  }
  const expectedCommands = javaCommandPlan({filename, mainClass, referenceJava, mode, moduleName, sourceFiles, resultKind, args})
    .map(command => command.join(' ')).join('\n');
  if (commands !== expectedCommands) throw new Error('Comando de Java incompatible en ' + id);
  return {mainClass, minJava, referenceJava, dependencies, ...(mode !== 'class' && {mode}),
    ...(moduleName && {moduleName}), ...(mode === 'maven' && {testCount})};
}

function parseNote(summary, id) {
  const references = [...summary.matchAll(/^\*\*Referencia\*\* (\S+)$/gm)];
  const official = /^(?:https:\/\/docs\.oracle\.com\/(?:en\/java\/javase\/21\/|javase\/specs\/jls\/se21\/)\S+|https:\/\/docs\.junit\.org\/5\.12\.2\/user-guide\/(?:#\S+)?)$/;
  if (references.length !== 1 || !official.test(references[0][1])) {
    throw new Error('Referencia oficial de Java inválida en ' + id);
  }
  return {...parseRelatedNotes(summary, id), reference: references[0][1]};
}

const format = {tool: 'java', label: 'Java', profiles: new Set(['java-local']),
  filenamePattern: /^`((?:src\/(?:[a-z]\w*(?:\.[a-z]\w*)+\/)?)?(?:[A-Za-z_]\w*\/)*[A-Za-z_]\w*\.java)`$/,
  readExampleMetadata, parseNote};

export const parseJavaSource = markdown => parseCompiledSource(markdown, format);
export const prepareJavaSource = markdown => prepareCompiledArchives(parseJavaSource(markdown));
