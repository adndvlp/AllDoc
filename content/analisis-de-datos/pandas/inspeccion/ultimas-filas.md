---
titulo: Últimas filas
orden: 80
busqueda:
  - últimas filas
  - ver los dos últimos pedidos
  - pandas inspección
plantilla: curso
---

## Explicación

tail(n) devuelve las últimas n filas en el orden actual.

## Ejemplo [1] · Ver los dos últimos pedidos

```python probar
pedidos.tail(2)[['pedido_id','monto']]
```

No significa necesariamente las más recientes si la tabla no está ordenada por fecha.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
5        106    300
6        107    150
```

## Para recordar

No significa necesariamente las más recientes si la tabla no está ordenada por fecha.
