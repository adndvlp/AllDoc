---
titulo: Image() y add_image()
orden: 20
busqueda:
  - imagen
  - logo
  - Pillow
  - add_image
plantilla: curso
---

## Explicación

Inserta una imagen rasterizada mediante Image y un anclaje de hoja.

## Ejemplo [1] · Insertar una imagen generada

```python
from PIL import Image as PILImage
from openpyxl.drawing.image import Image
PILImage.new('RGB',(120,40),'#24527A').save('logo.png')
img = Image('logo.png')
resumen.add_image(img,'D2')
```

Para practicar este ejemplo, instala Pillow en tu entorno local.

### Resultado

Rectángulo azul de 120 × 40 píxeles anclado en D2.

## Para recordar

Requiere Pillow y un archivo válido; la imagen no es un gráfico editable.

## Nota

Requiere instalar la biblioteca externa que se importa en el ejemplo.
