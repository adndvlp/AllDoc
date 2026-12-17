---
titulo: None y NULL
orden: 50
busqueda:
  - None y NULL
  - Comprobar un nulo real
  - Adaptación de tipos básicos
plantilla: curso
---

## Explicación

Un NULL SQL se recibe como `None`; enviar None lo adapta a NULL.

## Ejemplo [1] · Comprobar un nulo real

```python
cur.execute("SELECT %s::text IS NULL", (None,))
print(cur.fetchone())
```

NULL, cero y cadena vacía son valores distintos.

### Resultado

`(True,)`.

## Para recordar

NULL, cero y cadena vacía son valores distintos.
