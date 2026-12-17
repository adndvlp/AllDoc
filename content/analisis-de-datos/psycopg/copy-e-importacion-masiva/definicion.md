---
titulo: COPY e importación masiva
orden: 10
busqueda:
  - Definición
  - Copiar dos filas a una tabla temporal
  - COPY e importación masiva
plantilla: curso
---

## Explicación

`COPY` transfiere datos entre PostgreSQL y Python con menos sobrecarga que muchas instrucciones INSERT. `cursor.copy()` abre el flujo de transferencia.

## Ejemplo [1] · Copiar dos filas a una tabla temporal

```python
cur.execute("CREATE TEMP TABLE carga_copy (id int, nombre text)")
with cur.copy("COPY carga_copy FROM STDIN") as cp:
    cp.write_row((1,"Ana"))
    cp.write_row((2,"Luis"))
print(cur.execute("SELECT * FROM carga_copy ORDER BY id").fetchall())
```

COPY FROM STDIN importa; COPY TO STDOUT exporta.

### Resultado

`[(1, 'Ana'), (2, 'Luis')]`.

## Para recordar

COPY FROM STDIN importa; COPY TO STDOUT exporta.
