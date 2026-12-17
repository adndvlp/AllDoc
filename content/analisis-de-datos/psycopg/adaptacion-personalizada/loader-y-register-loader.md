---
titulo: Loader y register_loader
orden: 40
busqueda:
  - Loader y register_loader
  - Convertir textos a mayúsculas solo en un cursor
  - Adaptación personalizada
plantilla: curso
---

## Explicación

Un Loader transforma el valor recibido para un tipo PostgreSQL y formato determinado.

## Ejemplo [1] · Convertir textos a mayúsculas solo en un cursor

```python
from psycopg.adapt import Loader
class Mayusculas(Loader):
    def load(self, data):
        return bytes(data).decode("utf-8").upper()
cur.adapters.register_loader("text", Mayusculas)
print(cur.execute("SELECT 'ana'::text").fetchone())
```

El tipo de la columna decide qué loader se utiliza.

### Resultado

`('ANA',)`.

## Para recordar

El tipo de la columna decide qué loader se utiliza.

## Nota

El ejemplo presupone UTF-8 y modifica únicamente este cursor.
