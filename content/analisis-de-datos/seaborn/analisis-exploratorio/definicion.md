---
titulo: Análisis exploratorio y comunicación
orden: 10
busqueda:
  - Análisis exploratorio y comunicación
  - Examinar los ingresos
plantilla: curso
---

## Explicación

El análisis exploratorio (EDA) combina resúmenes y gráficos para detectar patrones, valores faltantes y posibles errores antes de extraer conclusiones.

## Ejemplo [1] · Examinar los ingresos

```python probar
print(ventas[["ingresos", "pedidos"]].describe())
sns.histplot(data=ventas, x="ingresos", color="steelblue")
```

El resumen numérico complementa la forma de la distribución.

### Resultado

Estadísticos de dos variables e histograma de ingresos.

## Para recordar

Empieza por la pregunta de negocio, la unidad de análisis y la métrica.
