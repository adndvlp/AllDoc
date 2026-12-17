---
titulo: status_code y reason_phrase
orden: 20
busqueda:
  - "200"
  - "404"
  - status
  - reason_phrase
plantilla: curso
---

## Explicación

El código numérico expresa el estado HTTP; la frase es una descripción auxiliar.

## Ejemplo [1] · Consultar un recurso inexistente

```python probar
with demo() as c:
    r = c.get("/pedidos/99")
    print(r.status_code, r.reason_phrase)
```

Decide por el código, no por la frase.

### Resultado

`404 Not Found`.

## Para recordar

Decide por el código, no por la frase.
