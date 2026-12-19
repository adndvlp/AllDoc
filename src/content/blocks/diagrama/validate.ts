type Kind = 'contenedor' | 'arbol' | 'flujo';
type Raw = {tipo?: unknown; nodos?: unknown; flechas?: unknown; descripcion?: unknown};
type Node = {id: string; rotulo: string; dentro?: string};
export type Tree = {rotulo: string; hijos: Tree[]};

const segment = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const kinds: readonly Kind[] = ['contenedor', 'arbol', 'flujo'];

function readNodes(raw: unknown, kind: Kind): Node[] {
  if (!Array.isArray(raw) || !raw.length || raw.length > 16) throw Error('Escribe en nodos entre 1 y 16 nodos con id y rotulo.');
  const ids = new Set<string>();
  const nodes = raw.map((item, i) => {
    const node = item as Record<string, unknown>;
    const id = typeof node?.id === 'string' ? node.id : '';
    if (!segment.test(id) || ids.has(id)) throw Error(`El nodo ${i + 1} necesita un id único en minúsculas y con guiones.`);
    ids.add(id);
    if (!isText(node.rotulo) || node.rotulo.length > 40) throw Error(`El nodo «${id}» necesita un rótulo de hasta 40 caracteres.`);
    const extra = Object.keys(node).find(key => !['id', 'rotulo', 'dentro'].includes(key));
    if (extra) throw Error(`El nodo «${id}» tiene el campo desconocido «${extra}». Usa id, rotulo y dentro.`);
    if (node.dentro !== undefined && kind === 'flujo') throw Error(`En un flujo no se anida: quita dentro del nodo «${id}» y usa flechas.`);
    return {id, rotulo: node.rotulo.trim(), ...(node.dentro !== undefined && {dentro: String(node.dentro)})};
  });
  for (const node of nodes) {
    if (node.dentro !== undefined && !ids.has(node.dentro)) throw Error(`El nodo «${node.id}» está dentro de «${node.dentro}», que no existe.`);
    const seen = new Set([node.id]);
    for (let parent = node.dentro; parent; parent = nodes.find(other => other.id === parent)!.dentro) {
      if (seen.has(parent)) throw Error(`El nodo «${node.id}» queda dentro de sí mismo. Revisa dentro.`);
      seen.add(parent);
    }
  }
  return nodes;
}

function nest(nodes: Node[], parent?: string): Tree[] {
  return nodes.filter(node => node.dentro === parent).map(node => ({rotulo: node.rotulo, hijos: nest(nodes, node.id)}));
}

export function validate(raw: Raw) {
  const extra = Object.keys(raw).find(key => !['tipo', 'nodos', 'flechas', 'descripcion'].includes(key));
  if (extra) throw Error(`El campo «${extra}» no existe. Usa tipo, nodos, flechas y descripcion.`);
  const kind = raw.tipo as Kind;
  if (!kinds.includes(kind)) throw Error('Indica tipo: contenedor, arbol o flujo.');
  if (!isText(raw.descripcion)) throw Error('Escribe en descripcion lo que muestra el diagrama para quien no lo ve.');
  const nodes = readNodes(raw.nodos, kind);
  const label = new Map(nodes.map(node => [node.id, node.rotulo]));
  if (kind !== 'flujo') {
    if (raw.flechas !== undefined) throw Error('Las flechas solo existen en un diagrama de flujo. Usa dentro para anidar.');
    const verb = kind === 'contenedor' ? 'contiene' : 'agrupa a';
    return {tipo: kind, raices: nest(nodes), pasos: [], descripcion: raw.descripcion.trim(),
      relaciones: nodes.filter(node => node.dentro).map(node => `${label.get(node.dentro!)} ${verb} ${node.rotulo}`)};
  }
  const list = raw.flechas ?? [];
  if (!Array.isArray(list)) throw Error('Escribe en flechas una lista de [desde, hasta, rótulo].');
  const edges = list.map((item, i) => {
    if (!Array.isArray(item) || item.length < 2 || item.length > 3 || !item.every(part => typeof part === 'string')) {
      throw Error(`La flecha ${i + 1} es [desde, hasta] o [desde, hasta, rótulo].`);
    }
    const [from, to, text] = item as string[];
    for (const id of [from, to]) if (!label.has(id)) throw Error(`La flecha ${i + 1} usa el nodo «${id}», que no existe.`);
    return {from, to, rotulo: text?.trim() ?? ''};
  });
  // Cada nodo va en el paso más lejano al que llega. Un ciclo impide ordenarlos.
  const rank = new Map<string, number>();
  const visiting = new Set<string>();
  const place = (id: string): number => {
    if (rank.has(id)) return rank.get(id)!;
    if (visiting.has(id)) {
      const edge = edges.find(item => item.to === id && visiting.has(item.from))!;
      throw Error(`La flecha «${label.get(edge.from)} → ${label.get(edge.to)}» cierra un ciclo. Un flujo avanza en un solo sentido.`);
    }
    visiting.add(id);
    const value = Math.max(-1, ...edges.filter(edge => edge.to === id).map(edge => place(edge.from))) + 1;
    visiting.delete(id);
    rank.set(id, value);
    return value;
  };
  for (const node of nodes) place(node.id);
  for (const edge of edges) {
    if (rank.get(edge.to)! - rank.get(edge.from)! !== 1) {
      throw Error(`Une solo pasos consecutivos: «${label.get(edge.from)} → ${label.get(edge.to)}» salta un paso. Divide la flecha o añade el paso intermedio.`);
    }
  }
  const steps = Math.max(...rank.values()) + 1;
  const pasos = Array.from({length: steps}, (_, i) => ({
    nodos: nodes.filter(node => rank.get(node.id) === i).map(node => ({rotulo: node.rotulo})),
    entradas: edges.filter(edge => rank.get(edge.to) === i).map(edge => ({desde: label.get(edge.from)!, hasta: label.get(edge.to)!, rotulo: edge.rotulo})),
  }));
  return {tipo: kind, raices: [] as Tree[], pasos, descripcion: raw.descripcion.trim(),
    relaciones: edges.map(edge => `${label.get(edge.from)} → ${label.get(edge.to)}${edge.rotulo ? ': ' + edge.rotulo : ''}`)};
}

// La ruta lee los rótulos y la descripción, no los identificadores internos.
export function lectura(datos: ReturnType<typeof validate>): string[] {
  const walk = (trees: Tree[]): string[] => trees.flatMap(tree => [tree.rotulo, ...walk(tree.hijos)]);
  return [datos.descripcion, ...walk(datos.raices), ...datos.pasos.flatMap(step => [
    ...step.nodos.map(node => node.rotulo), ...step.entradas.map(edge => edge.rotulo)])];
}

export const visual = true;
