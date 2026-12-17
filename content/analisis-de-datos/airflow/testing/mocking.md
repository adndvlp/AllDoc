---
titulo: Mocking
orden: 30
busqueda:
  - Mocking
  - Testing y debugging
  - Simular un cliente de datos
plantilla: curso
---

## Explicación

Sustituye una dependencia externa por un objeto controlado para probar lógica sin red ni credenciales.

## Ejemplo [1] · Simular un cliente de datos

```python
# test_cliente.py, archivo independiente
from unittest.mock import Mock
def contar(cliente):
    return len(cliente.obtener())
def test_contar():
    cliente = Mock()
    cliente.obtener.return_value = [101,102]
    assert contar(cliente) == 2
    cliente.obtener.assert_called_once()
```

El mock reproduce una respuesta conocida.

### Resultado

pytest test_cliente.py pasa una prueba sin conexión externa.

## Para recordar

Prueba las decisiones de tu código, no el servicio simulado.
