---
titulo: Nulos y reemplazo de valores
orden: 20
busqueda:
  - "null"
  - replace values
  - valores faltantes
plantilla: curso
---

## Explicación

Un nulo representa ausencia; reemplazarlo es una decisión de negocio, no equivalente automático a cero.

## Ejemplo [1] · Completar país desconocido

1. En una consulta en blanco usa `Table.ReplaceValue(Sucios, null, "Desconocido", Replacer.ReplaceValue, {"Pais"})` en Editor avanzado.

### Resultado

Id 3 muestra Desconocido; conserva cinco filas.

## Para recordar

No confundir ausencia con importe cero.
