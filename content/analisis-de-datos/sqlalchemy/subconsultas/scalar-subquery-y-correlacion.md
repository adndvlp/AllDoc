---
titulo: scalar_subquery() y correlación
orden: 30
busqueda:
  - scalar_subquery() y correlación
  - Contar pedidos por cliente sin agrupar la consulta exterior
plantilla: curso
---

## Explicación

Una subconsulta escalar produce una columna y como máximo una fila; una correlacionada hace referencia a la fila exterior. correlate() y correlate_except() controlan qué orígenes se correlacionan.

## Ejemplo [1] · Contar pedidos por cliente sin agrupar la consulta exterior

```python probar
n=select(func.count()).select_from(pedidos).where(pedidos.c.cliente_id==clientes.c.id).correlate(clientes).scalar_subquery()
ver(select(clientes.c.nombre,n.label("n")).order_by(clientes.c.id))
```

Correlacionar permite calcular un dato por fila exterior.

### Resultado · Ver resultado

```text
('nombre', 'n')
[('Ana', 2), ('Luis', 2), ('Marta', 2), ('Noa', 1), ('Eva', 0)]
```

## Para recordar

Correlacionar permite calcular un dato por fila exterior.
