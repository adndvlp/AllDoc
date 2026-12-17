---
titulo: Duplicate y Reference
orden: 20
busqueda:
  - duplicar
  - referencia
  - diferencia
plantilla: curso
---

## Explicación

Duplicate copia los pasos de una consulta; Reference crea otra consulta que usa su salida.

## Ejemplo [1] · Comparar dos consultas derivadas

1. Crea una consulta BasePrueba con el literal #table({"id"},{{1},{2}})
2. Clic derecho > Duplicar y Referencia para crear dos derivadas
3. Edita BasePrueba y agrega una tercera fila {3}

La referencia cambia junto a BasePrueba; la copia mantiene sus pasos previos.

### Resultado

Referencia: 3 filas; duplicado: 2 filas.

## Para recordar

Reference depende de la consulta original; Duplicate no depende de ella automáticamente.

## Nota

Referenciar no garantiza una única lectura física del origen durante la actualización.
