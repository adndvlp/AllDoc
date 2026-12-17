---
titulo: Excel
orden: 20
busqueda:
  - Excel.Workbook
  - importar xlsx
  - Navigator
plantilla: curso
---

## Explicación

El conector Excel lee hojas, tablas y rangos con nombre de un libro.

## Ejemplo [1] · Leer la tabla Ventas del archivo

1. Crea ventas.xlsx con una tabla llamada Ventas: id e importe, filas 1/100 y 2/200
2. En Power Query elige Excel Workbook y selecciona Ventas en el Navegador
3. Pulsa Transformar datos

Selecciona la tabla, no una hoja distinta.

### Resultado

2 filas con id e importe.

## Para recordar

Una tabla de Excel definida es más estable que un rango de posiciones.

## Nota

Requiere el archivo local; en Mac revisa la matriz de conectores de Excel.
