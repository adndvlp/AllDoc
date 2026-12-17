---
titulo: boxplot
orden: 20
busqueda:
  - boxplot
  - Ver mediana y dispersión
plantilla: curso
---

## Explicación

La caja va de Q1 a Q3; la línea interior es la mediana. Los bigotes alcanzan los valores observados dentro del umbral definido.

## Ejemplo [1] · Ver mediana y dispersión

```python probar
sns.boxplot(data=ventas, x="region", y="ingresos")
```

Se compara el IQR y los posibles atípicos por región.

### Resultado

Dos cajas, con medianas Norte 120 y Sur 140.

## Para recordar

Un punto fuera de los bigotes es un posible atípico, no un error confirmado.
