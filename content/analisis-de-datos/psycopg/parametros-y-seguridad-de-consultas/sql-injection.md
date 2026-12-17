---
titulo: SQL injection
orden: 70
busqueda:
  - SQL injection
  - Buscar un texto que contiene comillas
  - Parámetros y seguridad de consultas
plantilla: curso
---

## Explicación

Concatenar texto de entrada como SQL puede alterar la consulta; vincularlo como parámetro lo conserva como dato.

## Ejemplo [1] · Buscar un texto que contiene comillas

```python
nombre = "O'Connor"
cur.execute("SELECT %s::text", (nombre,))
print(cur.fetchone())
```

No usar f-strings, `%` ni concatenación para valores no confiables.

### Resultado

`("O'Connor",)`; la comilla no cambia la sintaxis.

## Para recordar

No usar f-strings, `%` ni concatenación para valores no confiables.
