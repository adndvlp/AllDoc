---
titulo: Longitud y extracción
orden: 50
busqueda:
  - length
  - substring
  - izquierda derecha
plantilla: curso
---

## Explicación

`Text.Length`, `Text.Start`, `Text.End` y `Text.Middle` miden o extraen caracteres.

## Ejemplo [1] · Extraer el número del código

```powerquery
Text.Middle("PED-101", 4, 3)
```

Comienza después de PED-.

### Resultado

"101".

## Para recordar

La posición de Text.Middle empieza en cero.
