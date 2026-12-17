---
titulo: log_scale
orden: 50
busqueda:
  - log_scale
  - Mostrar distribución en escala log
plantilla: curso
---

## Explicación

Varias funciones de Seaborn aceptan `log_scale` para configurar escalas antes o durante el cálculo estadístico.

## Ejemplo [1] · Mostrar distribución en escala log

```python probar
sns.histplot(data=ventas, x="ingresos", log_scale=True, bins=4, color="steelblue")
```

Se construye una distribución en escala logarítmica.

### Resultado

Histograma con eje X logarítmico.

## Para recordar

Un histograma con escala logarítmica puede usar intervalos en el espacio transformado.
