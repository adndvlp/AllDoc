---
titulo: KDE bivariada y levels
orden: 40
busqueda:
  - KDE bivariada y levels
  - Visualizar concentración conjunta
plantilla: curso
---

## Explicación

Una KDE bivariada estima densidad en dos dimensiones; `levels` controla niveles de contorno.

## Ejemplo [1] · Visualizar concentración conjunta

```python probar
sns.kdeplot(data=ventas, x="inversion", y="ingresos", levels=5, fill=True, color="steelblue")
```

Se estima densidad conjunta de las dos variables.

### Resultado

Regiones de color con distintos niveles de densidad.

## Para recordar

Los contornos representan regiones de densidad, no líneas de regresión.
