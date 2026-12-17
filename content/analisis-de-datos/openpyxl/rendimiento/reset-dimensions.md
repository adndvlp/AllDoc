---
titulo: Dimensiones incorrectas
orden: 30
busqueda:
  - calculate_dimension
  - reset_dimensions
  - A1:A1
plantilla: curso
---

## Explicación

En read_only las dimensiones dependen de metadatos del archivo; reset_dimensions() permite ignorarlos si son erróneos.

## Ejemplo [1] · Recalcular límites de una hoja

```python probar
libro = load_workbook('ventas_base.xlsx',read_only=True)
hoja = libro['Ventas']
print(hoja.calculate_dimension())
hoja.reset_dimensions()
print(hoja.calculate_dimension(force=True))
libro.close()
```

### Resultado

A1:G6 antes y después del recálculo.

## Para recordar

No resetees dimensiones correctas sin motivo; force=True puede recorrer la hoja.
