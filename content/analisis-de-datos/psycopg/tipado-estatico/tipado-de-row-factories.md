---
titulo: Tipado de row factories
orden: 30
busqueda:
  - Tipado de row factories
  - Recuperar un objeto tipado
  - Tipado estático
plantilla: curso
---

## Explicación

Las factories de fila pueden determinar el tipo genérico del cursor y el resultado inferido por el analizador.

## Ejemplo [1] · Recuperar un objeto tipado

```python
from dataclasses import dataclass
from psycopg.rows import class_row
@dataclass
class Cliente:
    id: int
    nombre: str
with conn.cursor(row_factory=class_row(Cliente)) as c:
    cliente = c.execute("SELECT id,nombre FROM clientes WHERE id=1").fetchone()
    if cliente is not None:
        print(cliente.nombre)
```

Usar class_row si se desea una clase de dominio con atributos tipados.

### Resultado

`Ana`.

## Para recordar

Usar class_row si se desea una clase de dominio con atributos tipados.

## Nota

Con Pydantic, una clase BaseModel compatible también puede realizar validación de sus campos; necesita la dependencia adicional.
