---
titulo: Excel y JSON
orden: 50
busqueda:
  - Excel y JSON
  - Exportar los clientes en JSON
  - Integración con análisis de datos
plantilla: curso
---

## Explicación

Pandas puede exportar resultados a Excel o JSON; la biblioteca estándar json también permite serializar objetos compatibles.

## Ejemplo [1] · Exportar los clientes en JSON

```python
import json
from psycopg.rows import dict_row
with conn.cursor(row_factory=dict_row) as c:
    datos = c.execute("SELECT id,nombre FROM clientes ORDER BY id LIMIT 2").fetchall()
print(json.dumps(datos, ensure_ascii=False))
```

Decimal y fechas necesitan una política explícita de conversión.

### Resultado

`[{"id": 1, "nombre": "Ana"}, {"id": 2, "nombre": "Luis"}]`.

## Para recordar

Decimal y fechas necesitan una política explícita de conversión.

## Nota

Para Excel: convertir a DataFrame y usar `to_excel(..., index=False)` con openpyxl u otro motor compatible; no convertir importes a float sin revisar precisión.
