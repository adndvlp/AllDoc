---
titulo: Media armónica
orden: 50
busqueda:
  - hmean
  - tasas
  - velocidades
plantilla: curso
---

## Explicación

Promedia tasas positivas cuando la cantidad base de cada tramo es igual.

## Ejemplo [1] · Promediar productividad en lotes iguales

```python probar
print(round(stats.hmean([10, 20]), 2))
```

Dos lotes iguales procesados a distintas tasas.

### Resultado

```text
13.33
```

## Para recordar

No uses media aritmética para tasas con numerador constante.
