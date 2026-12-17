---
titulo: buffered=True
orden: 40
busqueda:
  - buffered
  - prefetch
  - memoria
plantilla: curso
---

## Explicación

Recibe el conjunto de resultados completo al ejecutar la consulta.

## Ejemplo [1] · Ejecutar otra consulta sin leer la primera

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT name FROM customers")
    cur.execute("SELECT COUNT(*) FROM customers")
    print(cur.fetchone())
```

### Resultado

(4,).

## Para recordar

Adecuado para resultados pequeños; consume memoria proporcional a las filas.
