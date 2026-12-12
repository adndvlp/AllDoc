import type {AreaId} from './areas';
import {publishedSqlMetadata} from './sql/published.ts';
import {resolveSqlDocument} from './sql/placements.ts';
import {pandasCurriculum} from './pandas-curriculum.ts';
import {jsonCurriculum} from './json-curriculum.ts';
import {numpyCurriculum} from './numpy-curriculum.ts';
import {scipyCurriculum} from './scipy-curriculum.ts';
import {matplotlibCurriculum} from './matplotlib-curriculum.ts';
import {seabornCurriculum} from './seaborn-curriculum.ts';
import {excelCurriculum} from './excel-curriculum.ts';
import {googleSheetsCurriculum} from './google-sheets-curriculum.ts';
import {rCurriculum} from './r-curriculum.ts';
import {sqlalchemyCurriculum} from './sqlalchemy-curriculum.ts';
import {sqlite3Curriculum} from './sqlite3-curriculum.ts';
import {openpyxlCurriculum} from './openpyxl-curriculum.ts';
import {requestsCurriculum} from './requests-curriculum.ts';
import {httpxCurriculum} from './httpx-curriculum.ts';
import {mysqlConnectorPythonCurriculum} from './mysql-connector-python-curriculum.ts';
import {psycopgCurriculum} from './psycopg-curriculum.ts';
import {dbtCurriculum} from './dbt-curriculum.ts';
import {alteryxCurriculum} from './alteryx-curriculum.ts';
import {powerQueryCurriculum} from './power-query-curriculum.ts';
import {pysparkCurriculum} from './pyspark-curriculum.ts';
import {airflowCurriculum} from './airflow-curriculum.ts';
import {databricksCurriculum} from './databricks-curriculum.ts';
import {snowflakeCurriculum} from './snowflake-curriculum.ts';
import {powerbiCurriculum} from './powerbi-curriculum.ts';
import {tableauCurriculum} from './tableau-curriculum.ts';
import {rustCurriculum} from './rust-curriculum.ts';
import {asmCurriculum} from './asm-curriculum.ts';
import {asmArmCurriculum} from './asm-arm-curriculum.ts';
import {cCurriculum} from './c-curriculum.ts';
import {cppCurriculum} from './cpp-curriculum.ts';
import {csharpCurriculum} from './csharp-curriculum.ts';
import {goCurriculum} from './go-curriculum.ts';
import {javaCurriculum} from './java-curriculum.ts';
import {cppPracticeExample, cppPracticePreview, cppRuntimeId} from '../practice/adapters/cpp/environment.ts';
import {csharpPracticeExample, csharpPracticePreview, csharpRuntimeId} from '../practice/adapters/csharp/environment.ts';
import {cPracticeExample} from '../practice/adapters/c/examples.ts';
import {asmRuntimeId} from '../practice/adapters/asm/environment.ts';
import {asmPracticeExample} from '../practice/adapters/asm/examples.ts';
import {asmArmPreviewExercise} from '../practice/adapters/asm-arm/environment.ts';

export const docsBasePath = '/apuntes';

export type ConceptMeta = {
  id: string;
  areaId: AreaId;
  topicId: string;
  slug: string;
  title: string;
  label: string;
  description: string;
  order: number;
  seoDescription?: string;
  docId?: string;
  aliases?: readonly string[];
  practiceProfileId?: string | false;
};

function defineConcept<const T extends Omit<ConceptMeta, 'slug'>>(definition: T) {
  return {...definition, slug: `${docsBasePath}/${definition.id}`};
}

// Metadata de navegación. Los cuerpos y las palabras clave viven en módulos separados.
const pandasDataframe = {
  id: 'analisis-de-datos/pandas/dataframe',
  title: 'DataFrame', label: 'Crear una tabla de productos',
  description: 'Un DataFrame es una tabla: columnas para cada dato y filas para cada producto.',
};
const pandasMetadata = pandasCurriculum.flatMap((group, index) => {
  const children = group.children.map(({id, label, description}) => ({
    id, label, description, title: label === 'Definición' ? group.label : label,
    practiceProfileId: 'python-pandas-comercio',
  }));
  return index === 0 ? [...children, pandasDataframe] : children;
}).map((concept, index) => defineConcept({
  ...concept, areaId: 'analisis-de-datos', topicId: 'pandas', order: index + 1,
}));

function courseMetadata<TopicId extends string, CourseArea extends AreaId>(
  topicId: TopicId, curriculum: typeof jsonCurriculum, areaId: CourseArea,
) {
  return curriculum.flatMap(group => group.children.map(concept => ({
    ...concept, title: concept.label === 'Definición' ? group.label : concept.label,
  }))).map((concept, index) => defineConcept({
    ...concept, areaId, topicId, order: index + 1,
  }));
}

const dataCourse = <TopicId extends string>(topicId: TopicId, curriculum: typeof jsonCurriculum) =>
  courseMetadata(topicId, curriculum, 'analisis-de-datos');

export const concepts = [...publishedSqlMetadata, ...pandasMetadata, ...dataCourse('excel', excelCurriculum),
  ...dataCourse('google-sheets', googleSheetsCurriculum),
  ...dataCourse('r', rCurriculum),
  ...dataCourse('openpyxl', openpyxlCurriculum),
  ...dataCourse('numpy', numpyCurriculum), ...dataCourse('scipy', scipyCurriculum),
  ...dataCourse('matplotlib', matplotlibCurriculum), ...dataCourse('seaborn', seabornCurriculum),
  ...dataCourse('sqlalchemy', sqlalchemyCurriculum), ...dataCourse('sqlite3', sqlite3Curriculum),
  ...dataCourse('json', jsonCurriculum), ...dataCourse('requests', requestsCurriculum), ...dataCourse('httpx', httpxCurriculum),
  ...dataCourse('mysql-connector-python', mysqlConnectorPythonCurriculum), ...dataCourse('psycopg', psycopgCurriculum),
  ...dataCourse('dbt', dbtCurriculum),
  ...dataCourse('alteryx', alteryxCurriculum),
  ...dataCourse('power-query', powerQueryCurriculum),
  ...dataCourse('pyspark', pysparkCurriculum),
  ...dataCourse('airflow', airflowCurriculum),
  ...dataCourse('databricks', databricksCurriculum),
  ...dataCourse('snowflake', snowflakeCurriculum),
  ...dataCourse('powerbi', powerbiCurriculum),
  ...dataCourse('tableau', tableauCurriculum),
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
] as const satisfies readonly ConceptMeta[];

export type Concept = (typeof concepts)[number];
export type ConceptId = Concept['id'];

const byId = new Map<string, ConceptMeta>(concepts.map((concept) => [concept.id, concept]));

export function getConcept(id: string): ConceptMeta | undefined {
  return byId.get(id);
}
export function getConceptByDocId(docId:string):ConceptMeta|undefined {
  const placement=resolveSqlDocument(docId);if(placement)return byId.get(placement.conceptId);
  return concepts.find(c=>(('docId' in c&&c.docId)||c.id)===docId);
}

export function getConceptsForTopic(areaId: AreaId, topicId: string): ConceptMeta[] {
  return concepts.filter((concept) => concept.areaId === areaId && concept.topicId === topicId)
    .sort((a, b) => a.order - b.order);
}
