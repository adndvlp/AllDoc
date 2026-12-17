import type {ProviderBinding} from './providers/types.ts';

/** Compatibilidad con los consumidores que solo necesitan resaltado, sin sesión. */
export async function editorLanguage(language: string,...args: Parameters<ProviderBinding['language']>) {
  const {languages} = await import('./providers/languages.ts');
  return languages[language]?.(...args) ?? [];
}
