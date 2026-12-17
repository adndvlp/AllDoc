---
titulo: first y last
orden: 120
busqueda:
  - first y last
  - comparar primer y último monto por cliente
  - pandas agrupaciones
plantilla: curso
---

## Explicación

Obtienen el primer o último valor no nulo de cada columna dentro del grupo.

## Ejemplo [1] · Comparar primer y último monto por cliente

```python probar
pedidos.sort_values(['fecha','pedido_id']).groupby('cliente_id')['monto'].agg(['first','last'])
```

Pueden seleccionar valores de distintas filas; usa nth si necesitas una fila completa.

### Resultado · Ver resultado en pandas 2.2.3

```text
            first  last
cliente_id             
1             100   150
2             200    50
3             200   300
```

## Para recordar

Pueden seleccionar valores de distintas filas; usa nth si necesitas una fila completa.
