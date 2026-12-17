---
titulo: requests-mock y responses
orden: 50
busqueda:
  - requests-mock
  - responses
plantilla: curso
---

## Explicación

Estas bibliotecas externas interceptan peticiones Requests y permiten simular respuestas con URL, código y contenido definidos.

## Ejemplo [1] · Simular una API con requests-mock

```python
import requests_mock
with requests_mock.Mocker() as m:
    m.get(BASE + "/orders/101", json={"id": 101})
    print(requests.get(BASE + "/orders/101", timeout=5).json())
```

No son dependencias obligatorias de Requests. Instala requests-mock para ejecutarlo en Python local.

### Resultado

{'id': 101}; sin servidor.

## Para recordar

No son dependencias obligatorias de Requests.

## Nota

Instala requests-mock para este ejemplo. responses es otra opción equivalente de propósito.
