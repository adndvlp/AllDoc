---
titulo: Small files y tamaño de particiones
orden: 50
busqueda:
  - Small files y tamaño de particiones
  - reducir archivos en datos pequeños
  - planes y optimizacion
plantilla: curso
---

## Explicación

Muchos archivos diminutos elevan coste de metadatos y planificación; particiones muy grandes elevan memoria y duración por tarea.

## Ejemplo [1] · Reducir archivos en datos pequeños

```python
p = base / "compact"
orders.coalesce(1).write.mode("overwrite").parquet(str(p))
print(len(list(p.glob("part-*.parquet"))))
```

### Resultado

1 archivo de datos en este ejemplo local pequeño.

## Para recordar

El número de archivos de salida no siempre coincide exactamente con particiones; evita coalesce(1) en grandes volúmenes.
