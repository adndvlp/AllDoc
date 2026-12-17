---
titulo: Mock de respuesta y excepciones
orden: 40
busqueda:
  - patch
  - side_effect
  - mock response
plantilla: curso
---

## Explicación

unittest.mock permite devolver valores controlados o lanzar excepciones para probar rutas de éxito y fallo.

## Ejemplo [1] · Probar un timeout sin red

```python probar
from unittest.mock import patch
with patch("requests.get", side_effect=requests.exceptions.Timeout):
    try:
        requests.get(BASE, timeout=5)
    except requests.exceptions.Timeout:
        print("Revisar timeout")
```

Parchea donde el código busca el objeto.

### Resultado

Revisar timeout.

## Para recordar

Parchea donde el código busca el objeto.
