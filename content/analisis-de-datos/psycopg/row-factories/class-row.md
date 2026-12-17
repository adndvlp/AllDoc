---
titulo: class_row
orden: 60
busqueda:
  - class_row
  - Crear objetos Cliente
  - Row factories
plantilla: curso
---

## Explicación

Crea instancias de una clase pasando las columnas como argumentos nombrados.

## Ejemplo [1] · Crear objetos Cliente

```python
from dataclasses import dataclass
from psycopg.rows import class_row
@dataclass
class Cliente:
    id: int
    nombre: str
with conn.cursor(row_factory=class_row(Cliente)) as c:
    print(c.execute("SELECT id, nombre FROM clientes WHERE id=1").fetchone())
```

Los nombres de columnas deben coincidir con los argumentos de la clase.

### Resultado

`Cliente(id=1, nombre='Ana')`.

## Para recordar

Los nombres de columnas deben coincidir con los argumentos de la clase.
