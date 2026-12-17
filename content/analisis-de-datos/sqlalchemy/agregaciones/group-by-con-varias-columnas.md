---
titulo: group_by() con varias columnas
orden: 40
busqueda:
  - group_by() con varias columnas
  - Contar pedidos por país y estado
plantilla: curso
---

## Explicación

Agrupa por la combinación de columnas seleccionadas.

## Ejemplo [1] · Contar pedidos por país y estado

```python probar
ver(select(clientes.c.pais,pedidos.c.estado,func.count().label("n")).join_from(pedidos,clientes).group_by(clientes.c.pais,pedidos.c.estado).order_by(clientes.c.pais,pedidos.c.estado))
```

Una columna no agregada debe estar agrupada o ser funcionalmente dependiente según el motor.

### Resultado · Ver resultado

```text
('pais', 'estado', 'n')
[(None, 'cancelled', 1), ('ES', 'completed', 2), ('MX', 'cancelled', 1), ('MX', 'completed', 3)]
```

## Para recordar

Una columna no agregada debe estar agrupada o ser funcionalmente dependiente según el motor.
