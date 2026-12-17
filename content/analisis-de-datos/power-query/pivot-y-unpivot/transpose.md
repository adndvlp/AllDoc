---
titulo: Transpose
orden: 40
busqueda:
  - transponer
  - transpose
  - cambiar ejes
plantilla: curso
---

## Explicación

`Table.Transpose` intercambia filas por columnas sin usar una clave de negocio.

## Ejemplo [1] · Transponer una matriz pequeña

```powerquery
Table.Transpose(#table({"a","b"}, {{1,2},{3,4}}))
```

Los valores de una fila se convierten en columna.

### Resultado

Column1 y Column2; filas (1,3),(2,4).

## Para recordar

La primera fila puede necesitar promoción a encabezado después.
