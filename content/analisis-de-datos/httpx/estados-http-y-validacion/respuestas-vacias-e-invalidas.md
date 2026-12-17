---
titulo: Respuestas vacías e inválidas
orden: 50
busqueda:
  - "204"
  - JSONDecodeError
  - respuesta vacía
plantilla: curso
---

## Explicación

Comprueba el estado y el formato antes de interpretar el cuerpo.

## Ejemplo [1] · Controlar JSON inválido

```python probar
with demo() as c:
    r = c.get("/malformado").raise_for_status()
    try:
        print(r.json())
    except ValueError:
        print("JSON inválido")
```

Un 204 válido no necesita JSON; un JSON inválido puede producir ValueError.

### Resultado

`JSON inválido`.

## Para recordar

Un 204 válido no necesita JSON; un JSON inválido puede producir ValueError.
