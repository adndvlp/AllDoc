---
titulo: violinplot
orden: 40
busqueda:
  - violinplot
  - Comparar forma y cuartiles
plantilla: curso
---

## Explicación

Representa densidades suavizadas por categoría; el ancho refleja densidad estimada.

## Ejemplo [1] · Comparar forma y cuartiles

```python probar
sns.violinplot(data=ventas, x="canal", y="ingresos", inner="quart", cut=0)
```

El interior marca cuartiles y el contorno la densidad.

### Resultado

Dos violines limitados al rango observado.

## Para recordar

Con muestras pequeñas, la forma suavizada puede resultar engañosa.
