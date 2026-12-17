---
titulo: values_only y values
orden: 50
busqueda:
  - tuplas
  - obtener datos
  - ws.values
plantilla: curso
---

## Explicación

values_only=True devuelve valores en lugar de objetos; ws.values recorre los valores de toda la hoja.

## Ejemplo [1] · Extraer tuplas de valores

```python probar
print(next(ws.iter_rows(min_row=2,max_row=2,values_only=True))[:3])
print(next(ws.values)[:3])
```

### Resultado

(101, 'Laptop', 'Norte'); ('ID', 'Producto', 'Region').

## Para recordar

No uses .value cuando ya recibes valores.
