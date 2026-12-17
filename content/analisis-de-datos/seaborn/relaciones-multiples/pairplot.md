---
titulo: pairplot
orden: 30
busqueda:
  - pairplot
  - Explorar tres indicadores
plantilla: curso
---

## Explicación

Genera gráficos para combinaciones de variables numéricas.

## Ejemplo [1] · Explorar tres indicadores

```python probar
sns.pairplot(ventas, vars=["ingresos", "inversion", "pedidos"], hue="canal", diag_kind="hist")
```

Las relaciones se separan por canal.

### Resultado

Cuadrícula 3 × 3 con histogramas en la diagonal.

## Para recordar

Selecciona `vars` para evitar una cuadrícula enorme.
