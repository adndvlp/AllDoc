---
titulo: headers
orden: 20
busqueda:
  - headers
  - X-Client
plantilla: curso
---

## Explicación

Recibe un diccionario de encabezados. Los nombres HTTP no distinguen mayúsculas.

## Ejemplo [1] · Identificar la aplicación

```python probar
r = requests.get(BASE + "/echo", headers={"X-Client": "analyst"}, timeout=5)
print(r.json()["headers"]["X-Client"])
```

No incluyas secretos en encabezados de depuración.

### Resultado

analyst.

## Para recordar

No incluyas secretos en encabezados de depuración.
