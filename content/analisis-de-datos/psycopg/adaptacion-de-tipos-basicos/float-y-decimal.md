---
titulo: float y Decimal
orden: 30
busqueda:
  - float y Decimal
  - Sumar dos valores monetarios
  - Adaptación de tipos básicos
plantilla: curso
---

## Explicación

`float` se adapta normalmente a DOUBLE PRECISION; `Decimal` a NUMERIC, apropiado para cantidades monetarias exactas.

## Ejemplo [1] · Sumar dos valores monetarios

```python
from decimal import Decimal
cur.execute("SELECT %s + %s", (Decimal("0.10"), Decimal("0.20")))
print(cur.fetchone()[0])
```

No convertir importes a float sin decidir cómo tratar la precisión.

### Resultado

`0.30` como Decimal.

## Para recordar

No convertir importes a float sin decidir cómo tratar la precisión.
