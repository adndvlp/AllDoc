---
titulo: Significancia práctica
orden: 50
busqueda:
  - efecto
  - minimo
  - ROI
  - significancia
  - practica
plantilla: curso
---

## Explicación

Una diferencia estadísticamente detectable puede ser demasiado pequeña para justificar una decisión de negocio.

## Ejemplo [1] · Evaluar mejora mínima de 20 unidades

```python probar
r = stats.ttest_ind(canal_b, canal_a, equal_var=False)
ic = r.confidence_interval()
print(ic.low > 20)
```

True solo si el límite inferior supera la mejora mínima propuesta.

### Resultado

```text
False
```

## Para recordar

Compara el efecto y su IC con un umbral de negocio predefinido.

## Nota

No se debe elegir el umbral después de ver los datos.
