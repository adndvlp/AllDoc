// Trozos del código en línea: una palabra corta con guion o una fórmula corta, como =(A1+A2)*90%,
// se marca para que no se parta en dos líneas en celular.
export function pieces(value: string): {text: string; keep: boolean}[] {
  return value.split(/(\s+)/).filter(Boolean).map(text => ({
    text, keep: (/^\S{2,24}$/.test(text) && text.includes('-')) || /^=\S{1,31}$/.test(text),
  }));
}
