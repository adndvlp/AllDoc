---
titulo: CSV y exportación de resultados
orden: 40
busqueda:
  - CSV y exportación de resultados
  - Crear un CSV de clientes en memoria
  - Integración con análisis de datos
plantilla: curso
---

## Explicación

Se pueden exportar filas a CSV con csv.writer o COPY. Para resultados pequeños, recuperar columnas y registros desde el cursor es suficiente.

## Ejemplo [1] · Crear un CSV de clientes en memoria

```python
import csv
from io import StringIO
cur.execute("SELECT id,nombre FROM clientes ORDER BY id")
archivo = StringIO(newline="")
writer = csv.writer(archivo)
writer.writerow([col.name for col in cur.description])
writer.writerows(cur)
print(archivo.getvalue())
```

CSV no conserva automáticamente tipos ni diferencia siempre NULL de texto vacío.

### Resultado

Encabezado `id,nombre` seguido de cuatro filas con Ana, Luis, Marta y Diego.

## Para recordar

CSV no conserva automáticamente tipos ni diferencia siempre NULL de texto vacío.
