---
titulo: CSV
orden: 70
busqueda:
  - csv
  - DictReader
  - writer
  - importar exportar
plantilla: curso
---

## Explicación

csv permite convertir filas SQL en texto tabular e importar registros desde archivos.

## Ejemplo [1] · Exportar clientes a CSV

```python probar
import csv, io
archivo = io.StringIO()
writer = csv.writer(archivo, lineterminator="\n")
writer.writerow(["id", "nombre"])
writer.writerows(con.execute("SELECT id, nombre FROM clientes WHERE id <= 2 ORDER BY id"))
print(archivo.getvalue(), end="")
```

StringIO representa un archivo de texto en memoria.

### Resultado

Tres líneas: `id,nombre`, `1,Ana`, `2,Luis`.

## Para recordar

Convierte tipos antes de insertar y usa parámetros.
