---
titulo: VertiPaq y cardinalidad
orden: 20
busqueda:
  - vertipaq
  - compression
  - cardinality
plantilla: curso
---

## Explicación

VertiPaq almacena datos Import en columnas comprimidas. Muchas combinaciones únicas y columnas innecesarias pueden aumentar tamaño.

## Ejemplo [1] · Reducir datos no utilizados

1. En copia del modelo elimina una columna de texto de alta cardinalidad no usada, verificando dependencias.
2. Compara tamaño guardado y memoria con herramienta compatible.

### Resultado

El tamaño puede reducirse; no se promete una reducción medible con ocho filas.

## Para recordar

Reduce columnas y cardinalidad sin perder significado.
