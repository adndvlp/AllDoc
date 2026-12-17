---
titulo: Matplotlib como imagen
orden: 80
busqueda:
  - Matplotlib
  - savefig
  - imagen gráfica
plantilla: curso
---

## Explicación

Matplotlib produce una imagen que openpyxl puede insertar en una hoja.

## Ejemplo [1] · Insertar un gráfico de Matplotlib

```python
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from openpyxl.drawing.image import Image
fig,ax = plt.subplots()
ax.bar(['Laptop','Mouse','Teclado'],[3,7,3])
fig.savefig('grafico.png')
plt.close(fig)
resumen.add_image(Image('grafico.png'),'D2')
```

Para practicar este ejemplo, instala Matplotlib y Pillow en tu entorno local.

### Resultado

Imagen de barras con 3, 7 y 3 unidades en Resumen.

## Para recordar

Requiere Matplotlib y Pillow; el gráfico insertado no tiene series editables en Excel.

## Nota

Requiere instalar la biblioteca externa que se importa en el ejemplo.
