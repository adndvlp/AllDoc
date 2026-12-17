---
titulo: swarmplot
orden: 60
busqueda:
  - swarmplot
  - Ver observaciones separadas
plantilla: curso
---

## Explicación

Coloca puntos sin superposición mediante desplazamiento a lo largo del eje categórico.

## Ejemplo [1] · Ver observaciones separadas

```python probar
sns.swarmplot(data=ventas, x="region", y="ingresos", size=5)
```

Los puntos se distribuyen evitando solapamientos cuando hay espacio.

### Resultado

Dos grupos de ocho observaciones.

## Para recordar

Puede ser lento o no encontrar espacio cuando hay muchos puntos.
