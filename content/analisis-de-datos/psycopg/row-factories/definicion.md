---
titulo: Row factories
orden: 10
busqueda:
  - Definición
  - Leer un cliente como diccionario
  - Row factories
plantilla: curso
---

## Explicación

Una row factory decide cómo se convierte cada fila recuperada: tupla, diccionario, objeto u otro resultado.

## Ejemplo [1] · Leer un cliente como diccionario

```python
from psycopg.rows import dict_row
with conn.cursor(row_factory=dict_row) as c:
    print(c.execute("SELECT id, nombre FROM clientes WHERE id=1").fetchone())
```

No cambia la consulta ni los datos almacenados.

### Resultado

`{'id': 1, 'nombre': 'Ana'}`.

## Para recordar

No cambia la consulta ni los datos almacenados.
