---
titulo: Importar CSV
orden: 80
busqueda:
  - csv.DictReader
  - ETL
  - carga masiva
plantilla: curso
---

## Explicación

DictReader interpreta encabezados como claves; executemany carga los registros transformados.

## Ejemplo [1] · Cargar clientes desde CSV

```python probar
import csv, io
archivo = io.StringIO("id,nombre,pais\n5,Elena,Spain\n6,Pablo,Mexico\n")
filas = ((int(r["id"]), r["nombre"], r["pais"]) for r in csv.DictReader(archivo))
con.executemany("INSERT INTO clientes VALUES (?, ?, ?)", filas)
print(con.execute("SELECT COUNT(*) FROM clientes").fetchone())
```

El generador convierte los ids antes de vincularlos.

### Resultado

`(6,)`.

## Para recordar

Los campos del CSV se leen como texto.
