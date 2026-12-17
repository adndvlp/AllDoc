---
titulo: Intervalo t manual
orden: 80
busqueda:
  - t.interval
  - sem
  - df
  - loc
  - scale
plantilla: curso
---

## Explicación

Para una media normal con desviación desconocida, se combina la media, el error estándar y la distribución t.

## Ejemplo [1] · Construir IC de la media

```python probar
ic = stats.t.interval(0.95, df=len(canal_a)-1, loc=np.mean(canal_a), scale=stats.sem(canal_a))
print(np.round(ic, 2))
```

Coincide con el intervalo de la prueba t.

### Resultado

```text
[106.66 127.84]
```

## Para recordar

Para la media, scale es SEM, no desviación de los datos.
