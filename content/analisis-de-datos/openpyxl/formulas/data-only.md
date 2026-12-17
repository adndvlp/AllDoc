---
titulo: data_only
orden: 50
busqueda:
  - leer valor calculado
  - caché
  - data_only
plantilla: curso
---

## Explicación

load_workbook(data_only=True) devuelve el resultado almacenado por una aplicación de cálculo, si existe.

## Ejemplo [1] · Comparar fórmula con caché vacía

```python probar
ws['H2'] = '=D2*E2'
wb.save('formulas.xlsx')
print(load_workbook('formulas.xlsx',data_only=False)['Ventas']['H2'].value)
print(load_workbook('formulas.xlsx',data_only=True)['Ventas']['H2'].value)
```

### Resultado

=D2*E2; None porque todavía no hay resultado almacenado.

## Para recordar

No calcula fórmulas; guardar un libro cargado con data_only puede perder las fórmulas originales.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.
