---
titulo: rugplot
orden: 60
busqueda:
  - rugplot
  - Mostrar los ingresos individuales
plantilla: curso
---

## Explicación

Añade marcas pequeñas en las posiciones de las observaciones.

## Ejemplo [1] · Mostrar los ingresos individuales

```python probar
sns.kdeplot(data=ventas, x="ingresos", color="steelblue")
sns.rugplot(data=ventas, x="ingresos", color="steelblue")
```

Las marcas muestran las ubicaciones observadas.

### Resultado

Curva KDE con marcas sobre el eje horizontal.

## Para recordar

Permite ver los datos reales debajo de una estimación suavizada.
