---
titulo: Eliminar duplicados determinísticamente
orden: 30
busqueda:
  - Eliminar duplicados determinísticamente
  - conservar el último lead
  - valores unicos y calidad
plantilla: curso
---

## Explicación

`dropDuplicates([clave])` conserva un representante sin prometer cuál. Si importa cuál queda, usa `row_number` con un orden explícito.

## Ejemplo [1] · Conservar el último lead

```python
w = Window.partitionBy("email").orderBy(F.desc("lead_id"))
leads.withColumn("rn", F.row_number().over(w)).where("rn = 1").select("lead_id").orderBy("lead_id").show()
```

### Resultado

2,3,4.

## Para recordar

No confíes en ordenar antes de dropDuplicates para elegir la fila más reciente.

## Nota

Esta ficha anticipa `Window.partitionBy`, `orderBy` y `row_number`, explicados en el grupo Ventanas.
