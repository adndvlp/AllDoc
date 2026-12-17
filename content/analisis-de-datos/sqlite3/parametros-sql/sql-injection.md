---
titulo: SQL injection
orden: 60
busqueda:
  - SQL injection
  - evitar f-string
  - seguridad
plantilla: curso
---

## Explicación

Concatenar entrada externa a SQL permite que el contenido cambie la consulta. Los parámetros mantienen la entrada como dato.

## Ejemplo [1] · Buscar texto que contiene comillas

```python probar
nombre = "Ana' OR 1=1 --"
print(con.execute("SELECT id FROM clientes WHERE nombre = ?", (nombre,)).fetchall())
```

El texto completo se interpreta como un nombre, no como una condición SQL.

### Resultado

`[]`.

## Para recordar

No interpolar valores proporcionados por usuarios.
