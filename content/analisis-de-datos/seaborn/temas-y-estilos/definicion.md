---
titulo: Temas, estilos y contexto
orden: 10
busqueda:
  - Temas, estilos y contexto
  - Aplicar un tema de análisis
plantilla: curso
---

## Explicación

Los temas de Seaborn ajustan parámetros globales de Matplotlib para unificar la apariencia de los gráficos.

## Ejemplo [1] · Aplicar un tema de análisis

```python probar
sns.set_theme(style="whitegrid", context="notebook", palette="deep")
sns.scatterplot(data=ventas, x="pedidos", y="ingresos", hue="canal")
```

El tema afecta a gráficos posteriores.

### Resultado

Gráfico con fondo blanco y cuadrícula.

## Para recordar

Configura el tema antes de dibujar.
