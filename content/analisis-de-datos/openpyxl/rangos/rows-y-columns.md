---
titulo: Filas y columnas completas
orden: 20
busqueda:
  - ws.rows
  - ws.columns
plantilla: curso
---

## Explicación

rows y columns generan grupos de objetos Cell por fila o columna.

## Ejemplo [1] · Leer la cabecera y los identificadores

```python probar
print([c.value for c in next(ws.rows)])
print([c.value for c in next(ws.columns)])
```

### Resultado

['ID', 'Producto', 'Region', 'Unidades', 'Precio', 'Fecha', 'Estado'] y ['ID', 101, 102, 103, 104, 105].

## Para recordar

En modo normal ambos son iterables; read_only no ofrece iteración por columnas.
