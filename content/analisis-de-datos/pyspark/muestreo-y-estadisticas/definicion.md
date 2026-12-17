---
titulo: Muestreo y estadísticas de exploración
orden: 10
busqueda:
  - Muestreo y estadísticas de exploración
  - tomar una muestra completa
  - muestreo y estadisticas
plantilla: curso
---

## Explicación

El muestreo permite explorar parte de los datos; las estadísticas aproximadas reducen coste para distribuciones grandes.

## Ejemplo [1] · Tomar una muestra completa

```python
print(orders.sample(False,1.0,seed=42).count())
```

### Resultado

6\.

## Para recordar

Una fracción no garantiza un número exacto de filas.
