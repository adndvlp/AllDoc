---
titulo: str y bool
orden: 40
busqueda:
  - str y bool
  - Enviar texto y una condición
  - Adaptación de tipos básicos
plantilla: curso
---

## Explicación

El texto se adapta con la codificación de la conexión; los booleanos se convierten a BOOLEAN.

## Ejemplo [1] · Enviar texto y una condición

```python
cur.execute("SELECT %s::text, %s::boolean", ("México", True))
print(cur.fetchone())
```

No escribir `'True'` como sustituto de un parámetro booleano.

### Resultado

`('México', True)`.

## Para recordar

No escribir `'True'` como sustituto de un parámetro booleano.
