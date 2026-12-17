---
titulo: Agregación condicional
orden: 40
busqueda:
  - SUM CASE
  - count if
  - proporciones
plantilla: curso
---

## Explicación

Se puede filtrar antes de sumar o usar una condición dentro de una agregación.

## Ejemplo [1] · Sumar solo pedidos completados

```r probar
sum(pedidos$monto[pedidos$estado == "completado"])
```

Excluye el importe cancelado de 150.

### Resultado

`750`.

## Para recordar

La condición determina el numerador, no necesariamente el denominador.
