export const cPracticeExampleIds = [
  'c/introduccion/compilar-ejecutar/traducir-y-ejecutar',
  'c/introduccion/identificadores/detectar-identificador-no-declarado',
  'c/tipos-datos/sizeof/medir-array',
  'c/variables-constantes/static/incrementar-contador',
  'c/operadores/condicional/elegir-menor',
  'c/salida-estandar/flujos-salida/escribir-en-ambos-flujos',
  'c/control-flujo/for/sumar-primeros-enteros',
  'c/funciones/parametros-valor/conservar-argumento',
  'c/funciones/argc-argv/leer-argumento',
  'c/punteros/indireccion/modificar-entero',
  'c/punteros/parametros-puntero/intercambiar-enteros',
  'c/arrays/longitud/contar-con-sizeof',
  'c/arrays/multidimensionales/sumar-filas',
  'c/cadenas/terminador-capacidad/medir-espacio-y-texto',
  'c/cadenas/strlen/contar-bytes-utf8',
  'c/cadenas/snprintf-sprintf/comprobar-truncamiento',
  'c/cadenas/memmove/mover-dentro-del-buffer',
  'c/entrada-estandar/stdin-eof/contar-bytes',
  'c/entrada-estandar/fgets/leer-linea',
  'c/entrada-estandar/scanf/leer-cantidad-corta',
  'c/entrada-estandar/strtol-strtoul/convertir-enteros',
  'c/entrada-estandar/validacion/validar-unidades',
  'c/entrada-estandar/entrada-truncada/descartar-excedente',
] as const;

const byConcept = new Map(cPracticeExampleIds.map(id => ['lenguajes/' + id.slice(0, id.lastIndexOf('/')), id]));
export const cPracticeExample = (conceptId: string) => byConcept.get(conceptId);
