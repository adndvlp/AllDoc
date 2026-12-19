import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdir} from 'node:fs/promises';
import {sqlConcepts} from '../src/content/notes/sql.ts';
import {pandasDataframe} from '../src/content/notes/pandas.ts';
import {practiceRegistry} from '../src/practice/profiles.ts';
import {pandasCurriculum} from '../src/content/pandas-curriculum.ts';
import {jsonCurriculum} from '../src/content/json-curriculum.ts';
import {numpyCurriculum} from '../src/content/numpy-curriculum.ts';
import {sqlite3Curriculum} from '../src/content/sqlite3-curriculum.ts';
import {openpyxlCurriculum} from '../src/content/openpyxl-curriculum.ts';
import {scipyCurriculum} from '../src/content/scipy-curriculum.ts';
import {sqlalchemyCurriculum} from '../src/content/sqlalchemy-curriculum.ts';
import {matplotlibCurriculum} from '../src/content/matplotlib-curriculum.ts';
import {seabornCurriculum} from '../src/content/seaborn-curriculum.ts';
import {excelCurriculum} from '../src/content/excel-curriculum.ts';
import {googleSheetsCurriculum} from '../src/content/google-sheets-curriculum.ts';
import {rCurriculum} from '../src/content/r-curriculum.ts';
import {requestsCurriculum} from '../src/content/requests-curriculum.ts';
import {httpxCurriculum} from '../src/content/httpx-curriculum.ts';
import {mysqlConnectorPythonCurriculum} from '../src/content/mysql-connector-python-curriculum.ts';
import {psycopgCurriculum} from '../src/content/psycopg-curriculum.ts';
import {dbtCurriculum} from '../src/content/dbt-curriculum.ts';
import {alteryxCurriculum} from '../src/content/alteryx-curriculum.ts';
import {powerQueryCurriculum} from '../src/content/power-query-curriculum.ts';
import {pysparkCurriculum} from '../src/content/pyspark-curriculum.ts';
import {airflowCurriculum} from '../src/content/airflow-curriculum.ts';
import {databricksCurriculum} from '../src/content/databricks-curriculum.ts';
import {snowflakeCurriculum} from '../src/content/snowflake-curriculum.ts';
import {powerbiCurriculum} from '../src/content/powerbi-curriculum.ts';
import {tableauCurriculum} from '../src/content/tableau-curriculum.ts';
import {rustCurriculum} from '../src/content/rust-curriculum.ts';
import {asmCurriculum} from '../src/content/asm-curriculum.ts';
import {asmArmCurriculum} from '../src/content/asm-arm-curriculum.ts';
import {cCurriculum} from '../src/content/c-curriculum.ts';
import {cppCurriculum} from '../src/content/cpp-curriculum.ts';

test('ejemplos: IDs únicos, con los ejemplos anteriores y predeterminados de cada perfil', async () => {
  const courses = [['pandas', pandasCurriculum], ['json', jsonCurriculum], ['numpy', numpyCurriculum],
    ['sqlite3', sqlite3Curriculum], ['openpyxl', openpyxlCurriculum], ['scipy', scipyCurriculum],
    ['sqlalchemy', sqlalchemyCurriculum], ['matplotlib', matplotlibCurriculum], ['seaborn', seabornCurriculum],
    ['excel', excelCurriculum], ['google-sheets', googleSheetsCurriculum], ['r', rCurriculum],
    ['requests', requestsCurriculum], ['httpx', httpxCurriculum],
    ['mysql-connector-python', mysqlConnectorPythonCurriculum], ['psycopg', psycopgCurriculum], ['dbt', dbtCurriculum], ['alteryx', alteryxCurriculum],
    ['power-query', powerQueryCurriculum], ['pyspark', pysparkCurriculum], ['airflow', airflowCurriculum],
    ['databricks', databricksCurriculum], ['snowflake', snowflakeCurriculum],
    ['powerbi', powerbiCurriculum], ['tableau', tableauCurriculum], ['rust', rustCurriculum], ['asm', asmCurriculum],
    ['asm-arm', asmArmCurriculum], ['c', cCurriculum], ['cpp', cppCurriculum]] as const;
  const groups = await Promise.all(courses.flatMap(([tool, groups]) => groups.map(async ({key}) =>
    (await import(`../src/content/notes/${tool}/${key}.ts`)).notes as {examples: {id: string}[]}[])));
  const examples = [...sqlConcepts.flatMap(note => note.examples), ...pandasDataframe.examples,
    ...groups.flatMap(notes => notes.flatMap(note => note.examples))];
  // Las fichas que pasan al contrato desde cero publican sus ejemplos en src/content/notes/v1 (G5 en adelante).
  const contract = (await readdir('src/content/notes/v1', {recursive: true})).filter(file => file.endsWith('.ts'));
  const bodies = await Promise.all(contract.map(async file =>
    Object.values((await import(`../src/content/notes/v1/${file}`)).notes as Record<string, {ejemplos: {id: string}[]}>)));
  const ids = [...examples.map(example => example.id), ...bodies.flat().flatMap(note => note.ejemplos.map(example => example.id))];
  assert.ok(ids.length >= 6208);
  assert.equal(new Set(ids).size, ids.length);
  const legacy = [
    'sql/select/todas-las-columnas', 'sql/select/columnas-concretas',
    'sql/where/condicion', 'sql/order-by/precio-ascendente',
    'sql/limit/filas-completas', 'sql/limit/nombres',
    'sql/comentarios/una-linea', 'sql/comentarios/varias-lineas',
    'pandas/dataframe/productos',
  ];
  for(const id of legacy)assert.ok(ids.includes(id));
  for (const profile of practiceRegistry.list()) {
    if (profile.id.startsWith('v1/')) {
      const provider = practiceRegistry.bindingFor(profile.id);
      assert.equal(provider?.registration.profile.defaultExampleId,profile.defaultExampleId);
      assert.equal(typeof provider?.bootstrap,'function');
    } else assert.ok(ids.includes(profile.defaultExampleId), profile.defaultExampleId);
  }
});
