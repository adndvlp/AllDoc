---
titulo: lag() y lead()
orden: 50
busqueda:
  - lag() y lead()
  - Comparar montos consecutivos
plantilla: curso
---

## Explicación

lag() lee un valor anterior; lead() uno posterior según el orden de ventana. Pueden recibir desplazamiento y valor por defecto.

## Ejemplo [1] · Comparar montos consecutivos

```python probar
w=[pedidos.c.fecha,pedidos.c.id]
ver(select(pedidos.c.id,func.lag(pedidos.c.monto).over(order_by=w).label("anterior"),func.lead(pedidos.c.monto).over(order_by=w).label("siguiente")).order_by(*w))
```

El primer LAG y último LEAD normalmente devuelven NULL.

### Resultado · Ver resultado

```text
('id', 'anterior', 'siguiente')
[(101, None, 200), (102, 100, 200), (103, 200, 50), (104, 200, 300), (105, 50, 100), (106, 300, 80), (107, 100, None)]
```

## Para recordar

El primer LAG y último LEAD normalmente devuelven NULL.
