---
titulo: Entropía
orden: 60
busqueda:
  - entropy
  - shannon
  - incertidumbre
plantilla: curso
---

## Explicación

Mide incertidumbre de una distribución de probabilidades; con base 2 se expresa en bits.

## Ejemplo [1] · Comparar dos repartos de ventas

```python probar
print(stats.entropy([50, 50], base=2))
print(round(stats.entropy([90, 10], base=2), 3))
```

La función normaliza los conteos.

### Resultado

```text
1.0
0.469
```

## Para recordar

Más concentración implica menor entropía.
