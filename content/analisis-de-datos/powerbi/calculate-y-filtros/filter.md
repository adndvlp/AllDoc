---
titulo: FILTER
orden: 40
busqueda:
  - filter
  - tabla filtrada
plantilla: curso
---

## Explicación

Devuelve filas de una tabla que cumplen una expresión evaluada fila a fila.

## Ejemplo [1] · Sumar pedidos con importe mayor de 150

```dax
Importes grandes = SUMX(FILTER(Pedidos, Pedidos[Cantidad]*Pedidos[Precio] > 150), Pedidos[Cantidad]*Pedidos[Precio])
```

### Resultado

500 por pedidos 2 y 6.

## Para recordar

Usa filtros booleanos simples de CALCULATE cuando basten.
