---
titulo: FIT
orden: 70
busqueda:
  - fit
  - ajustar
  - loc
  - scale
plantilla: curso
---

## Explicación

Estima parámetros de una distribución a partir de datos observados.

## Ejemplo [1] · Ajustar normal a importes

```python probar
loc, scale = stats.norm.fit(ventas)
print(round(loc, 2), round(scale, 2))
```

La desviación estimada por máxima verosimilitud usa divisor n.

### Resultado

```text
140.0 41.95
```

## Para recordar

Ajustar parámetros no demuestra que el modelo sea correcto.
