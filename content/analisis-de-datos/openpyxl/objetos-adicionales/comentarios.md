---
titulo: Comment()
orden: 30
busqueda:
  - comentario
  - nota
  - autor
plantilla: curso
---

## Explicación

Comment añade una anotación de texto y autor a una celda.

## Ejemplo [1] · Añadir y quitar una nota

```python probar
from openpyxl.comments import Comment
ws['E2'].comment = Comment('Revisar descuento','Analista')
print(ws['E2'].comment.author)
ws['E2'].comment = None
```

### Resultado

Analista; luego se elimina la anotación.

## Para recordar

No conserva todo el formato de comentarios complejos; no equivale a comentarios modernos con hilos.
