---
titulo: join() con condición explícita
orden: 20
busqueda:
  - join() con condición explícita
  - Mostrar pedidos y nombres
plantilla: curso
---

## Explicación

Pasa la tabla destino y la expresión que relaciona sus claves.

## Ejemplo [1] · Mostrar pedidos y nombres

```python probar
ver(select(pedidos.c.id,clientes.c.nombre).select_from(pedidos).join(clientes,pedidos.c.cliente_id==clientes.c.id).order_by(pedidos.c.id))
```

Elige la clave que representa la relación real.

### Resultado · Ver resultado

```text
('id', 'nombre')
[(101, 'Ana'), (102, 'Ana'), (103, 'Luis'), (104, 'Luis'), (105, 'Marta'), (106, 'Marta'), (107, 'Noa')]
```

## Para recordar

Elige la clave que representa la relación real.
