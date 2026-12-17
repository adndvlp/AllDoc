---
titulo: register_adapter()
orden: 20
busqueda:
  - register_adapter
  - Decimal
plantilla: curso
---

## Explicación

Registra una función que transforma un tipo Python a un valor compatible con SQLite.

## Ejemplo [1] · Adaptar Decimal a texto

```python probar
from decimal import Decimal
sqlite3.register_adapter(Decimal, str)
print(con.execute("SELECT ?", (Decimal("12.30"),)).fetchone())
```

Usa una columna TEXT si necesitas conservar esa representación.

### Resultado

`('12.30',)`.

## Para recordar

Devuelve un tipo SQLite admitido.

## Nota

El registro es global en el proceso; usa una sesión aislada para estas pruebas.
