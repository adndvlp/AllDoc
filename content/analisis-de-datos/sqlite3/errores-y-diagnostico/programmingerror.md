---
titulo: ProgrammingError
orden: 40
busqueda:
  - programmingerror
  - binding count
plantilla: curso
---

## Explicación

Indica uso incorrecto de la API, como una cantidad incorrecta de parámetros.

## Ejemplo [1] · Detectar parámetros faltantes

```python probar
try:
    con.execute("SELECT ? + ?", (1,))
except sqlite3.ProgrammingError as exc:
    print(type(exc).__name__)
```

Hay dos placeholders y un valor.

### Resultado

`ProgrammingError`.

## Para recordar

Comprueba cantidad y forma de los parámetros.
