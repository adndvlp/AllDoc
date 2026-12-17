---
titulo: Cache, persist y spilling
orden: 50
busqueda:
  - cache
  - persist
  - unpersist
  - spill
plantilla: curso
---

## Explicación

Cache y persist pueden reutilizar resultados; spilling escribe datos temporales cuando la memoria no alcanza. Cache no es persistencia de negocio.

## Ejemplo [1] · Reutilizar un DataFrame filtrado

```python
d=spark.table('orders').filter("status='completed'").cache()
print(d.count(),d.agg(F.sum('amount')).first()[0])
d.unpersist()
```

### Resultado

6 y 950.00.

## Para recordar

Cachea solo datos reutilizados y libera recursos al terminar.

## Nota

Usa compute que soporte cache de DataFrames; serverless puede restringirlo.
