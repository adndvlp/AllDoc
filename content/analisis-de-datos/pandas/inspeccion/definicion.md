---
titulo: Inspección
orden: 10
busqueda:
  - inspección
  - qué es inspección
  - cómo usar inspección en pandas
plantilla: curso
---

## Explicación

Antes de transformar datos conviene conocer sus dimensiones, columnas, tipos y distribución.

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

Inspecciona antes de filtrar o convertir.
