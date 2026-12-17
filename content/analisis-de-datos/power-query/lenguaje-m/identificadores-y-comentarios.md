---
titulo: Identificadores y comentarios
orden: 30
busqueda:
  - pasos con espacios
  - comentarios M
plantilla: curso
---

## Explicación

Los nombres con espacios pueden escribirse como `#"Nombre con espacios"`; `//` comenta una línea y `/* */` un bloque.

## Ejemplo [1] · Nombrar un paso con espacios

```powerquery
let
    #"Importe neto" = 100 - 10 // Descuento aplicado
in
    #"Importe neto"
```

Las comillas del identificador no crean un texto.

### Resultado

90\.

## Para recordar

M distingue mayúsculas; referencia el nombre exacto.
