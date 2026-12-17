---
titulo: head y tail
orden: 20
busqueda:
  - head y tail
  - ver los primeros dos pedidos
  - pandas inspección
plantilla: curso
---

## Explicación

Devuelven las primeras o últimas n filas sin modificar la tabla.

## Ejemplo [1] · Ver los primeros dos pedidos

```python probar
pedidos.head(2)
```

head = inicio; tail = final.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  cliente_id      fecha  monto      estado   canal
0        101           1 2026-02-01    100  completado     web
1        102           2 2026-02-01    200  completado  tienda
```

## Para recordar

head = inicio; tail = final.
