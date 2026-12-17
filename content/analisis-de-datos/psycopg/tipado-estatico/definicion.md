---
titulo: Tipado estático
orden: 10
busqueda:
  - Definición
  - Anotar una conexión que devuelve tuplas
  - Tipado estático
plantilla: curso
---

## Explicación

Psycopg ofrece anotaciones y genéricos para que herramientas como mypy o Pyright puedan comprobar los tipos de conexiones, cursores y filas.

## Ejemplo [1] · Anotar una conexión que devuelve tuplas

```python
from psycopg import Connection
from typing import Any
def total(c: Connection[tuple[Any, ...]]) -> int:
    fila = c.execute("SELECT COUNT(*) FROM pedidos").fetchone()
    assert fila is not None
    return int(fila[0])
print(total(conn))
```

Las anotaciones no validan datos en tiempo de ejecución por sí solas.

### Resultado

`5`.

## Para recordar

Las anotaciones no validan datos en tiempo de ejecución por sí solas.
