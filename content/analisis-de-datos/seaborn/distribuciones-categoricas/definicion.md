---
titulo: Distribuciones categóricas
orden: 10
busqueda:
  - Distribuciones categóricas
  - Comparar ingresos entre canales
plantilla: curso
---

## Explicación

Estos gráficos muestran la distribución de una medida para cada categoría, en vez de resumirla solo por la media.

## Ejemplo [1] · Comparar ingresos entre canales

```python probar
sns.boxplot(data=ventas, x="canal", y="ingresos")
```

Cada caja resume los valores de un canal.

### Resultado

Dos cajas con medianas y bigotes.

## Para recordar

Usa cajas, violines o puntos para comparar dispersión y valores extremos.
