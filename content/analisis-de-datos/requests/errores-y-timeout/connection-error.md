---
titulo: ConnectionError
orden: 50
busqueda:
  - connection error
  - red
plantilla: curso
---

## Explicación

Representa problemas de conexión, por ejemplo conexión rechazada o resolución fallida.

## Ejemplo [1] · Simular una conexión rechazada

```python probar
from unittest.mock import patch
with patch("requests.get", side_effect=requests.exceptions.ConnectionError):
    try:
        requests.get(BASE, timeout=5)
    except requests.exceptions.ConnectionError:
        print("Sin conexión")
```

Distingue fallo de red de respuesta HTTP.

### Resultado

Sin conexión.

## Para recordar

Distingue fallo de red de respuesta HTTP.

## Nota

Mock: prueba sin tráfico real.
