---
titulo: Nulos y deduplicación
orden: 100
busqueda:
  - dropna
  - fillna
  - replace
  - dropDuplicates
plantilla: curso
---

## Explicación

dropna elimina filas con nulos según condiciones; fillna reemplaza valores; replace cambia valores y dropDuplicates quita repeticiones de columnas indicadas.

## Ejemplo [1] · Completar países faltantes

```python
spark.table('customers').fillna({'country':'Unknown'}).select('customer_id','country').orderBy('customer_id').show()
```

### Resultado

Cliente 5 pasa a Unknown; los demás conservan su país.

## Para recordar

No uses dropDuplicates para elegir el evento más reciente sin regla de orden.
