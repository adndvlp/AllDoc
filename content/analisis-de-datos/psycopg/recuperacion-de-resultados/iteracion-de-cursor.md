---
titulo: Iteración de cursor
orden: 50
busqueda:
  - Iteración de cursor
  - Recorrer los nombres
  - Recuperación de resultados
plantilla: curso
---

## Explicación

Un cursor es iterable y permite procesar cada fila de la consulta sin construir una lista adicional.

## Ejemplo [1] · Recorrer los nombres

```python
cur.execute("SELECT nombre FROM clientes ORDER BY id")
for (nombre,) in cur:
    print(nombre)
```

La iteración consume el resultado.

### Resultado

Ana, Luis, Marta y Diego, uno por línea.

## Para recordar

La iteración consume el resultado.
