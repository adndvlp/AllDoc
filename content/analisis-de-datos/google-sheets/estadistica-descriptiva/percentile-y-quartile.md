---
titulo: PERCENTILE y QUARTILE
orden: 40
busqueda:
  - PERCENTILE y QUARTILE
  - calcular cuartiles
plantilla: curso
---

## Explicación

Calculan umbrales de posición interpolando valores.

## Ejemplo [1] · Calcular cuartiles

```excel probar
={QUARTILE({10;20;30;40;50},1),PERCENTILE({10;20;30;40;50},0.75)}
```

### Resultado

20,40.

## Para recordar

Percentil 0.5 equivale a mediana.
