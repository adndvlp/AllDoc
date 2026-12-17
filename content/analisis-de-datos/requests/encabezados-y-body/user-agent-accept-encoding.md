---
titulo: User-Agent y Accept-Encoding
orden: 40
busqueda:
  - user agent
  - gzip
  - headers
plantilla: curso
---

## Explicación

User-Agent identifica el cliente y Accept-Encoding anuncia compresiones aceptadas. Requests establece valores predeterminados.

## Ejemplo [1] · Identificar el cliente de análisis

```python probar
r = requests.get(BASE + "/echo", headers={"User-Agent": "AnalystDemo/1.0"}, timeout=5)
print(r.request.headers["User-Agent"], "Accept-Encoding" in r.request.headers)
```

No suplantes clientes para eludir restricciones.

### Resultado

AnalystDemo/1.0 True.

## Para recordar

No suplantes clientes para eludir restricciones.
