---
titulo: Reemplazar errores
orden: 30
busqueda:
  - Replace Errors
  - reemplazar error
plantilla: curso
---

## Explicación

`Table.ReplaceErrorValues` sustituye los errores de columnas específicas por un valor.

## Ejemplo [1] · Convertir importes inválidos a null

```powerquery
let T = Table.TransformColumnTypes(Importacion, {{"importe", type number}}, "es-ES") in Table.ReplaceErrorValues(T, {{"importe", null}})
```

El reemplazo se aplica después de convertir.

### Resultado

Importes 1234.5, null y 25.

## Para recordar

No confundas un dato inválido con un importe real de cero.
