---
titulo: ecdfplot
orden: 50
busqueda:
  - ecdfplot
  - Ver la proporción de ingresos hasta cada monto
plantilla: curso
---

## Explicación

La función de distribución acumulada empírica muestra la fracción de observaciones menor o igual a X.

## Ejemplo [1] · Ver la proporción de ingresos hasta cada monto

```python probar
sns.ecdfplot(data=ventas, x="ingresos")
```

Cada salto corresponde a observaciones del mismo valor.

### Resultado

Curva escalonada desde 0 hasta 1.

## Para recordar

En una ECDF de proporciones, el último escalón llega a 1.
