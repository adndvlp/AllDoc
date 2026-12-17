---
titulo: API Key
orden: 20
busqueda:
  - X-API-Key
  - clave API
plantilla: curso
---

## Explicación

Una clave de API puede viajar en un encabezado o parámetro según el contrato. Prefiere encabezados cuando estén disponibles.

## Ejemplo [1] · Enviar una clave de prueba

```python probar
r = requests.get(BASE + "/private", headers={"X-API-Key": "demo-key"}, timeout=5)
print(r.status_code)
```

Una clave en URL puede terminar en logs.

### Resultado

200\.

## Para recordar

Una clave en URL puede terminar en logs.
