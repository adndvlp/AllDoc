---
titulo: Deduplicación y validación
orden: 40
busqueda:
  - Deduplicación y validación
  - Detectar clientes repetidos en los pedidos
plantilla: curso
---

## Explicación

Comprueba unicidad, nulos, tipos y conteos antes de persistir resultados.

## Ejemplo [1] · Detectar clientes repetidos en los pedidos

```python probar
ver(select(pedidos.c.cliente_id,func.count().label("n")).group_by(pedidos.c.cliente_id).having(func.count()>1).order_by(pedidos.c.cliente_id))
```

Define duplicado con una clave de negocio; no borres por coincidencia accidental.

### Resultado · Ver resultado

```text
('cliente_id', 'n')
[(1, 2), (2, 2), (3, 2)]
```

## Para recordar

Define duplicado con una clave de negocio; no borres por coincidencia accidental.

## Nota

Los clientes repetidos aquí son válidos; solo muestra la técnica de detección.
