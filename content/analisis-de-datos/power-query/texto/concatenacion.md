---
titulo: Concatenación
orden: 70
busqueda:
  - concatenar
  - unir texto
  - concat
plantilla: curso
---

## Explicación

`&` une textos; `Text.Combine` une una lista con un separador.

## Ejemplo [1] · Crear etiqueta de pedido

```powerquery
"PED-" & Text.From(101)
```

El número se convierte antes de unirlo.

### Resultado

"PED-101".

## Para recordar

Convierte números a texto antes de concatenarlos.
