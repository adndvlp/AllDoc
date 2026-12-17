---
titulo: Pruebas y depuración
orden: 10
busqueda:
  - mock
  - testing
  - debugging
plantilla: curso
---

## Explicación

Las pruebas con mocks sustituyen la comunicación real para verificar el comportamiento de una función. La depuración inspecciona la petición y respuesta.

## Ejemplo [1] · Simular un estado HTTP

```python probar
from unittest.mock import patch
with patch("requests.get") as get:
    get.return_value.status_code = 200
    print(requests.get(BASE, timeout=5).status_code)
```

Una prueba simulada no confirma disponibilidad de una API real.

### Resultado

200; sin tráfico.

## Para recordar

Una prueba simulada no confirma disponibilidad de una API real.
