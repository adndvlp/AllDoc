---
titulo: JSON
orden: 90
busqueda:
  - json.dumps
  - json.loads
  - exportar
plantilla: curso
---

## Explicación

json convierte registros Python compatibles en JSON y viceversa.

## Ejemplo [1] · Exportar un cliente

```python probar
import json
con.row_factory = sqlite3.Row
fila = con.execute("SELECT id, nombre FROM clientes WHERE id = 1").fetchone()
print(json.dumps(dict(fila), ensure_ascii=False))
```

Para fechas, Decimal o bytes se necesita una representación JSON explícita.

### Resultado

`{"id": 1, "nombre": "Ana"}`.

## Para recordar

Convierte Row a dict para conservar los nombres.
