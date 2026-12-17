---
titulo: Index() e índices compuestos
orden: 80
busqueda:
  - Index() e índices compuestos
  - Crear e inspeccionar un índice
plantilla: curso
---

## Explicación

Index declara un índice de una o varias columnas; unique=True impone unicidad.

## Ejemplo [1] · Crear e inspeccionar un índice

```python probar
idx=sa.Index("ix_pedidos_cliente_fecha",pedidos.c.cliente_id,pedidos.c.fecha)
idx.create(engine)
print([(i["name"],i["column_names"]) for i in inspect(engine).get_indexes("pedidos")])
idx.drop(engine)
```

El orden de columnas influye en qué filtros puede aprovechar el motor.

### Resultado · Ver resultado

[('ix_pedidos_cliente_fecha', ['cliente_id', 'fecha'])]

## Para recordar

El orden de columnas influye en qué filtros puede aprovechar el motor.
