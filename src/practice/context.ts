import {concepts, docsBasePath, type ConceptMeta} from '../content/concepts.ts';
import {isSharedConcept} from '../content/model.ts';
import type {PracticeContext, PracticeEditorContext, PracticeProfile, PracticeRegistry} from './contracts.ts';
import {datasetReference, identifier} from './guards.ts';
import {practiceRegistry} from './profiles.ts';
import {encodeWorkspaceKey} from './workspace-key.ts';
import type {ProviderRegistry} from './providers/types.ts';

function checkedKey(profile: PracticeProfile, example?: string) {
  if (!identifier(profile.id) || !identifier(profile.toolKey) || !datasetReference(profile.defaultDataset)
      || (example !== undefined && !identifier(example))) throw Error('Perfil de workspace inválido');
  const key = encodeWorkspaceKey(profile.toolKey,profile.id,profile.defaultDataset,example);
  if (!identifier(key)) throw Error('La clave de práctica excede 256 caracteres');
  return key;
}

export function workspaceKey(profile: PracticeProfile, conceptId?: string): string {
  const binding = practiceRegistry.bindingFor(profile.id);
  return checkedKey(profile,conceptId ? binding?.resolve(profile,conceptId)?.workspaceExampleId : undefined);
}

type Options = {registry: PracticeRegistry & Partial<Pick<ProviderRegistry,'bindingFor'>>; entries?: readonly ConceptMeta[]};

function createResolver({registry, entries = concepts}: Options, editing: boolean) {
  const byPath = new Map<string, Readonly<ConceptMeta>>();
  const ids = new Set<string>();
  for (const entry of entries) {
    if (ids.has(entry.id) || byPath.has(entry.slug)) throw new Error('Concepto o ruta duplicados en el contexto de práctica');
    // Una ficha compartida montada vive en la ruta de su primer montaje y nunca abre práctica.
    const coherent = isSharedConcept(entry.id) ? entry.practiceProfileId === false && entry.slug.startsWith(docsBasePath + '/' + entry.areaId + '/' + entry.topicId + '/')
      : entry.id.startsWith(entry.areaId + '/' + entry.topicId + '/') && entry.slug === docsBasePath + '/' + entry.id;
    if (!coherent) throw new Error('Metadata de concepto incoherente: ' + entry.id);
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
    const binding = registry.bindingFor?.(registered.id);
    if (!binding && (registry.bindingFor || registered.id.startsWith('v1/'))) return null;
    const resolved = binding ? binding.resolve(registered,entry.id) : {profile:registered};
    if (!resolved) return null;
    const {profile,workspaceExampleId} = resolved;
    for (const key of ['id','toolKey','runtimeId','languageId','completionId','executionLocation','availability','editorAvailability'] as const) {
      if (registered[key] !== profile[key]) throw Error('El proveedor cambió la identidad o el motor de '+registered.id);
    }
    if (registered.capabilities.network !== profile.capabilities.network || !identifier(profile.defaultExampleId)) {
      throw Error('Configuración de práctica incompatible');
    }
    const snapshot = profile === registered ? profile : Object.freeze({...profile,
      defaultDataset:Object.freeze({...profile.defaultDataset}),capabilities:Object.freeze({...profile.capabilities})});
    return Object.freeze({conceptId:entry.id,conceptSlug:entry.slug,toolKey,profile:snapshot,
      workspaceKey:checkedKey(profile,workspaceExampleId)});
  };
}

export function createPracticeContextResolver(options: Options) {
  return createResolver(options, false) as (pathname: string) => PracticeContext | null;
}

export const resolvePracticeContext = createPracticeContextResolver({registry: practiceRegistry});

export function createPracticeEditorContextResolver(options: Options) {
  return createResolver(options, true);
}
export const resolvePracticeEditorContext = createPracticeEditorContextResolver({registry: practiceRegistry});
