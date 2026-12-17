---
titulo: Batch processing
orden: 90
busqueda:
  - Batch processing
  - Cargar registros desde un generador
  - Operaciones SQL y cargas por lotes
plantilla: curso
---

## Explicación

Un lote agrupa muchas operaciones en una unidad de trabajo y evita acumular todos los registros de origen en memoria.

## Ejemplo [1] · Cargar registros desde un generador

```python
cur.execute("CREATE TEMP TABLE carga (id integer)")
cur.executemany("INSERT INTO carga VALUES (%s)", ((i,) for i in range(100)))
print(cur.rowcount)
```

Para cargas grandes, comparar executemany con COPY.

### Resultado

`100`.

## Para recordar

Para cargas grandes, comparar executemany con COPY.
