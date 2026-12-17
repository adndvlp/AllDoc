---
titulo: Resultados y atributos
orden: 50
busqueda:
  - statistic
  - pvalue
  - mean
  - variance
  - result
plantilla: curso
---

## Explicación

Varias funciones devuelven objetos con campos nombrados en lugar de un número suelto.

## Ejemplo [1] · Leer tamaño y media del resumen

```python probar
r = stats.describe(ventas)
print(r.nobs, r.mean)
```

`nobs` es el número de observaciones.

### Resultado

```text
5 140.0
```

## Para recordar

Consulta atributos por nombre.
