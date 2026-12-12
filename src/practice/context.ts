import {concepts, docsBasePath, type ConceptMeta} from '../content/concepts.ts';
import type {PracticeContext, PracticeEditorContext, PracticeProfile, PracticeRegistry} from './contracts.ts';
import {datasetReference, identifier} from './guards.ts';
import {practiceRegistry} from './profiles.ts';
import {asmHelloExample, asmRuntimeId} from './adapters/asm/environment.ts';
import {asmPracticeExample} from './adapters/asm/examples.ts';
import {cDatasetForExample, cRuntimeId, isCFileDataset} from './adapters/c/environment.ts';
import {cPracticeExample, isCProjectExample} from './adapters/c/examples.ts';
import {cppPracticeExample, cppRuntimeId} from './adapters/cpp/environment.ts';
import {csharpDatasetForExample, csharpPracticeExample, csharpRuntimeId} from './adapters/csharp/environment.ts';
import {goDatasetForExample, goPracticeExample, goRuntimeId} from './adapters/go/environment.ts';
import {encodeWorkspaceKey} from './workspace-key.ts';

export function workspaceKey(profile: PracticeProfile, conceptId?: string): string {
  if (!identifier(profile.id) || !identifier(profile.toolKey) || !datasetReference(profile.defaultDataset)) throw new Error('Perfil de workspace inválido');
  // Se conserva la clave de los borradores existentes de Hello64.
  const example = !conceptId ? undefined : profile.runtimeId === cRuntimeId ? cPracticeExample(conceptId)
    : profile.runtimeId === cppRuntimeId ? cppPracticeExample(conceptId)
      : profile.runtimeId === csharpRuntimeId ? csharpPracticeExample(conceptId)
      : profile.runtimeId === asmRuntimeId ? asmPracticeExample(conceptId) : undefined;
  const recipe = profile.runtimeId === goRuntimeId ? profile.defaultExampleId : example;
  return encodeWorkspaceKey(profile.toolKey, profile.id, profile.defaultDataset, recipe === asmHelloExample ? undefined : recipe);
}

function createResolver({registry, entries = concepts}: {registry: PracticeRegistry; entries?: readonly ConceptMeta[]}, editing: boolean) {
  const byPath = new Map<string, Readonly<ConceptMeta>>();
  const ids = new Set<string>();
  for (const entry of entries) {
    if (ids.has(entry.id) || byPath.has(entry.slug)) throw new Error('Concepto o ruta duplicados en el contexto de práctica');
    if (!entry.id.startsWith(entry.areaId + '/' + entry.topicId + '/') || entry.slug !== docsBasePath + '/' + entry.id) {
      throw new Error('Metadata de concepto incoherente: ' + entry.id);
    }
    ids.add(entry.id);
    byPath.set(entry.slug, Object.freeze({...entry}));
    for(const alias of entry.aliases??[]){
      if(!alias.startsWith(docsBasePath+'/')||alias.includes('\\')||/[?#]/.test(alias)||byPath.has(alias))throw new Error('Alias de concepto inválido o duplicado: '+alias);
      byPath.set(alias,byPath.get(entry.slug)!);
    }
  }
  return (pathname: string): PracticeEditorContext | null => {
    if (!pathname.startsWith('/') || pathname.startsWith('//')) return null;
    const path = pathname.split(/[?#]/, 1)[0].replace(/\/$/, '');
    const entry = byPath.get(path);
    if (!entry || entry.practiceProfileId === false) return null;
    const toolKey = entry.areaId + '/' + entry.topicId;
    const registered = entry.practiceProfileId ? registry.get(entry.practiceProfileId) : registry.defaultForTool(toolKey);
    if (!registered || registered.toolKey !== toolKey
      || (editing ? registered.editorAvailability ?? registered.availability : registered.availability) !== 'enabled') return null;
    let profile = registered;
    if (registered.runtimeId === goRuntimeId) {
      const example = goPracticeExample(entry.id);
      if (!example) return null;
      profile = Object.freeze({...registered, defaultExampleId: example, defaultDataset: goDatasetForExample(example)});
    } else if (registered.runtimeId === cppRuntimeId || registered.runtimeId === csharpRuntimeId) {
      const example = registered.runtimeId === cppRuntimeId ? cppPracticeExample(entry.id) : csharpPracticeExample(entry.id);
      if (!example) return null;
      profile = Object.freeze({...registered, defaultExampleId: example,
        ...(registered.runtimeId === csharpRuntimeId && {defaultDataset: csharpDatasetForExample(example)})});
    } else if (registered.runtimeId === cRuntimeId) {
      const example = cPracticeExample(entry.id);
      const reference = cDatasetForExample(example);
      if (isCFileDataset(reference)) profile = Object.freeze({...registered, defaultDataset: reference});
      else if (example && isCProjectExample(example)) {
        profile = Object.freeze({...registered, defaultExampleId: example,
          capabilities: Object.freeze({...registered.capabilities, multipleFiles: true})});
      }
    }
    return Object.freeze({conceptId: entry.id, conceptSlug: entry.slug, toolKey, profile,
      workspaceKey: workspaceKey(profile, entry.id)});
  };
}

export function createPracticeContextResolver(options: {registry: PracticeRegistry; entries?: readonly ConceptMeta[]}) {
  return createResolver(options, false) as (pathname: string) => PracticeContext | null;
}

export const resolvePracticeContext = createPracticeContextResolver({registry: practiceRegistry});

export function createPracticeEditorContextResolver(options: {registry: PracticeRegistry; entries?: readonly ConceptMeta[]}) {
  return createResolver(options, true);
}
export const resolvePracticeEditorContext = createPracticeEditorContextResolver({registry: practiceRegistry});
