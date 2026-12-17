---
titulo: t de Student
orden: 70
busqueda:
  - t
  - student
  - df
plantilla: curso
---

## Explicación

Distribución simétrica con colas más pesadas que la normal para pocos grados de libertad.

## Ejemplo [1] · Obtener valor crítico bilateral del 95%

```python probar
print(round(stats.t.ppf(0.975, df=7), 4))
```

Se deja 2.5% en cada cola.

### Resultado

```text
2.3646
```

## Para recordar

Con df grande se aproxima a la normal.
