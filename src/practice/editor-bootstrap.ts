import type {PracticeEditorContext} from './contracts.ts';
import {practiceRegistry} from './profiles.ts';
import type {ProviderRegistry} from './providers/types.ts';

export {productsDataset as editorDataset} from './datasets/rows/products.ts';

export async function bootstrapForEditing(context: PracticeEditorContext, registry: ProviderRegistry = practiceRegistry) {
  const binding = registry.bindingFor(context.profile.id);
  if (!binding || binding.registration.profile.toolKey !== context.toolKey) throw Error('Proveedor de práctica desconocido');
  const initial = await binding.bootstrap(context);
  return {...initial, schema: initial.schema ?? {version:0, entities:[]}};
}

export async function editorBootstrap(context: PracticeEditorContext, registry: ProviderRegistry = practiceRegistry) {
  const seed = await bootstrapForEditing(context,registry);
  if (!seed.environment) throw Error('Falta el manifiesto del entorno');
  return {...seed,environment:seed.environment};
}
