---
titulo: Configuración y ciclo de vida
orden: 30
busqueda:
  - Configuración y ciclo de vida
  - ajustar particiones de shuffle
  - spark session
plantilla: curso
---

## Explicación

`builder.config()` establece opciones iniciales; `spark.conf` consulta o cambia opciones SQL modificables. `stop()` finaliza la sesión.

## Ejemplo [1] · Ajustar particiones de shuffle

```python
spark.conf.set("spark.sql.shuffle.partitions", "4")
print(spark.conf.get("spark.sql.shuffle.partitions"))
```

### Resultado

`4`.

## Para recordar

Detén Spark al terminar, no después de cada ejemplo.
