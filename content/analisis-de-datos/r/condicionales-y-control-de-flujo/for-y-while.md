---
titulo: for y while
orden: 40
busqueda:
  - loop
  - bucle
  - iteración
plantilla: curso
---

## Explicación

`for` recorre elementos de una secuencia; `while` repite mientras se cumpla una condición.

## Ejemplo [1] · Acumular tres ventas

```r probar
total <- 0
for (x in c(100, 200, 50)) total <- total + x
total
```

Cada iteración actualiza el total.

### Resultado

`350`.

## Para recordar

Evita while sin condición de salida.
