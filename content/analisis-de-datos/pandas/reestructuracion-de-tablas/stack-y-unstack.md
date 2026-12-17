---
titulo: stack y unstack
orden: 60
busqueda:
  - stack y unstack
  - convertir ventas agrupadas en matriz
  - pandas reestructuración de tablas
plantilla: curso
---

## Explicación

Mueven un nivel entre columnas e índice.

## Ejemplo [1] · Convertir ventas agrupadas en matriz

```python probar
pedidos.groupby(['cliente_id','estado'])['monto'].sum().unstack(fill_value=0)
```

stack pasa columnas a filas; unstack hace lo inverso.

### Resultado · Ver resultado en pandas 2.2.3

```text
estado      cancelado  completado
cliente_id                       
1                 150         250
2                  50         200
3                   0         500
```

## Para recordar

stack pasa columnas a filas; unstack hace lo inverso.
