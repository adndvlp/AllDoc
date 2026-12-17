---
titulo: Paginación y reintentos
orden: 30
busqueda:
  - paginación
  - retry
  - rate limit
  - cursor
plantilla: curso
---

## Explicación

Muchas APIs entregan datos por páginas; la estrategia de avance depende de su contrato. `req_retry()` configura reintentos.

## Ejemplo [1] · Unir páginas simuladas

```r probar
paginas <- list(data.frame(id = 1:2), data.frame(id = 3:4))
bind_rows(paginas)
```

La unión representa páginas ya recuperadas, sin acceder a una API real.

### Resultado

Cuatro filas id 1,2,3,4.

## Para recordar

Respeta límites de solicitudes y detén el recorrido cuando no exista siguiente página.
