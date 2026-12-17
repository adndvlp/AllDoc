---
titulo: Imágenes, comentarios e hipervínculos
orden: 10
busqueda:
  - objetos excel
  - imagen
  - comentario
  - enlace
plantilla: curso
---

## Explicación

Una hoja puede incluir imágenes, anotaciones e hipervínculos además de valores.

## Ejemplo [1] · Anotar un precio

```python probar
from openpyxl.comments import Comment
ws['E2'].comment = Comment('Precio de lista','Analista')
print(ws['E2'].comment.text)
```

### Resultado

Precio de lista.

## Para recordar

Estos elementos se guardan en el archivo; no son cálculos.
