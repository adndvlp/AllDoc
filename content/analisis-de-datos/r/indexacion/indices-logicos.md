---
titulo: Índices lógicos
orden: 30
busqueda:
  - máscara
  - boolean indexing
  - subset
plantilla: curso
---

## Explicación

Un vector lógico selecciona las posiciones TRUE; NA puede producir una posición faltante.

## Ejemplo [1] · Seleccionar importes grandes

```r probar
x <- c(100, 200, 300)
x[x >= 200]
```

La comparación construye la máscara.

### Resultado

`c(200, 300)`.

## Para recordar

Filtra NA explícitamente cuando sea necesario.
