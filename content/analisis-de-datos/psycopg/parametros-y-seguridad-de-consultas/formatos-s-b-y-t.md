---
titulo: Formatos %s, %b y %t
orden: 50
busqueda:
  - Formatos %s, %b y %t
  - Enviar un entero en formato binario
  - Parámetros y seguridad de consultas
plantilla: curso
---

## Explicación

`%s` deja elegir formato al adaptador; `%b` pide binario y `%t` texto.

## Ejemplo [1] · Enviar un entero en formato binario

```python
cur.execute("SELECT %b::integer", (42,))
print(cur.fetchone())
```

No confundir formato del parámetro con formato del resultado.

### Resultado

`(42,)` si el adaptador binario está disponible.

## Para recordar

No confundir formato del parámetro con formato del resultado.
