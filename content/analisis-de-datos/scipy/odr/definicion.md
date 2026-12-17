---
titulo: Regresión por distancia ortogonal
orden: 10
busqueda:
  - odr
  - orthogonal
  - distance
  - regression
  - errores
  - x
  - y
plantilla: curso
---

## Explicación

ODR ajusta modelos considerando errores en las variables explicativas y de respuesta. Es un método especializado, distinto de mínimos cuadrados ordinarios.

## Ejemplo [1] · Ajustar recta con incertidumbre en ambos ejes

```python probar
from scipy import odr
def recta(beta, x):
    return beta[0]*x+beta[1]
datos = odr.RealData(publicidad, ingresos, sx=np.full(5,0.2), sy=np.full(5,0.5))
r = odr.ODR(datos, odr.Model(recta), beta0=[2,0]).run()
print(np.round(r.beta, 3))
```

Se declaran desviaciones conocidas en x e y.

### Resultado

```text
[2.138 0.587]
```

## Para recordar

Si x también tiene error, considera un modelo que lo represente.

## Nota

API de referencia SciPy 1.17.0; scipy.odr está deprecado desde esa versión. Para proyectos nuevos se recomienda la alternativa externa odrpack; se conserva aquí por el temario acordado.
