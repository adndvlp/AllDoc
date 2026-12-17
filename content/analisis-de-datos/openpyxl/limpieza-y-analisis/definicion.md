---
titulo: Limpieza y análisis con Python
orden: 10
busqueda:
  - limpiar excel
  - procesar filas
  - ETL
plantilla: curso
---

## Explicación

openpyxl entrega valores de Excel; las transformaciones y cálculos se realizan con Python o una biblioteca de análisis.

## Ejemplo [1] · Extraer los registros de ventas

```python probar
filas = list(ws.iter_rows(min_row=2,values_only=True))
print(len(filas), filas[0][:3])
```

### Resultado

5 (101, 'Laptop', 'Norte').

## Para recordar

values_only=True facilita trabajar con tuplas.
