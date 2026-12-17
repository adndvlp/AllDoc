---
titulo: outerjoin() y filtros ON
orden: 30
busqueda:
  - outerjoin() y filtros ON
  - Contar completados incluyendo clientes sin pedidos
plantilla: curso
---

## Explicación

outerjoin() crea LEFT OUTER JOIN; añade restricciones del lado derecho en ON si quieres preservar filas sin coincidencia.

## Ejemplo [1] · Contar completados incluyendo clientes sin pedidos

```python probar
j=clientes.outerjoin(pedidos,and_(clientes.c.id==pedidos.c.cliente_id,pedidos.c.estado=="completed"))
ver(select(clientes.c.nombre,func.count(pedidos.c.id).label("n")).select_from(j).group_by(clientes.c.id,clientes.c.nombre).order_by(clientes.c.id))
```

WHERE sobre el lado derecho puede eliminar las filas conservadas.

### Resultado · Ver resultado

```text
('nombre', 'n')
[('Ana', 2), ('Luis', 1), ('Marta', 2), ('Noa', 0), ('Eva', 0)]
```

## Para recordar

WHERE sobre el lado derecho puede eliminar las filas conservadas.
