---
titulo: stat
orden: 30
busqueda:
  - stat
  - Mostrar porcentajes
plantilla: curso
---

## Explicación

Controla si la altura representa conteo, frecuencia, probabilidad, porcentaje o densidad.

## Ejemplo [1] · Mostrar porcentajes

```python probar
sns.histplot(data=ventas, x="ingresos", bins=4, stat="percent", color="steelblue")
```

La altura es el porcentaje de observaciones del intervalo.

### Resultado

Las alturas de las cuatro barras suman 100 %.

## Para recordar

Densidad significa área total 1, no suma de alturas 1.
