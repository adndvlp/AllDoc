---
titulo: Segmentación
orden: 50
busqueda:
  - Segmentación
  - Comparar variación de satisfacción
plantilla: curso
---

## Explicación

Segmentar consiste en comparar subconjuntos de negocio sin perder el contexto de las métricas.

## Ejemplo [1] · Comparar variación de satisfacción

```python probar
sns.boxplot(data=ventas, x="region", y="satisfaccion", hue="canal")
```

Las cajas muestran diferencias en centro y dispersión por segmento.

### Resultado

Cuatro cajas con sus medianas y bigotes.

## Para recordar

El tamaño de los grupos puede cambiar las conclusiones.
