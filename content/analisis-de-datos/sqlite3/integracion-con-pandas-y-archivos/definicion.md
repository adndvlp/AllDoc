---
titulo: Integración con pandas y archivos
orden: 10
busqueda:
  - ETL
  - pandas
  - CSV
  - JSON
plantilla: curso
---

## Explicación

sqlite3 permite combinar SQL con herramientas de análisis y archivos para extraer, transformar y cargar datos (ETL).

## Ejemplo [1] · Extraer ventas para Python

```python probar
filas = con.execute("SELECT cliente_id, SUM(monto) FROM pedidos WHERE estado = 'completado' GROUP BY cliente_id ORDER BY cliente_id").fetchall()
print(dict(filas))
```

La consulta reduce los datos antes de traerlos a Python.

### Resultado

`{1: 20000, 2: 15000, 3: 8000}`.

## Para recordar

SQL filtra y agrega; Python transforma y exporta.
