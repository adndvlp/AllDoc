---
titulo: description y Column
orden: 70
busqueda:
  - description y Column
  - Extraer nombres de columnas
  - Recuperación de resultados
plantilla: curso
---

## Explicación

`description` describe las columnas de un resultado, con nombre y tipo, entre otros metadatos.

## Ejemplo [1] · Extraer nombres de columnas

```python
cur.execute("SELECT id, nombre FROM clientes LIMIT 1")
print([col.name for col in cur.description])
```

Permite construir encabezados sin conocerlos previamente.

### Resultado

`['id', 'nombre']`.

## Para recordar

Permite construir encabezados sin conocerlos previamente.

## Nota

Es `None` cuando la operación no devuelve filas.
