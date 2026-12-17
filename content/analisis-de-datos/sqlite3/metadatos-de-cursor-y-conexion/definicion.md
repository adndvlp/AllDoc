---
titulo: Metadatos de cursor y conexión
orden: 10
busqueda:
  - metadata
  - cursor
  - columnas
plantilla: curso
---

## Explicación

El cursor expone metadatos del resultado y de ciertas modificaciones; la conexión conserva información de sesión.

## Ejemplo [1] · Identificar columnas

```python probar
cur = con.execute("SELECT id, nombre FROM clientes")
print([c[0] for c in cur.description])
```

description está disponible incluso antes de leer las filas.

### Resultado

`['id', 'nombre']`.

## Para recordar

No confundas filas obtenidas con filas modificadas.
