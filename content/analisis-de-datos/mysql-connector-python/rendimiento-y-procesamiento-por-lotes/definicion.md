---
titulo: Rendimiento y procesamiento por lotes
orden: 10
busqueda:
  - performance
  - batch
  - round trip
plantilla: curso
---

## Explicación

El rendimiento depende del SQL, el volumen transferido y el número de viajes al servidor.

## Ejemplo [1] · Transferir un resumen en lugar de todas las filas

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT status, COUNT(*) FROM orders GROUP BY status ORDER BY status")
    print(cur.fetchall())
```

### Resultado

[('cancelled', 1), ('completed', 4)].

## Para recordar

Selecciona solo lo necesario y agrega en el servidor.
