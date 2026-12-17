---
titulo: stream
orden: 100
busqueda:
  - stream
  - Procesar una secuencia de IDs
  - Variantes de cursores y resultados grandes
plantilla: curso
---

## Explicación

`stream()` permite consumir resultados progresivamente sin almacenar todo el conjunto en un cursor normal.

## Ejemplo [1] · Procesar una secuencia de IDs

```python
for (n,) in cur.stream("SELECT generate_series(1,3)"):
    print(n)
```

Consumir el iterador por completo o cerrarlo si se abandona antes.

### Resultado

`1`, `2`, `3`, uno por línea.

## Para recordar

Consumir el iterador por completo o cerrarlo si se abandona antes.

## Nota

La conexión queda ocupada mientras dura el stream; el modo por lotes de stream depende de libpq.
