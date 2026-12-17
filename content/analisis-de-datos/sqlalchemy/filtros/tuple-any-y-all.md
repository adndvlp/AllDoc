---
titulo: tuple_(), any_() y all_()
orden: 90
busqueda:
  - tuple_(), any_() y all_()
  - Filtrar pares cliente y monto
plantilla: curso
---

## Explicación

tuple_() compara combinaciones de columnas; any_() y all_() construyen comparaciones cuantificadas según soporte del motor.

## Ejemplo [1] · Filtrar pares cliente y monto

```python probar
ver(select(pedidos.c.id).where(sa.tuple_(pedidos.c.cliente_id,pedidos.c.monto).in_([(1,100),(3,300)])).order_by(pedidos.c.id))
```

ANY/ALL no son equivalentes a una lista Python de condiciones.

### Resultado · Ver resultado

```text
('id',)
[(101,), (105,)]
```

## Para recordar

ANY/ALL no son equivalentes a una lista Python de condiciones.

## Nota

tuple IN se admite en SQLite moderno, PostgreSQL y MySQL; ANY/ALL dependen del dialecto, por ejemplo PostgreSQL con arrays o subconsultas.
