---
titulo: Rangos e iteración
orden: 10
busqueda:
  - rango
  - iterar excel
  - recorrer celdas
plantilla: curso
---

## Explicación

Un rango reúne varias celdas; iterar permite leer filas o columnas sin escribir una dirección por cada dato.

## Ejemplo [1] · Leer el rectángulo A1:B2

```python probar
print([[c.value for c in fila] for fila in ws['A1:B2']])
```

### Resultado

[['ID', 'Producto'], [101, 'Laptop']].

## Para recordar

El rango rectangular A1:B2 incluye los extremos.
