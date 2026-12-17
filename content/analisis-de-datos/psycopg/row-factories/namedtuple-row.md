---
titulo: namedtuple_row
orden: 40
busqueda:
  - namedtuple_row
  - Acceder por atributo
  - Row factories
plantilla: curso
---

## Explicación

Crea tuplas nombradas que permiten acceso por posición y atributo.

## Ejemplo [1] · Acceder por atributo

```python
from psycopg.rows import namedtuple_row
with conn.cursor(row_factory=namedtuple_row) as c:
    fila = c.execute("SELECT id, nombre FROM clientes WHERE id=3").fetchone()
    print(fila.id, fila.nombre)
```

Los nombres pueden ajustarse para que sean atributos Python válidos.

### Resultado

`3 Marta`.

## Para recordar

Los nombres pueden ajustarse para que sean atributos Python válidos.
