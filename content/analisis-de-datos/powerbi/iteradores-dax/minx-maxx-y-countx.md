---
titulo: MINX, MAXX y COUNTX
orden: 40
busqueda:
  - minx
  - maxx
  - countx
plantilla: curso
---

## Explicación

Calculan extremos o recuento de valores evaluados en una expresión de fila.

## Ejemplo [1] · Obtener importes extremos

```dax
Menor importe = MINX(Pedidos, Pedidos[Cantidad]*Pedidos[Precio])
Mayor importe = MAXX(Pedidos, Pedidos[Cantidad]*Pedidos[Precio])
```

### Resultado

50 y 300.

## Para recordar

Elige la función X cuando no existe una columna directa.

## Nota

Crea las medidas por separado; COUNTX(Pedidos, Pedidos[Envio]) devolvería 7.
