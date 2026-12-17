---
titulo: Rendimiento y protocolo
orden: 10
busqueda:
  - Definición
  - Ver el plan estimado de una consulta
  - Rendimiento y protocolo
plantilla: curso
---

## Explicación

Psycopg permite reducir transferencias, reutilizar consultas preparadas y agrupar mensajes. La mejor opción depende del tamaño de resultados, latencia y trabajo del servidor.

## Ejemplo [1] · Ver el plan estimado de una consulta

```python
cur.execute("EXPLAIN SELECT * FROM pedidos WHERE cliente_id=1")
print(cur.fetchone()[0])
```

Optimizar consultas y medir antes de modificar opciones del controlador.

### Resultado

Primera línea del plan PostgreSQL, por ejemplo un escaneo de la tabla; depende de estadísticas y configuración.

## Para recordar

Optimizar consultas y medir antes de modificar opciones del controlador.

## Nota

EXPLAIN es SQL; EXPLAIN ANALYZE ejecuta la consulta.
