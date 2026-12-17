---
titulo: Cuerpo de la petición
orden: 10
busqueda:
  - body
  - json
  - data
  - content
  - files
plantilla: curso
---

## Explicación

El cuerpo contiene los datos enviados al servidor. HTTPX permite serializar JSON, formularios, bytes y archivos.

## Ejemplo [1] · Enviar un objeto JSON

```python probar
with demo() as c:
    r = c.post("/echo", json={"importe": 100})
    print(json.loads(r.json()["body"]))
```

Elige la opción según el formato exigido por la API.

### Resultado

`{'importe': 100}`.

## Para recordar

Elige la opción según el formato exigido por la API.
