---
titulo: Row filters y column masks
orden: 80
busqueda:
  - row filter
  - column mask
  - masking
  - RBAC
plantilla: curso
---

## Explicación

Un row filter limita las filas visibles y un column mask transforma los valores visibles para el usuario. Son controles aplicados al consultar.

## Ejemplo [1] · Restringir ventas por región

1. En una tabla de prueba registra una función de filtro que permita solo `MX` a un grupo restringido.
2. Aplica la función como row filter desde Catalog Explorer.
3. Consulta la tabla como una identidad del grupo.

### Resultado

Esa identidad ve únicamente filas permitidas; comprueba también el acceso desde otra identidad.

## Para recordar

Un filtro de filas no oculta automáticamente columnas.

## Nota

Requiere entorno compatible y permiso para administrar la tabla y función.
