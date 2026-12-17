---
titulo: Friedman
orden: 70
busqueda:
  - friedmanchisquare
  - medidas
  - repetidas
plantilla: curso
---

## Explicación

Compara tratamientos repetidos en los mismos bloques o sujetos mediante rangos.

## Ejemplo [1] · Comparar tres interfaces en ocho sujetos

```python probar
tercera = np.array([39, 41, 43, 44, 49, 51, 55, 56])
r = stats.friedmanchisquare(antes, despues, tercera)
print(round(r.statistic, 4), round(r.pvalue, 4))
```

La aproximación chi-cuadrado puede ser imprecisa con pocos sujetos; ejemplo ilustrativo.

### Resultado

```text
16.0 0.0003
```

## Para recordar

Necesita al menos tres medidas emparejadas.
