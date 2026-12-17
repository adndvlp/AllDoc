---
titulo: Adaptadores y convertidores
orden: 10
busqueda:
  - adapter
  - converter
  - objetos
plantilla: curso
---

## Explicación

Los adaptadores transforman objetos Python para almacenarlos; los convertidores reconstruyen objetos al leer.

## Ejemplo [1] · Guardar una fecha explícitamente

```python probar
from datetime import date
fecha = date(2026, 8, 1)
print(con.execute("SELECT ?", (fecha.isoformat(),)).fetchone())
```

La conversión explícita no requiere registros globales.

### Resultado

`('2026-08-01',)`.

## Para recordar

Adaptar al escribir; convertir al leer.

## Nota

Los adaptadores y convertidores predeterminados de date y datetime están obsoletos desde Python 3.12.
