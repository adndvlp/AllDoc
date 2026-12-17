---
titulo: Pruebas de integraciones HTTP
orden: 10
busqueda:
  - testing
  - mocks
  - pytest
  - assertions
plantilla: curso
---

## Explicación

Las pruebas con respuestas simuladas comprueban cómo el código procesa datos y errores sin depender de un servicio externo.

## Ejemplo [1] · Comprobar una extracción

```python probar
with demo() as c:
    r = c.get("/pedidos/1").raise_for_status()
    assert r.json()["importe"] == 800
print("OK")
```

Prueba casos exitosos, fallos y respuestas incompletas.

### Resultado

`OK`.

## Para recordar

Prueba casos exitosos, fallos y respuestas incompletas.
