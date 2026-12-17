---
titulo: max_redirects
orden: 40
busqueda:
  - bucle redirect
  - TooManyRedirects
plantilla: curso
---

## Explicación

Limita los saltos automáticos; un exceso produce `TooManyRedirects`.

## Ejemplo [1] · Detectar un bucle

```python probar
with demo(follow_redirects=True, max_redirects=2) as c:
    try:
        c.get("/loop")
    except httpx.TooManyRedirects:
        print("demasiados saltos")
```

Configura el límite en el cliente.

### Resultado

`demasiados saltos`.

## Para recordar

Configura el límite en el cliente.
