---
titulo: Duplicación por join
orden: 80
busqueda:
  - fanout
  - duplicados
  - total inflado
plantilla: curso
---

## Explicación

Un join a una tabla con varias filas por clave puede multiplicar valores agregados.

## Ejemplo [1] · Detectar metas repetidas

1. Une ventas a metas por Region y mes de Fecha (crear cálculo de join con DATETRUNC si se admite)
2. suma Meta.

### Resultado

La suma física es 2700, no la meta original 1800, porque se repite en líneas del mismo mes y región.

## Para recordar

No sumes medidas repetidas de una tabla de mayor granularidad.

## Nota

Conserva fuentes separadas o preagrega; verifica claves y tipos.
