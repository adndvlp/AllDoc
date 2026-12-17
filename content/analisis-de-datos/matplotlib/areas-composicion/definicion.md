---
titulo: Composición, áreas e incertidumbre
orden: 10
busqueda:
  - área
  - pie
  - errorbar
  - composición
plantilla: curso
---

## Explicación

Las gráficas de áreas, sectores y error ayudan a mostrar acumulación, partes de un total o incertidumbre.

## Ejemplo [1] · Representar la participación regional

```python probar
fig, ax = plt.subplots()
ax.pie(ventas_region, labels=regiones, autopct='%1.1f%%')
```

`pie()` normaliza los valores positivos por el total.

### Resultado

Tres sectores de 44.4 %, 33.3 % y 22.2 % aproximadamente.

## Para recordar

El tipo de gráfica depende de qué relación quieres comunicar.
