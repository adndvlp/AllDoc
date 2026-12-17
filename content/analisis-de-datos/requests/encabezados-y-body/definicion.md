---
titulo: Encabezados y formatos de envío
orden: 10
busqueda:
  - headers
  - body
  - payload
plantilla: curso
---

## Explicación

headers configura los metadatos HTTP y json, data o files configuran el contenido enviado.

## Ejemplo [1] · Enviar JSON

```python probar
r = requests.post(BASE + "/orders", json={"amount": 500}, timeout=5)
print(r.json()["body"])
```

El formato debe coincidir con el contrato del servidor.

### Resultado

{'amount': 500}.

## Para recordar

El formato debe coincidir con el contrato del servidor.
