---
titulo: RIGHT JOIN y FULL OUTER JOIN
orden: 40
busqueda:
  - RIGHT JOIN y FULL OUTER JOIN
  - Conservar clientes invirtiendo el lado lógico
plantilla: curso
---

## Explicación

Core expresa RIGHT JOIN invirtiendo los lados de un LEFT JOIN. full=True solicita FULL OUTER JOIN.

## Ejemplo [1] · Conservar clientes invirtiendo el lado lógico

```python probar
ver(select(clientes.c.nombre,pedidos.c.id).select_from(clientes.outerjoin(pedidos)).order_by(clientes.c.id,pedidos.c.id))
```

FULL conserva ambos lados; depende del motor.

### Resultado · Ver resultado

```text
('nombre', 'id')
[('Ana', 101), ('Ana', 102), ('Luis', 103), ('Luis', 104), ('Marta', 105), ('Marta', 106), ('Noa', 107), ('Eva', None)]
```

## Para recordar

FULL conserva ambos lados; depende del motor.

## Nota

FULL se puede construir con clientes.join(pedidos, full=True). SQLite 3.39+ y PostgreSQL lo admiten; MySQL no lo admite directamente.
