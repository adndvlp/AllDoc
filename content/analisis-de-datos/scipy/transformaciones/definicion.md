---
titulo: Transformaciones y frecuencias
orden: 10
busqueda:
  - boxcox
  - yeojohnson
  - ecdf
  - frecuencias
plantilla: curso
---

## Explicación

Transformar valores o resumirlos por intervalos ayuda a estudiar distribuciones y patrones.

## Ejemplo [1] · Contar pedidos por intervalo

```python probar
r = stats.binned_statistic(ventas, ventas, statistic="count", bins=[0, 150, 300])
print(r.statistic)
```

Los intervalos no finales excluyen su extremo derecho.

### Resultado

```text
[4. 1.]
```

## Para recordar

Una transformación no corrige por sí sola los supuestos de un modelo.
