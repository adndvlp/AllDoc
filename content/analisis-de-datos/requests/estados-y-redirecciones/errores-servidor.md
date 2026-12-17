---
titulo: 500, 502, 503 y 504
orden: 50
busqueda:
  - 500 502 503 504
  - servidor
plantilla: curso
---

## Explicación

500 error interno; 502 respuesta inválida de upstream; 503 no disponible; 504 espera agotada en gateway.

## Ejemplo [1] · Detectar un fallo de servidor

```python probar
r = requests.get(BASE + "/status/503", timeout=5)
print(r.status_code, r.ok)
```

Solo algunos fallos son transitorios.

### Resultado

503 False.

## Para recordar

Solo algunos fallos son transitorios.
