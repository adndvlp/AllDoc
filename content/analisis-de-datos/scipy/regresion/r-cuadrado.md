---
titulo: R cuadrado
orden: 30
busqueda:
  - rvalue
  - r2
plantilla: curso
---

## Explicación

En regresión lineal simple con intercepto, rvalue al cuadrado mide la fracción de variación explicada por la recta.

## Ejemplo [1] · Medir ajuste lineal

```python probar
r = stats.linregress(publicidad, ingresos)
print(round(r.rvalue**2, 4))
```

Se eleva al cuadrado la correlación lineal.

### Resultado

```text
0.9587
```

## Para recordar

R² no prueba causalidad ni garantiza buen pronóstico.
