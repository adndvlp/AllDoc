---
titulo: complete_statement()
orden: 60
busqueda:
  - complete_statement
  - consola sql
plantilla: curso
---

## Explicación

Comprueba si el texto parece una sentencia completa por terminadores y cadenas cerradas.

## Ejemplo [1] · Detectar el final de una sentencia

```python probar
print(sqlite3.complete_statement("SELECT 1"))
print(sqlite3.complete_statement("SELECT 1;"))
```

Sirve para reunir entradas multilínea, no para validar sintaxis.

### Resultado

`False`, `True`.

## Para recordar

No comprueba que el SQL sea válido.
