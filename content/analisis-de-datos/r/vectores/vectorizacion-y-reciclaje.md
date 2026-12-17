---
titulo: Vectorización y reciclaje
orden: 40
busqueda:
  - vectorizar
  - recycling
  - broadcasting
plantilla: curso
---

## Explicación

Las operaciones vectorizadas actúan elemento a elemento; los vectores cortos pueden repetirse para alcanzar la longitud del largo.

## Ejemplo [1] · Aplicar impuesto a varios importes

```r probar
c(100, 200, 300) * 1.16
```

El escalar se reutiliza para cada importe.

### Resultado

`c(116, 232, 348)` (aprox.).

## Para recordar

No confundas reciclaje con alineación por nombre.

## Nota

Si las longitudes no son múltiplos, muchas operaciones base advierten; dplyr impone reglas más estrictas.
