---
titulo: Decimal
orden: 60
busqueda:
  - Decimal
  - dinero
  - precisión
plantilla: curso
---

## Explicación

`Decimal` permite representar importes decimales con precisión, pero no es serializable directamente. Puedes usar una cadena o unidades monetarias enteras según el contrato de intercambio.

## Ejemplo [1] · Preservar un importe como texto

```python probar
from decimal import Decimal
monto = Decimal("120.50")
s = json.dumps({"monto": str(monto)})
print(s, Decimal(json.loads(s)["monto"]))
```

El formato de intercambio define el importe como cadena.

### Resultado

`{"monto": "120.50"} 120.50`.

## Para recordar

Convertir a `float` puede perder precisión.
