---
titulo: datetime y date
orden: 50
busqueda:
  - datetime
  - date
  - isoformat
  - fechas
plantilla: curso
---

## Explicación

Las fechas no se serializan directamente con `json`; ISO 8601 es una representación textual habitual.

## Ejemplo [1] · Exportar y recuperar una fecha

```python probar
from datetime import date
s = json.dumps({"fecha": date(2026, 9, 14).isoformat()})
fecha = date.fromisoformat(json.loads(s)["fecha"])
print(s, fecha.year)
```

Se aplica una conversión explícita en ambos sentidos.

### Resultado

`{"fecha": "2026-09-14"} 2026`.

## Para recordar

La lectura posterior devuelve texto salvo que lo conviertas explícitamente.
