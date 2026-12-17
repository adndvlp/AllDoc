---
titulo: Dimensiones y vista
orden: 10
busqueda:
  - ancho
  - altura
  - vista hoja
plantilla: curso
---

## Explicación

Las dimensiones y opciones de vista controlan cómo se presenta una hoja al abrirla.

## Ejemplo [1] · Ajustar el ancho de Producto

```python probar
ws.column_dimensions['B'].width = 18
print(ws.column_dimensions['B'].width)
```

### Resultado

18.0.

## Para recordar

El formato visual no cambia los valores.
