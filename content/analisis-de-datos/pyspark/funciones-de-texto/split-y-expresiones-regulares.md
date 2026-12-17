---
titulo: split y expresiones regulares
orden: 40
busqueda:
  - split y expresiones regulares
  - limpiar un código
  - funciones de texto
plantilla: curso
---

## Explicación

`split` separa por un patrón regex; `regexp_replace` reemplaza coincidencias y `regexp_extract` extrae un grupo.

## Ejemplo [1] · Limpiar un código

```python
spark.range(1).select(F.regexp_replace(F.lit("MX-123"), "[^0-9]", "").alias("code")).show()
```

### Resultado

123 como texto.

## Para recordar

Los patrones de regex no son SQL LIKE.
