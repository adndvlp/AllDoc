---
titulo: Mocking y pruebas unitarias
orden: 40
busqueda:
  - unittest.mock
  - unit test
plantilla: curso
---

## Explicación

Un mock permite probar la lógica que consume una conexión sin contactar MySQL.

## Ejemplo [1] · Probar una función de conteo

```python
from unittest.mock import MagicMock
def contar(cur):
    cur.execute("SELECT COUNT(*) FROM orders")
    return cur.fetchone()[0]
cur = MagicMock()
cur.fetchone.return_value = (5,)
assert contar(cur) == 5
cur.execute.assert_called_once_with("SELECT COUNT(*) FROM orders")
print("OK")
```

### Resultado

OK.

## Para recordar

Un mock no demuestra que el SQL sea válido en el servidor.
