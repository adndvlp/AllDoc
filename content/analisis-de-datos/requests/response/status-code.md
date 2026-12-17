---
titulo: status_code, reason y ok
orden: 20
busqueda:
  - status code
  - reason
  - ok
plantilla: curso
---

## Explicación

status_code es el número HTTP, reason su texto y ok indica código inferior a 400.

## Ejemplo [1] · Inspeccionar un 404

```python probar
r = requests.get(BASE + "/orders/999", timeout=5)
print(r.status_code, r.reason, r.ok)
```

ok no significa necesariamente 200 ni confirma éxito de negocio.

### Resultado

404 Not Found False.

## Para recordar

ok no significa necesariamente 200 ni confirma éxito de negocio.
