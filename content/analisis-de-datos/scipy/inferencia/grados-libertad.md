---
titulo: Grados de libertad
orden: 50
busqueda:
  - df
  - ddof
  - grados
  - libertad
plantilla: curso
---

## Explicación

Los grados de libertad reflejan cuánta información independiente queda para estimar variabilidad tras las restricciones del modelo.

## Ejemplo [1] · Leer grados de libertad de una prueba t

```python probar
r = stats.ttest_1samp(canal_a, 100)
print(r.df)
```

Ocho observaciones producen siete grados de libertad.

### Resultado

```text
7
```

## Para recordar

En t de una muestra, df = n-1.
