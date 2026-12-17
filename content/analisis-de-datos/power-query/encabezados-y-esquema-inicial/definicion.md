---
titulo: Encabezados y esquema inicial
orden: 10
busqueda:
  - encabezados
  - esquema
  - importar columnas
plantilla: curso
---

## Explicación

El esquema indica nombres y tipos de columnas. Antes de transformar, identifica encabezados, filas útiles y formatos.

## Ejemplo [1] · Promover la primera fila a encabezado

```powerquery
Table.PromoteHeaders(#table({"Column1","Column2"}, {{"id","importe"},{1,100}}))
```

En interfaz: Inicio o Transformar > Usar la primera fila como encabezado.

### Resultado

Columnas id e importe; una fila (1,100).

## Para recordar

No conviertas la fila de títulos en una fila de datos.
