---
titulo: Lectura y escritura
orden: 40
busqueda:
  - read
  - write
  - format
  - option
  - mode
  - saveAsTable
plantilla: curso
---

## Explicación

spark.read carga datos con opciones de formato y esquema. write persiste DataFrames con modos como append y overwrite; saveAsTable registra una tabla.

## Ejemplo [1] · Guardar una copia filtrada

```python
spark.table('orders').filter("status='completed'").write.format('delta').mode('overwrite').saveAsTable('lab_py_write')
print(spark.table('lab_py_write').count())
```

### Resultado

6 filas.

## Para recordar

Overwrite reemplaza datos: úsalo solo en destinos previstos.
