---
titulo: Context manager y close()
orden: 20
busqueda:
  - with
  - cerrar
  - liberar recursos
plantilla: curso
---

## Explicación

`with` cierra el cliente al terminar; si se crea manualmente, llama a `close()` en un `finally`.

## Ejemplo [1] · Cerrar explícitamente

```python probar
c = demo()
try:
    print(c.get("/pedidos/1").status_code)
finally:
    c.close()
print(c.is_closed)
```

No reutilices un cliente cerrado.

### Resultado

`200` y `True`.

## Para recordar

No reutilices un cliente cerrado.
