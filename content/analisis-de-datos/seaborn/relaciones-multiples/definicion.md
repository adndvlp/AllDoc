---
titulo: Relaciones conjuntas y múltiples
orden: 10
busqueda:
  - Relaciones conjuntas y múltiples
  - Explorar dos medidas
plantilla: curso
---

## Explicación

Las vistas conjuntas y matrices de gráficos muestran varias distribuciones y relaciones sin tener que dibujarlas una por una.

## Ejemplo [1] · Explorar dos medidas

```python probar
sns.jointplot(data=ventas, x="inversion", y="ingresos")
```

Los paneles marginales muestran cada distribución por separado.

### Resultado

Dispersión central e histogramas marginales.

## Para recordar

`jointplot` estudia dos variables; `pairplot` explora varias.
