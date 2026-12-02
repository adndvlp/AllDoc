export const cPracticeExampleIds = [
  'c/introduccion/compilar-ejecutar/traducir-y-ejecutar',
  'c/introduccion/identificadores/detectar-identificador-no-declarado',
  'c/tipos-datos/sizeof/medir-array',
  'c/variables-constantes/static/incrementar-contador',
  'c/operadores/condicional/elegir-menor',
  'c/salida-estandar/flujos-salida/escribir-en-ambos-flujos',
  'c/control-flujo/for/sumar-primeros-enteros',
] as const;

const byConcept = new Map(cPracticeExampleIds.map(id => ['lenguajes/' + id.slice(0, id.lastIndexOf('/')), id]));
export const cPracticeExample = (conceptId: string) => byConcept.get(conceptId);
