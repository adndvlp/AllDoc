---
titulo: Álgebra matricial
orden: 40
busqueda:
  - producto matricial
  - transponer
plantilla: curso
---

## Explicación

`*` multiplica elemento a elemento y `%*%` realiza producto matricial; `t()` transpone.

## Ejemplo [1] · Calcular un total ponderado

```r probar
matrix(c(2, 3), nrow = 1) %*% matrix(c(10, 20), ncol = 1)
```

Multiplica cantidades por precios y suma.

### Resultado

Matriz 1×1 con `80`.

## Para recordar

Las dimensiones internas deben coincidir para `%*%`.
