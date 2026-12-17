---
titulo: executemany()
orden: 30
busqueda:
  - executemany
  - insertar varias filas
  - lotes
plantilla: curso
---

## Explicación

Repite una sentencia DML parametrizada para cada conjunto de valores de un iterable.

## Ejemplo [1] · Cargar dos clientes

```python probar
con.executemany("INSERT INTO clientes VALUES (?, ?, ?)", [
    (5, "Elena", "Mexico"), (6, "Pablo", None)
])
print(con.execute("SELECT COUNT(*) FROM clientes").fetchone())
```

También acepta generadores. Las filas de RETURNING se descartan con executemany.

### Resultado

`(6,)`.

## Para recordar

Una plantilla SQL y muchos conjuntos de parámetros.
