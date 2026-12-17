---
titulo: OPTIONS
orden: 80
busqueda:
  - options
  - Allow
plantilla: curso
---

## Explicación

Consulta las opciones de comunicación del recurso; puede informar métodos permitidos.

## Ejemplo [1] · Consultar métodos permitidos

```python probar
r = requests.options(BASE + "/orders", timeout=5)
print(r.headers["Allow"])
```

No todos los servidores publican la misma información.

### Resultado

GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS.

## Para recordar

No todos los servidores publican la misma información.
