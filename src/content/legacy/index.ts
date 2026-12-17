import type {AreaId} from '../areas';
import {publishedSqlMetadata} from '../sql/published.ts';
import {sqlDocIdForLocation} from '../sql/placements.ts';
import {getPublishedSqlCurriculum} from '../sql/curriculum.ts';
import {rustCurriculum} from '../rust-curriculum.ts';
import {asmCurriculum} from '../asm-curriculum.ts';
import {asmArmCurriculum} from '../asm-arm-curriculum.ts';
import {cCurriculum} from '../c-curriculum.ts';
import {cppCurriculum} from '../cpp-curriculum.ts';
import {csharpCurriculum} from '../csharp-curriculum.ts';
import {goCurriculum} from '../go-curriculum.ts';
import {javaCurriculum} from '../java-curriculum.ts';
import {cppPracticeExample, cppPracticePreview, cppRuntimeId} from '../../practice/adapters/cpp/environment.ts';
import {csharpPracticeExample, csharpPracticePreview, csharpRuntimeId} from '../../practice/adapters/csharp/environment.ts';
import {cPracticeExample} from '../../practice/adapters/c/examples.ts';
import {asmRuntimeId} from '../../practice/adapters/asm/environment.ts';
import {asmPracticeExample} from '../../practice/adapters/asm/examples.ts';
import {asmArmPreviewExercise} from '../../practice/adapters/asm-arm/environment.ts';

import {docsBasePath, type ConceptMeta, type AreaDefinition, type TopicDefinition, type GroupDefinition,
  type SectionDefinition} from '../model.ts';

const topic = (id: string, label: string): TopicDefinition => ({
  kind: 'topic', id, label,
  ...(['asm','c','cpp','csharp','go','java'].includes(id) && {preferExactKeywords: true}),
  ...(['c','cpp','csharp','go','java'].includes(id) && {openActive: true}),
  ...(id === 'sql' && {multipleLocations: true}),
});
const group = (id: string, label: string, items: TopicDefinition[]): GroupDefinition => ({kind: 'group', id, label, items});

// Orden y agrupación compartidos por el catálogo y el sidebar.
const definitions: readonly AreaDefinition[] = [
  {
    id: 'analisis-de-datos', sidebarId: 'analisisDeDatos', number: '01',
    title: 'Análisis de datos', description: 'Consultar, entender y trabajar con datos.', icon: 'data',
    items: [
      group('hojas-de-calculo', 'Hojas de cálculo', [topic('excel', 'Excel'), topic('google-sheets', 'Google Sheets')]),
      topic('power-query', 'Power Query'),
      topic('sql', 'SQL'),
      group('tablas-y-archivos', 'Tablas y archivos', [topic('pandas', 'Pandas'), topic('openpyxl', 'openpyxl')]),
      group('calculo-cientifico', 'Cálculo científico', [topic('numpy', 'NumPy'), topic('scipy', 'SciPy')]),
      group('visualizacion', 'Visualización', [topic('matplotlib', 'Matplotlib'), topic('seaborn', 'Seaborn')]),
      group('conexiones-sql', 'Conexiones SQL', [
        topic('sqlalchemy', 'SQLAlchemy'), topic('sqlite3', 'sqlite3'),
        topic('mysql-connector-python', 'mysql-connector-python'), topic('psycopg', 'psycopg'),
      ]),
      group('peticiones-y-formatos', 'Peticiones y formatos', [topic('requests', 'requests'), topic('httpx', 'httpx'), topic('json', 'json')]),
      topic('r', 'R'),
      topic('powerbi', 'Power BI'),
      topic('tableau', 'Tableau'),
      group('transformacion-de-datos', 'Transformación de datos', [topic('dbt', 'dbt'), topic('alteryx', 'Alteryx')]),
      topic('pyspark', 'Apache Spark (PySpark)'),
      topic('airflow', 'Apache Airflow'),
      group('plataformas-de-datos', 'Plataformas de datos', [topic('databricks', 'Databricks'), topic('snowflake', 'Snowflake')]),
    ],
  },
  {
    id: 'desarrollo-web', sidebarId: 'desarrolloWeb', number: '02',
    title: 'Desarrollo web', description: 'Las piezas con las que construyes para la web.', icon: 'web', items: [],
  },
  {
    id: 'ia', sidebarId: 'ia', number: '03',
    title: 'IA', description: 'Ideas y herramientas de inteligencia artificial.', icon: 'ai', items: [],
  },
  {
    id:'lenguajes',sidebarId:'lenguajes',number:'04',title:'Lenguajes',
    description:'Conceptos y sintaxis para recordar y practicar.',icon:'book',
    items:[{...topic('sql','SQL'),sharedFrom:'analisis-de-datos'}, {...topic('r','R'),sharedFrom:'analisis-de-datos'},
      topic('rust', 'Rust'), topic('asm', 'ASM x86/x64'), topic('asm-arm', 'ASM ARM'), topic('c', 'C'), topic('cpp', 'C++'), topic('csharp', 'C#'), topic('go', 'Go'), topic('java', 'Java')],
  },
];

function defineConcept<const T extends Omit<ConceptMeta, 'slug'>>(definition: T) {
  return {...definition, slug: `${docsBasePath}/${definition.id}`};
}

// Metadata de navegación. Los cuerpos y las palabras clave viven en módulos separados.
const pandasDataframe = {
  id: 'analisis-de-datos/pandas/dataframe',
  title: 'DataFrame', label: 'Crear una tabla de productos',
  description: 'Un DataFrame es una tabla: columnas para cada dato y filas para cada producto.',
};
const groups = new Map<string, SectionDefinition[]>();
groups.set('analisis-de-datos/sql', getPublishedSqlCurriculum().map(({key, label, children}) => ({
  id:key, label, ids:children.map(c => c.id),
})));
// La ficha interactiva anterior conserva su URL propia y cierra el primer grupo.
const supplements = [{
  group: 'analisis-de-datos/pandas/series-y-dataframe',
  concept: defineConcept({...pandasDataframe, areaId: 'analisis-de-datos', topicId: 'pandas', order: 0}),
}];

type Curriculum = readonly {key: string; label: string; children: readonly {
  id: string; label: string; description: string;
}[]}[];

function courseMetadata<TopicId extends string, CourseArea extends AreaId>(
  topicId: TopicId, curriculum: Curriculum, areaId: CourseArea,
) {
  groups.set(areaId + '/' + topicId, curriculum.map(({key, label, children}) => ({
    id:key, label, ids:children.map(c => c.id),
  })));
  return curriculum.flatMap(group => group.children.map(concept => ({
    ...concept, title: concept.label === 'Definición' ? group.label : concept.label,
  }))).map((concept, index) => defineConcept({
    ...concept, areaId, topicId, order: index + 1,
  }));
}

const concepts: readonly ConceptMeta[] = [...publishedSqlMetadata,
  ...courseMetadata('rust', rustCurriculum, 'lenguajes'),
  ...courseMetadata('asm', asmCurriculum, 'lenguajes').map(concept => ({
    ...concept, practiceProfileId: asmPracticeExample(concept.id) ? asmRuntimeId : false as const,
  })),
  ...courseMetadata('asm-arm', asmArmCurriculum, 'lenguajes').map(concept => ({...concept,
    practiceProfileId: asmArmPreviewExercise(concept.id)?.profile.id ?? (false as const)})),
  ...courseMetadata('c', cCurriculum, 'lenguajes').map(concept => ({...concept, practiceProfileId: cPracticeExample(concept.id) ? 'c-browsercc' : false as const})),
  ...courseMetadata('cpp', cppCurriculum, 'lenguajes').map(concept => ({...concept,
    practiceProfileId: cppPracticePreview && cppPracticeExample(concept.id) ? cppRuntimeId : false as const})),
  ...courseMetadata('csharp', csharpCurriculum, 'lenguajes').map(concept => ({...concept,
    practiceProfileId: csharpPracticePreview && csharpPracticeExample(concept.id) ? csharpRuntimeId : false as const})),
  ...courseMetadata('go', goCurriculum, 'lenguajes'),
  ...courseMetadata('java', javaCurriculum, 'lenguajes'),
];

// Las rutas SQL históricas tienen una segunda página con un docId propio.
const placements = publishedSqlMetadata.map(concept => ({
  id: concept.id, areaId: 'lenguajes', docId: sqlDocIdForLocation(concept.id, 'lenguajes')!,
  path: concept.aliases![0],
}));

// Las fichas adicionales de lectura no reciben un compilador ni una receta
// implícitos. Solo se heredan los editores que admiten ejemplos libres.
const openPractice = new Map([
  ['analisis-de-datos/sql',{profileId:'sql-sqlite',language:'sql'}],
]);

export const legacy = {areas: definitions, concepts, supplements, groups, placements, openPractice};
