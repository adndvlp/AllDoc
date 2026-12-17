---
titulo: CRUD y estructura
orden: 10
busqueda:
  - CRUD
  - DML
  - DDL
plantilla: curso
---

## Explicación

CRUD reúne crear registros, leerlos, actualizarlos y eliminarlos. SQLite usa SQL para estas operaciones; Python organiza valores y resultados.

## Ejemplo [1] · Leer el total de ventas

```python probar
print(con.execute("SELECT SUM(monto) FROM pedidos WHERE estado = ?", ("completado",)).fetchone())
```

El cálculo se realiza en SQLite.

### Resultado

`(43000,)`.

## Para recordar

Usa parámetros para los datos y transacciones para cambios relacionados.
