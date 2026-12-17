---
titulo: Monte Carlo
orden: 80
busqueda:
  - Monte Carlo
  - estimar probabilidad de ventas superiores al objetivo.
plantilla: curso
---

## Explicación

Monte Carlo estima una magnitud repitiendo simulaciones de un modelo aleatorio.

## Ejemplo [1] · Estimar probabilidad de ventas superiores al objetivo

```python probar
r = np.random.default_rng(42)
demanda = r.poisson(100, size=10000)
ingresos = demanda * 20
print(np.mean(ingresos > 2100).round(3))
```

Los resultados dependen de las distribuciones y supuestos elegidos, no son predicciones garantizadas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
0.288
```

## Para recordar

Los resultados dependen de las distribuciones y supuestos elegidos, no son predicciones garantizadas.

## Nota

La salida corresponde a la semilla y al orden de llamadas del ejemplo en NumPy 2.3.5.
