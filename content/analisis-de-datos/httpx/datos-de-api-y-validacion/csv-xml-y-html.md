---
titulo: CSV, XML y HTML
orden: 40
busqueda:
  - csv.DictReader
  - XML
  - HTML
  - BeautifulSoup
plantilla: curso
---

## Explicación

Selecciona el parser según el formato real: csv, ElementTree o una biblioteca HTML. HTTPX no analiza automáticamente estos formatos.

## Ejemplo [1] · Interpretar CSV devuelto por una API

```python probar
import csv, io
with demo() as c:
    r = c.get("/csv").raise_for_status()
    filas = list(csv.DictReader(io.StringIO(r.text)))
    print(filas[0])
```

No uses response.json() para un CSV.

### Resultado

`{'id': '1', 'importe': '800'}`.

## Para recordar

No uses response.json() para un CSV.
