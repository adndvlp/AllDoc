---
titulo: t emparejada
orden: 50
busqueda:
  - ttest_rel
  - paired
  - antes
  - despues
plantilla: curso
---

## Explicación

Contrasta si la media de las diferencias de pares es cero.

## Ejemplo [1] · Evaluar cambio de tiempos

```python probar
r = stats.ttest_rel(antes, despues)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

Se analiza la diferencia antes menos después; se supone normalidad aproximada de las diferencias en muestras pequeñas.

### Resultado

```text
6.7803 0.0003
```

## Para recordar

Cada posición debe corresponder al mismo sujeto.
