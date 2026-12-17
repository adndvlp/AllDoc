---
titulo: Recuperación de resultados
orden: 10
busqueda:
  - Definición
  - Leer la primera fila de una consulta
  - Recuperación de resultados
plantilla: curso
---

## Explicación

Las operaciones `fetch` consumen las filas disponibles del último resultado del cursor. Por defecto cada fila es una tupla.

## Ejemplo [1] · Leer la primera fila de una consulta

```python
cur.execute("SELECT id, nombre FROM clientes ORDER BY id")
print(cur.fetchone())
```

Los fetch no vuelven a ejecutar el SQL.

### Resultado

`(1, 'Ana')`.

## Para recordar

Los fetch no vuelven a ejecutar el SQL.
