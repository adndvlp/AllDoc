---
titulo: pytest-httpx
orden: 40
busqueda:
  - pytest
  - httpx_mock
  - fixture
plantilla: curso
---

## Explicación

Plugin de pytest que proporciona la fixture `httpx_mock` para registrar respuestas y comprobar peticiones.

## Ejemplo [1] · Probar una consulta aislada

```python
def test_pedido(httpx_mock):
    httpx_mock.add_response(url="https://ventas.example/pedidos/1", json={"id": 1})
    r = httpx.get("https://ventas.example/pedidos/1")
    assert r.json()["id"] == 1
```

Instala versiones compatibles y ejecuta la prueba con pytest. Ejecuta el archivo de prueba con pytest y pytest-httpx en Python local.

### Resultado

Una prueba aprobada al ejecutar `pytest` sobre el archivo de prueba.

## Para recordar

Instala versiones compatibles y ejecuta la prueba con pytest.

## Nota

Requiere `pytest` y `pytest-httpx`, guardar el ejemplo como `test_pedido.py` con `import httpx` al inicio.
