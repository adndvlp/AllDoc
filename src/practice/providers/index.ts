import {identifier} from '../guards.ts';
import {createPracticeRegistry} from '../registry.ts';
import {encodeWorkspaceKey} from '../workspace-key.ts';
import {sqlBusiness} from './sql.ts';
import {pythonBasic} from './python.ts';
import {surfaceKeys,type GeneratedBinding,type PracticePreset,type ProviderBinding,type ProviderRegistry} from './types.ts';

export function publicRegistry(presets: readonly PracticePreset[]): ReadonlyMap<string, PracticePreset> {
  const byKey = new Map<string, PracticePreset>();
  for (const preset of presets) {
    if (![preset.key,preset.language].every(value=>typeof value==='string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value))
        || typeof preset.bind!=='function' || typeof preset.enabled!=='boolean') {
      throw Error('Configuración inválida. Comprueba la clave, el lenguaje, enabled y bind.');
    }
    if (byKey.has(preset.key)) throw Error('Configuración de práctica duplicada: '+preset.key);
    byKey.set(preset.key,{...preset,bind(toolKey,label) {
      const binding = preset.bind(toolKey,label);
      const {profile} = binding.registration;
      if (profile.toolKey !== toolKey || profile.id !== 'v1/'+toolKey+'/'+preset.key ||
          profile.languageId !== preset.language || profile.availability !== 'enabled') {
        throw Error('El perfil no coincide con la tecnología o configuración.');
      }
      if (![toolKey,label,profile.id,profile.defaultExampleId,encodeWorkspaceKey(toolKey,profile.id,profile.defaultDataset)].every(identifier)) {
        throw Error('Acorta el área, la tecnología o su título. La clave de práctica admite hasta 256 caracteres.');
      }
      // Las mismas restricciones de la aplicación también rigen en Node.
      // Crear el registro no descarga los motores ni llama a sus fábricas.
      createProviderRegistry([binding]);
      return binding;
    }});
  }
  return byKey;
}

// Único punto de alta del código de confianza visible desde Markdown.
export const publicPresets = publicRegistry([pythonBasic,sqlBusiness]);

export function bindPreset(entry: GeneratedBinding) {
  const preset = publicPresets.get(entry.preset);
  if (!preset?.enabled) throw Error('Práctica desconocida o pendiente: '+entry.preset);
  const binding = preset.bind(entry.toolKey,entry.label);
  if (binding.registration.profile.id !== entry.profileId) throw Error('ID de perfil incoherente: '+entry.profileId);
  return binding;
}

export function createProviderRegistry(bindings: readonly ProviderBinding[]): ProviderRegistry {
  const byId = new Map<string,ProviderBinding>();
  for (const binding of bindings) {
    const {profile} = binding.registration;
    const id = profile.id;
    if (byId.has(id)) throw Error('Perfil duplicado: '+id);
    for (const name of ['resolve','supported','ui','language','bootstrap','example','planRun'] as const) {
      if (typeof binding[name] !== 'function') throw Error('Falta '+name+' en el proveedor '+id);
    }
    const provider = Object.freeze({...binding,ui(ctx: Parameters<ProviderBinding['ui']>[0]) {
      const ui = binding.ui(ctx);
      if (!surfaceKeys.includes(ui.surface)) throw Error('Superficie desconocida en '+id);
      return ui;
    }});
    byId.set(id,provider);
  }
  const registry = createPracticeRegistry(bindings.map(b=>b.registration));
  return Object.freeze({...registry,bindingFor:(id:string)=>byId.get(id)});
}
