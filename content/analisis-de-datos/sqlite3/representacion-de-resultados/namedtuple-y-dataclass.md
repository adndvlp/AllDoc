---
titulo: namedtuple y dataclass
orden: 40
busqueda:
  - namedtuple
  - dataclass
  - clase personalizada
plantilla: curso
---

## Explicación

Una factory puede devolver objetos con atributos.

## Ejemplo [1] · Leer un cliente como objeto

```python probar
from collections import namedtuple
Cliente = namedtuple("Cliente", "id nombre")
cur = con.cursor()
cur.row_factory = lambda cur, fila: Cliente(*fila)
print(cur.execute("SELECT id, nombre FROM clientes WHERE id = 1").fetchone().nombre)
```

Una dataclass con esos mismos campos puede sustituir a Cliente.

### Resultado

`Ana`.

## Para recordar

Alinea los campos de la clase con las columnas.
