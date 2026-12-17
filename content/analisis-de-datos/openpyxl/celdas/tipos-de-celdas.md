---
titulo: Tipos y data_type
orden: 40
busqueda:
  - data_type
  - None
  - bool
  - fecha
  - fórmula
plantilla: curso
---

## Explicación

openpyxl reconoce números, cadenas, booleanos, fechas, fórmulas, errores y celdas vacías.

## Ejemplo [1] · Identificar tipos de datos

```python probar
ws['H2'] = '=D2*E2'
ws['I2'] = True
print([ws[x].data_type for x in ['A2','B2','F2','H2','I2']])
```

### Resultado

['n', 's', 'd', 'f', 'b'].

## Para recordar

Una cadena que empieza con = normalmente se interpreta como fórmula.
