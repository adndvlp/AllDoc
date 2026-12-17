---
titulo: Escritura de datos
orden: 10
busqueda:
  - Escritura de datos
  - guardar pedidos como parquet
  - escritura de datos
plantilla: curso
---

## Explicación

`DataFrame.write` configura un escritor batch. El formato, destino y modo determinan cómo se guardan los datos.

## Ejemplo [1] · Guardar pedidos como Parquet

```python
path = str(base / "write_demo")
orders.write.mode("overwrite").parquet(path)
print(spark.read.parquet(path).count())
```

### Resultado

6 filas y esquema conservado.

## Para recordar

Escribir es una acción; utiliza destinos de prueba aislados.
