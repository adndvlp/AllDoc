import type {CompletionRequest, DatasetReference, PreparationProgress, RunRequest, RuntimeContext, RuntimeSchema} from '../contracts.ts';
import {counter, datasetReference, identifier, record, text} from '../guards.ts';
import {isRuntimeEvent} from '../protocol.ts';
import {rustFile, rustSourceBytes} from '../adapters/rust/environment.ts';
import {cFile, cRuntimeId, isCDataset, isCFileDataset} from '../adapters/c/environment.ts';
import {cppDataset, cppEnvironment, cppFile, cppPracticeExampleIds, cppRuntimeId, cppToolKey} from '../adapters/cpp/environment.ts';
import {csharpDatasetForExample, csharpEnvironment, csharpFile, csharpPracticeExampleIds, csharpRuntimeId, csharpSchemaForDataset,
  csharpSourceBytes, csharpToolKey} from '../adapters/csharp/environment.ts';
import {readCsharpInput} from '../adapters/csharp/input.ts';
import {goDatasetForExample, goEnvironment, goFile, goPracticeExampleIds, goRuntimeId, goSchema, goSourceBytes, goToolKey} from '../adapters/go/environment.ts';
import {goB6Recipe} from '../../../scripts/lib/go-b6-recipes.mjs';
import {isCProjectExample} from '../adapters/c/examples.ts';
import {readCInput} from '../../../scripts/lib/c-browser-input.mjs';
import {isCFileSeed} from '../../../scripts/lib/c-browser-files.mjs';
import {isCProject} from '../../../scripts/lib/c-browser-project.mjs';
import {asmFile, asmRuntimeId, asmSourceBytes} from '../adapters/asm/environment.ts';
import {asmArmFile, asmArmLanguage, asmArmRuntimeId, asmThumbLanguage, asmThumbRuntimeId,
  asmA64Language, asmA64RuntimeId, isAsmArmLanguage} from '../adapters/asm-arm/environment.ts';
export const BRIDGE_VERSION = 1;
export type Command = 'init' | 'run' | 'inspect' | 'reset' | 'cancel' | 'dispose' | 'complete';
export type BridgeRequest = {version: 1; session: string; id: number; command: Command; payload?: unknown};
export type BridgeReply = {version: 1; session: string; id: number} & (
  {kind: 'result'; value?: unknown} | {kind: 'failure'; message: string} | {kind: 'event'; event: unknown}
  | {kind: 'preparation'; progress: PreparationProgress});
const path = (v: unknown): v is string => identifier(v) && !v.startsWith('/') && !v.includes('\\') && v.split('/').every((part) => !!part && part !== '..' && part !== '.');
export function isRunRequest(v: unknown): v is RunRequest {
  if (!record(v) || !identifier(v.runId) || !identifier(v.workspaceId) || !counter(v.generation) || !counter(v.revision)
    || !Array.isArray(v.files) || !v.files.length || v.files.length > 64 || !path(v.entryFile)) return false;
  const files = Array.from(v.files);
  if (!files.every((f) => record(f) && path(f.path)
    && (['sql', 'python', 'excel', 'r', 'rust', 'nasm', 'c', 'cpp', 'csharp', 'go'].includes(f.languageId as string) || isAsmArmLanguage(f.languageId)) && text(f.content))
    || new Set(files.map((f) => f.path)).size !== files.length
    || new Set(files.map((f) => f.languageId)).size !== 1
    || files.reduce((size, f) => size + new TextEncoder().encode(f.content).length, 0) > 1_048_576) return false;
  const file = files.find((f) => f.path === v.entryFile);
  if (file?.languageId === 'csharp') {
    if (v.input !== undefined) {try {readCsharpInput(v.input);} catch {return false;}}
    return files.length === 1 && v.entryFile === csharpFile && v.selection === undefined
      && new TextEncoder().encode(file.content).length <= csharpSourceBytes;
  }
  if (v.input !== undefined) {
    if (file?.languageId !== 'c' && file?.languageId !== 'cpp' && file?.languageId !== 'go') return false;
    try {readCInput(v.input);} catch {return false;}
  }
  if (file?.languageId === 'rust') return files.length === 1 && v.entryFile === rustFile && v.selection === undefined
    && new TextEncoder().encode(file.content).length <= rustSourceBytes;
  if (file?.languageId === 'go') return files.length === 1 && v.entryFile === goFile && v.selection === undefined
    && new TextEncoder().encode(file.content).length <= goSourceBytes;
  if (file?.languageId === 'c') return v.entryFile === cFile && v.selection === undefined && isCProject(files);
  if (file?.languageId === 'cpp') return v.entryFile === cppFile && v.selection === undefined && isCProject(files, 'c++20');
  if (file?.languageId === 'nasm' || isAsmArmLanguage(file?.languageId)) return file && files.length === 1
    && v.entryFile === (file.languageId === 'nasm' ? asmFile : asmArmFile) && v.selection === undefined
    && new TextEncoder().encode(file.content).length <= asmSourceBytes;
  return !!file && (v.selection === undefined || (record(v.selection) && counter(v.selection.from) && counter(v.selection.to)
    && v.selection.from <= v.selection.to && v.selection.to <= file.content.length));
}
export function isRuntimeSchema(v: unknown): v is RuntimeSchema {
  return record(v) && counter(v.version) && Array.isArray(v.entities) && v.entities.length <= 200
    && Array.from(v.entities).every((e) => record(e) && identifier(e.name) && ['table', 'dataframe', 'variable'].includes(e.kind as string)
      && (e.rowCount === undefined || counter(e.rowCount)) && Array.isArray(e.columns) && e.columns.length <= 200
      && Array.from(e.columns).every((c) => record(c) && identifier(c.name) && ['text', 'integer', 'number', 'boolean', 'bigint', 'decimal', 'date', 'datetime'].includes(c.type as string)
        && (c.primaryKey===undefined||typeof c.primaryKey==='boolean'))
      && (e.foreignKeys===undefined||(Array.isArray(e.foreignKeys)&&e.foreignKeys.length<=200&&Array.from(e.foreignKeys).every(key=>record(key)&&identifier(key.table)
        &&Array.isArray(key.columns)&&key.columns.length>0&&key.columns.length<=200&&Array.from(key.columns).every(name=>identifier(name)&&(e.columns as {name:string}[]).some(column=>column.name.toLowerCase()===name.toLowerCase()))
        &&Array.isArray(key.targetColumns)&&key.targetColumns.length===key.columns.length&&Array.from(key.targetColumns).every(name=>name===null||identifier(name)))))
      && (e.preview === undefined || (record(e.preview) && isRuntimeEvent({protocolVersion: 1, runId: 'inspect', generation: 0, revision: 0, type: 'table', ...e.preview}))));
}
function isCsharpDataset(example: unknown, reference: DatasetReference | undefined, schema: unknown): boolean {
  if (!reference || typeof example !== 'string' || !csharpPracticeExampleIds.some(id => id === example)) return false;
  const expected = csharpDatasetForExample(example);
  const seed = csharpSchemaForDataset(expected);
  return reference.id === expected.id && reference.version === expected.version
    && record(schema) && schema.version === seed.version && Array.isArray(schema.entities) && schema.entities.length === seed.entities.length;
}

function isGoDataset(example: unknown, reference: DatasetReference | undefined, files: unknown) {
  if (typeof example !== 'string' || !goPracticeExampleIds.includes(example) || !reference || !isCFileSeed(files)) return false;
  const expected = goDatasetForExample(example);
  const paths = goB6Recipe(example)?.files ?? [];
  return reference.id === expected.id && reference.version === expected.version
    && paths.length === files.length && paths.every((path, index) => path === files[index].path);
}

export function isRuntimeContext(v: unknown): v is RuntimeContext {
  if (!record(v) || !record(v.profile) || !record(v.environment) || !record(v.dataset)) return false;
  const p = v.profile, e = v.environment, d = v.dataset;
  const reference = record(d.reference) && identifier(d.reference.id) && counter(d.reference.version)
    ? {id: d.reference.id, version: d.reference.version} : undefined;
  return p.availability === 'enabled' && ((p.runtimeId === 'sqlite-wasm' && p.languageId === 'sql')
    || (p.runtimeId === 'pyodide' && p.languageId === 'python')
    || (p.runtimeId === 'ironcalc' && p.languageId === 'excel')
    || (p.runtimeId === 'webr' && p.languageId === 'r')
    || (p.runtimeId === goRuntimeId && p.languageId === 'go' && p.id === goRuntimeId && p.toolKey === goToolKey
      && e.version === goEnvironment.version && record(e.runtime) && e.runtime.version === goEnvironment.runtime.version
      && isGoDataset(p.defaultExampleId, reference, d.files) && d.bootstrap === ''
      && record(d.schema) && d.schema.version === goSchema.version && Array.isArray(d.schema.entities) && !d.schema.entities.length
      && record(p.capabilities) && ['multipleFiles', 'tables', 'figures', 'preview'].every(key => (p.capabilities as Record<string, unknown>)[key] === false))
    || (p.runtimeId === cRuntimeId && p.languageId === 'c' && d.bootstrap === '' && reference !== undefined
      && isCDataset(reference) && isCFileSeed(d.files) && (isCFileDataset(reference) || !d.files.length)
      && record(p.capabilities) && p.capabilities.multipleFiles === isCProjectExample(p.defaultExampleId))
    || (p.runtimeId === cppRuntimeId && p.languageId === 'cpp' && p.id === cppRuntimeId && p.toolKey === cppToolKey
      && e.version === cppEnvironment.version && d.bootstrap === '' && reference?.id === cppDataset.id
      && reference.version === cppDataset.version && Array.isArray(d.files) && !d.files.length
      && record(p.capabilities) && p.capabilities.multipleFiles === false
      && cppPracticeExampleIds.some(id => id === p.defaultExampleId))
    || (p.runtimeId === csharpRuntimeId && p.languageId === 'csharp' && p.id === csharpRuntimeId && p.toolKey === csharpToolKey
      && e.version === csharpEnvironment.version && isCsharpDataset(p.defaultExampleId, reference, d.schema)
      && d.bootstrap === '' && Array.isArray(d.files) && !d.files.length
      && record(p.capabilities) && ['multipleFiles', 'tables', 'figures', 'preview'].every(key => (p.capabilities as Record<string, unknown>)[key] === false))
    || (((p.runtimeId === 'rust-wasip1' && p.languageId === 'rust')
      || (p.runtimeId === asmRuntimeId && p.languageId === 'nasm')
      || (p.runtimeId === asmArmRuntimeId && p.languageId === asmArmLanguage)
      || (p.runtimeId === asmThumbRuntimeId && p.languageId === asmThumbLanguage)
      || (p.runtimeId === asmA64RuntimeId && p.languageId === asmA64Language))
      && d.bootstrap === '' && Array.isArray(d.files) && !d.files.length)) && p.executionLocation === 'browser'
    && identifier(p.id) && identifier(p.label) && identifier(p.toolKey) && identifier(p.completionId) && identifier(p.defaultExampleId)
    && datasetReference(p.defaultDataset) && record(p.capabilities) && p.capabilities.network === 'none'
    && ['multipleFiles', 'tables', 'figures', 'preview'].every((k) => typeof (p.capabilities as Record<string, unknown>)[k] === 'boolean')
    && identifier(e.version) && record(e.runtime) && e.runtime.id === p.runtimeId && identifier(e.runtime.version)
    && Array.isArray(e.packages) && e.packages.length <= 64 && Array.from(e.packages).every((x) => record(x) && identifier(x.name) && identifier(x.version))
    && datasetReference(d.reference) && record(d.reference) && record(p.defaultDataset) && d.reference.id === p.defaultDataset.id && d.reference.version === p.defaultDataset.version
    && text(d.bootstrap) && isRuntimeSchema(d.schema) && Array.isArray(d.files) && d.files.length <= 64
    && Array.from(d.files).every((f) => record(f) && path(f.path) && f.bytes instanceof Uint8Array && f.bytes.byteLength <= 1_048_576);
}
export function isBridgeRequest(v: unknown, session: string): v is BridgeRequest {
  if (!record(v) || v.version !== BRIDGE_VERSION || v.session !== session || !identifier(session) || !counter(v.id)) return false;
  switch (v.command) {
    case 'init': return isRuntimeContext(v.payload);
    case 'run': return isRunRequest(v.payload);
    case 'complete': return isCompletionRequest(v.payload);
    case 'inspect': case 'reset': case 'dispose': return v.payload === undefined;
    case 'cancel': return identifier(v.payload);
    default: return false;
  }
}
export function isBridgeReply(v: unknown, session: string): v is BridgeReply {
  if (!record(v) || v.version !== BRIDGE_VERSION || v.session !== session || !identifier(session) || !counter(v.id)) return false;
  if (v.kind === 'preparation') {
    return record(v.progress) && counter(v.progress.loaded) && counter(v.progress.total)
      && v.progress.loaded <= v.progress.total && v.progress.total > 0 && v.progress.total <= 512 * 1024 ** 2;
  }
  return v.kind === 'result' || (v.kind === 'failure' && text(v.message)) || (v.kind === 'event' && isRuntimeEvent(v.event));
}

export function isCompletionRequest(v: unknown): v is CompletionRequest {
  return record(v) && identifier(v.requestId) && identifier(v.workspaceId) && counter(v.generation) && counter(v.revision)
    && path(v.file) && text(v.document) && new TextEncoder().encode(v.document).byteLength <= 1_048_576
    && counter(v.position) && v.position <= v.document.length && isRuntimeSchema(v.schema);
}
