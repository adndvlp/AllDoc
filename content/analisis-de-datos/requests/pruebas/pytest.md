---
titulo: pytest y asserts
orden: 60
busqueda:
  - pytest
  - assert
  - pruebas unitarias
plantilla: curso
---

## Explicación

pytest ejecuta funciones de prueba y muestra fallos de aserciones. También puedes usar assert en scripts sencillos.

## Ejemplo [1] · Comprobar la estructura de un pedido

```python probar
from unittest.mock import patch
def test_order():
    with patch("requests.get") as get:
        get.return_value.json.return_value = {"id": 101}
        assert requests.get(BASE, timeout=5).json()["id"] == 101
test_order()
```

Comprueba contenido y errores, no solo el código HTTP.

### Resultado

Sin excepción; para pytest, guarda como test_orders.py y ejecuta pytest.

## Para recordar

Comprueba contenido y errores, no solo el código HTTP.
