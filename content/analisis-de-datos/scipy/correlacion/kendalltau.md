---
titulo: Kendall
orden: 40
busqueda:
  - kendalltau
  - tau
  - concordancia
plantilla: curso
---

## Explicación

Mide concordancia entre pares ordenados, teniendo en cuenta empates según la variante.

## Ejemplo [1] · Medir concordancia de rankings

```python probar
r = stats.kendalltau([1, 2, 3, 4], [1, 3, 2, 4])
print(round(r.statistic, 4))
```

Hay un par discordante entre seis pares.

### Resultado

```text
0.6667
```

## Para recordar

Compara el orden relativo de pares.
