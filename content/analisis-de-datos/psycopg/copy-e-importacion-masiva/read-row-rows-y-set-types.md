---
titulo: read_row, rows y set_types
orden: 50
busqueda:
  - read_row, rows y set_types
  - Exportar IDs como enteros y nombres como texto
  - COPY e importación masiva
plantilla: curso
---

## Explicación

`read_row()` obtiene una fila y `rows()` itera por las restantes. COPY TO no informa los tipos de columnas; `set_types()` permite convertirlos.

## Ejemplo [1] · Exportar IDs como enteros y nombres como texto

```python
with cur.copy("COPY (SELECT id, nombre FROM clientes ORDER BY id) TO STDOUT") as cp:
    cp.set_types(["int4", "text"])
    print(cp.read_row())
    print(list(cp.rows()))
```

El orden de tipos debe coincidir con el orden de columnas.

### Resultado

`(1, 'Ana')`, luego `[(2, 'Luis'), (3, 'Marta'), (4, 'Diego')]`.

## Para recordar

El orden de tipos debe coincidir con el orden de columnas.
