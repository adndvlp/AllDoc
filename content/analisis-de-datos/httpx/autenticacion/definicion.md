---
titulo: Autenticación
orden: 10
busqueda:
  - credenciales
  - api key
  - bearer
  - auth
plantilla: curso
---

## Explicación

La autenticación identifica al cliente frente a un servicio. HTTPX permite headers y mecanismos integrados mediante `auth`.

## Ejemplo [1] · Probar acceso autorizado

```python probar
with demo() as c:
    print(c.get("/private").status_code)
    print(c.get("/private", headers={"Authorization": "Bearer demo"}).status_code)
```

Utiliza HTTPS para enviar secretos reales.

### Resultado

`401` y `200`.

## Para recordar

Utiliza HTTPS para enviar secretos reales.
