---
titulo: CSV a JSON
orden: 30
busqueda:
  - DictReader
  - tipos CSV
  - CSV JSON
plantilla: curso
---

## Explicación

`csv.DictReader` lee cada fila como diccionario de cadenas. Convierte los campos numéricos explícitamente antes de serializar.

## Ejemplo [1] · Convertir un CSV de ejemplo

```python probar
import csv
from io import StringIO
f = StringIO("id,monto\n101,120.5\n102,80\n")
filas = [{"id": int(r["id"]), "monto": float(r["monto"])}
         for r in csv.DictReader(f)]
print(json.dumps(filas))
```

Se recuperan tipos numéricos antes de escribir JSON.

### Resultado

`[{"id": 101, "monto": 120.5}, {"id": 102, "monto": 80.0}]`.

## Para recordar

Sin conversiones, los números se exportan como cadenas.
