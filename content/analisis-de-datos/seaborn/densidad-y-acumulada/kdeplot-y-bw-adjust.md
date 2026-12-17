---
titulo: kdeplot y bw_adjust
orden: 20
busqueda:
  - kdeplot y bw_adjust
  - Comparar con una curva más suave
plantilla: curso
---

## Explicación

`bw_adjust` multiplica el ancho de banda seleccionado por el método `bw_method`.

## Ejemplo [1] · Comparar con una curva más suave

```python probar
sns.kdeplot(data=ventas, x="ingresos", bw_method="scott", bw_adjust=1.5, color="steelblue")
```

Se usa el ancho de banda de Scott multiplicado por 1.5.

### Resultado

Curva de densidad más suavizada que con el ajuste 1.

## Para recordar

Menor ancho conserva más detalle; mayor ancho suaviza más.
